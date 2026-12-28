// Captura pela conta de luz: o visitante envia foto/PDF da fatura (ou digita o consumo), vê a estimativa e vira lead no CRM.
// Endpoint público por design: validação, limites e rate limit ficam aqui; service role só no servidor.
import { createHmac, randomUUID } from 'node:crypto';
import { quickEstimate } from './quick-estimate.js';

export const MAX_BYTES = 3 * 1024 * 1024; // limite de corpo da Vercel é 4,5 MB e o base64 cresce 33%
export const BUCKET = 'faturas';
const PER_IP_15MIN = 8;
const GLOBAL_PER_HOUR = 300; // teto de custo do OCR se alguém distribuir o ataque
const LEAD_WINDOW_MS = 2 * 60 * 60 * 1000;

// Assinatura binária de cada tipo aceito: o mimeType declarado pelo navegador não basta.
const SIGNATURES: Record<string, { ext: string; ok: (b: Buffer) => boolean }> = {
  'application/pdf': { ext: 'pdf', ok: (b) => b.subarray(0, 5).toString('latin1') === '%PDF-' },
  'image/jpeg': { ext: 'jpg', ok: (b) => b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff },
  'image/png': { ext: 'png', ok: (b) => b.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])) },
  'image/webp': { ext: 'webp', ok: (b) => b.subarray(0, 4).toString('latin1') === 'RIFF' && b.subarray(8, 12).toString('latin1') === 'WEBP' },
};

export interface Bill {
  consumption_kwh: number;
  amount_brl: number | null;
  tariff_rate: number | null;
  utility_company: string;
  consumer_class: string;
  connection_type: 'monofasico' | 'bifasico' | 'trifasico' | null;
  reference_month: string;
}

export interface Deps {
  // Cliente Supabase com service role (tipado solto: só usamos uma fatia da API).
  db: any;
  ocr: (base64: string, mimeType: string) => Promise<Record<string, unknown>>;
  /** Segredo do servidor usado para guardar o IP só como HMAC. */
  ipSecret: string;
  now?: () => Date;
}

type Result = { status: number; body: Record<string, unknown> };
const fail = (status: number, error: string): Result => ({ status, body: { success: false, error } });

const clean = (v: unknown, max: number) => (typeof v === 'string' ? v.replace(/\s+/g, ' ').trim().slice(0, max) : '');
const num = (v: unknown, min: number, max: number) => {
  const n = typeof v === 'string' ? Number(v.replace(/\./g, '').replace(',', '.')) : Number(v);
  return v !== null && v !== '' && Number.isFinite(n) && n >= min && n <= max ? n : null;
};
const CONNECTIONS = ['monofasico', 'bifasico', 'trifasico'] as const;
const connectionOf = (v: unknown) => CONNECTIONS.find((c) => c === String(v ?? '').toLowerCase().normalize('NFD').replace(/[^a-z]/g, '')) ?? null;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export function decodeBill(file: unknown, mimeType: unknown) {
  const sig = SIGNATURES[String(mimeType)];
  if (!sig || typeof file !== 'string') return { error: 'Envie um PDF ou uma foto (JPG, PNG ou WEBP) da fatura.' };
  const buffer = Buffer.from(file.replace(/^data:[^;,]+;base64,/, ''), 'base64');
  if (!buffer.length) return { error: 'Arquivo vazio.' };
  if (buffer.length > MAX_BYTES) return { error: 'Arquivo acima de 3 MB. Envie uma foto ou o PDF original da fatura.' };
  if (!sig.ok(buffer)) return { error: 'O arquivo não corresponde ao tipo informado.' };
  return { buffer, ext: sig.ext };
}

export function validateContact(body: Record<string, unknown>) {
  const name = clean(body.name, 120);
  const phone = String(body.phone ?? '').replace(/\D/g, '');
  const city = clean(body.city, 80);
  if (name.length < 2) return { error: 'Informe seu nome.' };
  if (phone.length < 10 || phone.length > 13) return { error: 'Informe um WhatsApp válido com DDD.' };
  if (city.length < 2) return { error: 'Informe sua cidade.' };
  return { name, phone, city };
}

/** HMAC do IP: sem o segredo do servidor não dá para descobrir o IP testando um a um. A chave é derivada, o segredo não é usado direto. */
export const hashIp = (ip: string, secret: string) =>
  createHmac('sha256', createHmac('sha256', secret).update('quark-fatura:ip').digest()).update(ip).digest('hex');

async function rateLimited(db: any, ipHash: string, now: Date) {
  const since = (ms: number) => new Date(now.getTime() - ms).toISOString();
  const [ip, all] = await Promise.all([
    db.from('bill_captures').select('id', { count: 'exact', head: true }).eq('ip_hash', ipHash).gte('created_at', since(15 * 60 * 1000)),
    db.from('bill_captures').select('id', { count: 'exact', head: true }).gte('created_at', since(60 * 60 * 1000)),
  ]);
  return (ip.count ?? 0) >= PER_IP_15MIN || (all.count ?? 0) >= GLOBAL_PER_HOUR;
}

