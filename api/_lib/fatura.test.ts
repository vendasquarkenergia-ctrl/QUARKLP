// Rodar: npm test (node --test, OCR e Supabase falsos em memória, sem rede)
import test from 'node:test';
import assert from 'node:assert/strict';
import { decodeBill, handleFatura, hashIp, validateContact, type Deps } from './fatura.ts';

const PDF = Buffer.from('%PDF-1.4 fatura').toString('base64');
const OCR_OK = { consumption_kwh: 820, amount_brl: 901.5, tariff_rate: 1.02, utility_company: 'Equatorial Alagoas', consumer_class: 'B1 Residencial', connection_type: 'Bifásico', reference_month: '10/2026' };

/** Supabase mínimo: filtros eq/gte encadeados, insert/update/select e storage. */
function fakeDb({ failOpportunity = false } = {}) {
  const tables: Record<string, any[]> = { bill_captures: [], opportunities: [] };
  const files: string[] = [];
  const query = (table: string) => {
    const filters: ((r: any) => boolean)[] = [];
    let op: { kind: 'select' | 'update' | 'insert'; patch?: any; head?: boolean } = { kind: 'select' };
    const rows = () => tables[table].filter((r) => filters.every((f) => f(r)));
    const run = () => {
      if (op.kind === 'insert') {
        if (table === 'opportunities' && failOpportunity) return { data: null, error: { message: 'boom' } };
        const row = { id: op.patch.id ?? `opp-${tables[table].length + 1}`, created_at: new Date().toISOString(), status: 'lida', ...op.patch };
        tables[table].push(row);
        return { data: [row], error: null };
      }
      const hit = rows();
      if (op.kind === 'update') hit.forEach((r) => Object.assign(r, op.patch));
      return { data: hit, error: null, count: hit.length };
    };
    const q: any = {
      select: (_c?: string, o?: { head?: boolean }) => { if (op.kind === 'select') op = { kind: 'select', head: o?.head }; return q; },
      insert: (patch: any) => { op = { kind: 'insert', patch }; return q; },
      update: (patch: any) => { op = { kind: 'update', patch }; return q; },
      eq: (k: string, v: unknown) => { filters.push((r) => r[k] === v); return q; },
      gte: (k: string, v: string) => { filters.push((r) => r[k] >= v); return q; },
      single: async () => { const r = run(); return { data: r.data?.[0] ?? null, error: r.error }; },
      maybeSingle: async () => { const r = run(); return { data: r.data?.[0] ?? null, error: r.error }; },
      then: (ok: any, ko: any) => Promise.resolve(run()).then(ok, ko),
    };
    return q;
  };
  const db = {
    from: query,
    rpc: async () => ({ data: { tariff: 1.0, sunHours: 5.2 }, error: null }),
    storage: { from: () => ({ upload: async (p: string) => (files.push(p), { error: null }), remove: async (ps: string[]) => (ps.forEach((p) => files.splice(files.indexOf(p), 1)), { error: null }) }) },
  };
  return { db, tables, files };
}

const deps = (over: Partial<Deps> & { failOpportunity?: boolean } = {}) => {
  const f = fakeDb({ failOpportunity: over.failOpportunity });
  return { ...f, deps: { db: f.db, ocr: over.ocr ?? (async () => OCR_OK), ipSecret: 'segredo-de-teste' } as Deps };
};

test('decodeBill confere assinatura, tipo e tamanho', () => {
  assert.ok('buffer' in decodeBill(PDF, 'application/pdf'));
  assert.ok('error' in decodeBill(PDF, 'image/png'));
  assert.ok('error' in decodeBill(PDF, 'text/html'));
  assert.ok('error' in decodeBill(Buffer.concat([Buffer.from('%PDF-'), Buffer.alloc(3 * 1024 * 1024)]).toString('base64'), 'application/pdf'));
});

test('validateContact exige nome, WhatsApp com DDD e cidade', () => {
  assert.deepEqual(validateContact({ name: ' Ana ', phone: '(82) 99999-0000', city: 'Maceió' }), { name: 'Ana', phone: '82999990000', city: 'Maceió' });
  assert.ok('error' in validateContact({ name: 'Ana', phone: '9999', city: 'Maceió' }));
});