/** Classe de Grupo A (média/alta tensão) ou optante B. Vazia ou desconhecida não conta. */
function isGroupAClass(consumerClass: string) {
  const c = consumerClass.normalize('NFD').replace(/\p{M}/gu, '').toUpperCase().trim();
  return /\b(A1|A2|A3A|A3|A4)\b/.test(c) || /^AS\b/.test(c) || /\bGRUPO A\b/.test(c) || (/OPTANTE/.test(c) && !/BRANCA/.test(c));
}

async function estimateFor(db: any, bill: Bill) {
  const { data: c } = await db.rpc('get_public_company');
  const company = (c ?? {}) as Record<string, unknown>;
  const opt = (v: unknown) => (v != null && Number.isFinite(Number(v)) ? Number(v) : undefined);
  const e = quickEstimate({
    bill: bill.amount_brl ?? 0,
    consumption: bill.consumption_kwh,
    // Sem tarifa lida mas com valor da conta, o motor tira a tarifa média da própria conta.
    tariff: bill.tariff_rate ?? (bill.amount_brl ? undefined : opt(company.tariff)),
    connectionType: ({ monofasico: 'mono', bifasico: 'bi', trifasico: 'tri' } as const)[bill.connection_type ?? 'bifasico'],
    sunHours: opt(company.sunHours),
    fioBTariff: opt(company.fioBTariff),
    publicLighting: opt(company.publicLighting),
  });
  const estimate = {
    kwp: Math.round(e.kwp * 100) / 100,
    modules: e.modules,
    area_m2: e.areaM2,
    generation_kwh: e.generation,
    bill_before: Math.round(e.billBefore),
    bill_after: Math.round(e.billAfter),
    monthly_savings: Math.round(e.monthlySavings),
  };
  return { estimate, rawKwp: e.kwp };
}

/** action=ler: lê a fatura. action=manual: consumo digitado. Os dois devolvem capture_id + estimativa. */
async function startCapture(body: Record<string, unknown>, ip: string, { db, ocr, ipSecret, now = () => new Date() }: Deps): Promise<Result> {
  if (body.consent !== true) return fail(400, 'É preciso autorizar o uso dos dados para a simulação.');
  const manual = body.action === 'manual';
  let file: { buffer: Buffer; ext: string } | undefined;
  let bill: Bill;
  let groupA = false;

  if (manual) {
    const consumption = num(body.consumption_kwh, 30, 100_000);
    const amount = body.amount_brl == null || body.amount_brl === '' ? null : num(body.amount_brl, 1, 1_000_000);
    if (!consumption) return fail(400, 'Informe o consumo em kWh por mês (está na sua conta de luz).');
    if (body.amount_brl != null && body.amount_brl !== '' && amount == null) return fail(400, 'Valor da conta inválido.');
    bill = { consumption_kwh: Math.round(consumption), amount_brl: amount, tariff_rate: null, utility_company: '', consumer_class: '', connection_type: null, reference_month: '' };
  } else {
    const decoded = decodeBill(body.file, body.mimeType);
    if ('error' in decoded) return fail(400, decoded.error as string);
    file = decoded;
  }

  const ipHash = hashIp(ip, ipSecret);
  if (await rateLimited(db, ipHash, now())) return fail(429, 'Muitas tentativas. Tente de novo em alguns minutos.');

  if (file) {
    let parsed: Record<string, unknown>;
    try {
      parsed = await ocr(file.buffer.toString('base64'), String(body.mimeType));
    } catch (err) {
      console.error('[fatura] OCR falhou:', (err as Error).message);
      return fail(502, 'Não conseguimos ler a fatura agora. Tente de novo ou digite seu consumo.');
    }
    const consumption = num(parsed.consumption_kwh, 1, 1_000_000);
    if (!consumption) return fail(422, 'Não identificamos o consumo na fatura. Envie uma foto nítida da conta inteira ou digite seu consumo.');
    bill = {
      consumption_kwh: Math.round(consumption),
      amount_brl: num(parsed.amount_brl, 0, 10_000_000),
      tariff_rate: num(parsed.tariff_rate, 0.3, 3),
      utility_company: clean(parsed.utility_company, 80),
      consumer_class: clean(parsed.consumer_class, 60),
      connection_type: connectionOf(parsed.connection_type),
      reference_month: clean(parsed.reference_month, 10),
    };
    groupA = clean(parsed.tariff_group, 5).toUpperCase() === 'A' || isGroupAClass(bill.consumer_class);
  }

  const id = randomUUID();
  const { estimate, rawKwp } = await estimateFor(db, bill!);
  // Fora da baixa tensão (ou porte grande) não mostramos número: vai para atendimento.
  const specialist = manual && body.has_demand === true ? 'demanda_informada' : groupA ? 'grupo_a' : rawKwp > 75 ? 'acima_75kwp' : null;
  let filePath: string | null = null;
  if (file) {
    filePath = `${id}.${file.ext}`;
    const up = await db.storage.from(BUCKET).upload(filePath, file.buffer, { contentType: String(body.mimeType), upsert: false });
    if (up.error) {
      console.error('[fatura] upload falhou:', up.error.message);
      filePath = null;
    }
  }

  const { error } = await db.from('bill_captures').insert({
    id,
    mode: manual ? 'manual' : 'fatura',
    consumption_kwh: bill!.consumption_kwh,
    amount_brl: bill!.amount_brl,
    tariff: bill!.tariff_rate,
    utility_company: bill!.utility_company || null,
    consumer_class: bill!.consumer_class || null,
    connection_type: bill!.connection_type,
    reference_month: bill!.reference_month || null,
    file_path: filePath,
    file_mime: filePath ? String(body.mimeType) : null,
    estimate: specialist ? { specialist } : estimate,
    consent_at: now().toISOString(),
    ip_hash: ipHash,
  });
  if (error) {
    console.error('[fatura] insert falhou:', error.message);
    if (filePath) await db.storage.from(BUCKET).remove([filePath]);
    return fail(500, 'Não conseguimos processar agora. Tente de novo.');
  }
  // Nome, CPF e nº de instalação da fatura nem são pedidos ao OCR: só o que a simulação usa volta ao navegador.
  const result = specialist ? { estimate: null, specialist } : { estimate };
  return { status: 200, body: { success: true, capture_id: id, bill: bill!, ...result } };
}

const brl = (n: number | null | undefined) => (n == null ? '—' : `R$ ${Number(n).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`);

/** action=lead: nome, WhatsApp e cidade viram oportunidade na etapa Lead do CRM, ligada à captura. */
async function createLead(body: Record<string, unknown>, { db, now = () => new Date() }: Deps): Promise<Result> {
  // Honeypot: robô preenche o campo oculto; respondemos ok sem gravar nada.
  if (clean(body.website, 200)) return { status: 200, body: { success: true } };
  const contact = validateContact(body);
  if ('error' in contact) return fail(400, contact.error as string);
  const id = String(body.capture_id ?? '');
  if (!UUID.test(id)) return fail(400, 'Simulação não encontrada. Comece de novo.');

  // Reivindica a captura de forma atômica: só uma requisição passa de 'lida' para 'lead'.
  const claimed = await db
    .from('bill_captures')
    .update({ status: 'lead', name: contact.name, phone: contact.phone, city: contact.city, updated_at: now().toISOString() })
    .eq('id', id)
    .eq('status', 'lida')
    .gte('created_at', new Date(now().getTime() - LEAD_WINDOW_MS).toISOString())
    .select('*')
    .maybeSingle();
  if (claimed.error || !claimed.data) return fail(410, 'Sua simulação expirou. Envie a fatura ou o consumo de novo.');
  const c = claimed.data;
  const est = c.estimate ?? {};

  const notes = [
    c.mode === 'fatura' ? 'Lead do site: enviou a conta de luz.' : 'Lead do site: digitou o consumo.',
    `Conta: ${c.utility_company || 'distribuidora não informada'} · classe ${c.consumer_class || '—'} · ref. ${c.reference_month || '—'} · ${brl(c.amount_brl)} · ${c.consumption_kwh} kWh/mês`,
    est.specialist
      ? 'Sem estimativa no site (média/alta tensão ou porte grande). Atender manualmente.'
      : `Estimativa mostrada: ${est.kwp ?? '—'} kWp · ${est.modules ?? '—'} módulos · economia ~${brl(est.monthly_savings)}/mês`,
    c.file_path ? 'Fatura anexada: ver aba Faturas do site.' : '',
    `Consentimento LGPD: ${c.consent_at}`,
  ].filter(Boolean).join('\n');

  const opp = await db
    .from('opportunities')
    .insert({
      title: contact.name,
      phone: contact.phone,
      city: contact.city,
      status: 'Lead',
      source: c.mode === 'fatura' ? 'Site - Fatura' : 'Site - Consumo',
      segment: 'solar',
      services: ['solar'],
      temperature: 'quente',
      consumption_kwh: c.consumption_kwh,
      avg_bill: c.amount_brl,
      tariff: c.tariff,
      connection_type: c.connection_type,
      system_power: est.kwp ?? null,
      notes,
    })
    .select('id')
    .single();

  if (opp.error) {
    console.error('[fatura] oportunidade falhou:', opp.error.message);
    await db.from('bill_captures').update({ status: 'lida' }).eq('id', id); // devolve para tentar de novo
    return fail(500, 'Não conseguimos enviar agora. Tente de novo.');
  }
  await db.from('bill_captures').update({ opportunity_id: opp.data.id }).eq('id', id);
  return { status: 200, body: { success: true } };
}

export function handleFatura(body: unknown, ip: string, deps: Deps): Promise<Result> {
  const b = (body && typeof body === 'object' ? body : {}) as Record<string, unknown>;
  if (b.action === 'ler' || b.action === 'manual') return startCapture(b, ip, deps);
  if (b.action === 'lead') return createLead(b, deps);
  return Promise.resolve(fail(400, 'Ação inválida.'));
}