test('fatura: lê, estima, guarda arquivo e vira oportunidade "Site - Fatura" com consumo', async () => {
  const { deps: d, tables, files } = deps();
  assert.equal((await handleFatura({ action: 'ler', file: PDF, mimeType: 'application/pdf' }, '1.1.1.1', d)).status, 400); // sem consentimento

  const r = await handleFatura({ action: 'ler', file: PDF, mimeType: 'application/pdf', consent: true }, '1.1.1.1', d);
  assert.equal(r.status, 200);
  const est = r.body.estimate as any;
  assert.ok(est.kwp > 0 && est.modules >= 4 && est.monthly_savings > 0, JSON.stringify(est));
  assert.equal((r.body.bill as any).connection_type, 'bifasico');
  assert.equal(files.length, 1);

  const lead = await handleFatura({ action: 'lead', capture_id: r.body.capture_id, name: 'Ana', phone: '82999990000', city: 'Maceió' }, '1.1.1.1', d);
  assert.equal(lead.status, 200);
  const opp = tables.opportunities[0];
  assert.equal(opp.source, 'Site - Fatura');
  assert.equal(opp.status, 'Lead');
  assert.equal(opp.consumption_kwh, 820);
  assert.equal(tables.bill_captures[0].opportunity_id, opp.id);
  assert.equal(tables.bill_captures[0].status, 'lead');

  const again = await handleFatura({ action: 'lead', capture_id: r.body.capture_id, name: 'Ana', phone: '82999990000', city: 'Maceió' }, '1.1.1.1', d);
  assert.equal(again.status, 410); // captura usada uma vez só
});

test('manual: consumo digitado vira "Site - Consumo"; consumo absurdo é recusado', async () => {
  const { deps: d, tables, files } = deps();
  assert.equal((await handleFatura({ action: 'manual', consent: true, consumption_kwh: '5' }, 'ip', d)).status, 400);
  const r = await handleFatura({ action: 'manual', consent: true, consumption_kwh: '650', amount_brl: '720,50' }, 'ip', d);
  assert.equal(r.status, 200);
  assert.equal((r.body.bill as any).amount_brl, 720.5);
  await handleFatura({ action: 'lead', capture_id: r.body.capture_id, name: 'Bia', phone: '82988887777', city: 'Arapiraca' }, 'ip', d);
  assert.equal(tables.opportunities[0].source, 'Site - Consumo');
  assert.equal(files.length, 0);
});

test('OCR sem consumo legível → 422 e nada gravado', async () => {
  const { deps: d, tables } = deps({ ocr: async () => ({ consumption_kwh: 0 }) });
  const r = await handleFatura({ action: 'ler', file: PDF, mimeType: 'application/pdf', consent: true }, 'ip', d);
  assert.equal(r.status, 422);
  assert.equal(tables.bill_captures.length, 0);
});

test('rate limit por IP: 9ª captura em 15 min é bloqueada', async () => {
  const { deps: d } = deps();
  for (let i = 0; i < 8; i++) assert.equal((await handleFatura({ action: 'manual', consent: true, consumption_kwh: 500 }, '9.9.9.9', d)).status, 200);
  assert.equal((await handleFatura({ action: 'manual', consent: true, consumption_kwh: 500 }, '9.9.9.9', d)).status, 429);
  assert.equal((await handleFatura({ action: 'manual', consent: true, consumption_kwh: 500 }, '8.8.8.8', d)).status, 200);
});

test('honeypot responde ok sem gravar; falha no CRM devolve a captura', async () => {
  const { deps: d, tables } = deps({ failOpportunity: true });
  assert.equal((await handleFatura({ action: 'lead', website: 'x', name: 'Bot', phone: '82999990000', city: 'X' }, 'ip', d)).status, 200);
  const r = await handleFatura({ action: 'manual', consent: true, consumption_kwh: 500 }, 'ip', d);
  const lead = await handleFatura({ action: 'lead', capture_id: r.body.capture_id, name: 'Ana', phone: '82999990000', city: 'Maceió' }, 'ip', d);
  assert.equal(lead.status, 500);
  assert.equal(tables.bill_captures[0].status, 'lida');
});

const ler = (ocr: Record<string, unknown>) => {
  const f = deps({ ocr: async () => ({ ...OCR_OK, ...ocr }) });
  return handleFatura({ action: 'ler', file: PDF, mimeType: 'application/pdf', consent: true }, 'ip', f.deps).then((r) => ({ r, ...f }));
};
const semNumero = (r: { status: number; body: Record<string, unknown> }, motivo: string) => {
  assert.equal(r.status, 200);
  assert.equal(r.body.estimate, null);
  assert.equal(r.body.specialist, motivo);
  assert.doesNotMatch(JSON.stringify(r.body), /"kwp"|modules|savings|bill_after|bill_before|generation_kwh|area_m2/);
};
const comNumero = (r: { status: number; body: Record<string, unknown> }) => {
  assert.equal(r.status, 200);
  assert.ok((r.body.estimate as any).kwp > 0);
  assert.equal('specialist' in r.body, false);
};

test('fatura: classe de média/alta tensão ou tariff_group "A" vai para atendimento', async () => {
  for (const consumer_class of ['A4', 'A3a Industrial', 'AS', 'Optante B', 'Grupo A', 'Comercial a4']) {
    const { r, tables } = await ler({ consumer_class });
    semNumero(r, 'grupo_a');
    assert.deepEqual(tables.bill_captures[0].estimate, { specialist: 'grupo_a' });
  }
  semNumero((await ler({ consumer_class: '', tariff_group: 'A' })).r, 'grupo_a');
});

test('fatura: baixa tensão e classe vazia seguem com estimativa', async () => {
  for (const consumer_class of ['B1 Residencial', 'B3 Comercial', 'B3 optante tarifa branca', '']) comNumero((await ler({ consumer_class })).r);
  comNumero((await ler({ tariff_group: 'B' })).r);
});

test('porte acima de 75 kWp não recebe número, nos dois caminhos', async () => {
  semNumero((await ler({ consumption_kwh: 30000, amount_brl: 21000 })).r, 'acima_75kwp');
  const manual = (extra: Record<string, unknown>) => handleFatura({ action: 'manual', consent: true, ...extra }, 'ip', deps().deps);
  semNumero(await manual({ consumption_kwh: 30000 }), 'acima_75kwp');
  comNumero(await manual({ consumption_kwh: 8000 }));
});

test('manual com demanda: sem número, lead no CRM sem system_power e um só no clique duplo', async () => {
  const { deps: d, tables } = deps();
  comNumero(await handleFatura({ action: 'manual', consent: true, consumption_kwh: 650, has_demand: false }, 'ip', d));
  const r = await handleFatura({ action: 'manual', consent: true, consumption_kwh: 650, has_demand: true }, 'ip', d);
  semNumero(r, 'demanda_informada');
  const lead = { action: 'lead', capture_id: r.body.capture_id, name: 'Ana', phone: '82999990000', city: 'Maceió' };
  const [a, b] = await Promise.all([handleFatura(lead, 'ip', d), handleFatura(lead, 'ip', d)]);
  assert.deepEqual([a.status, b.status].sort(), [200, 410]);
  assert.equal(tables.opportunities.length, 1);
  const opp = tables.opportunities[0];
  assert.equal(opp.system_power, null);
  assert.deepEqual([opp.source, opp.status], ['Site - Consumo', 'Lead']);
  assert.match(opp.notes, /Sem estimativa no site \(média\/alta tensão ou porte grande\)\. Atender manualmente\./);
  assert.doesNotMatch(opp.notes, /Estimativa mostrada/);
});

test('o IP é guardado como HMAC: muda com o segredo e o limite continua por IP', async () => {
  assert.match(hashIp('1.2.3.4', 'a'), /^[0-9a-f]{64}$/);
  assert.equal(hashIp('1.2.3.4', 'a'), hashIp('1.2.3.4', 'a'));
  assert.notEqual(hashIp('1.2.3.4', 'a'), hashIp('1.2.3.4', 'b'));
  assert.notEqual(hashIp('1.2.3.4', 'a'), hashIp('1.2.3.5', 'a'));
  const { deps: d, tables } = deps();
  await handleFatura({ action: 'manual', consent: true, consumption_kwh: 500 }, '1.2.3.4', d);
  assert.equal(tables.bill_captures[0].ip_hash, hashIp('1.2.3.4', 'segredo-de-teste'));
});
