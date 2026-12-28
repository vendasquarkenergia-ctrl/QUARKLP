import React, { useCallback, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, Building2, CheckCircle2, FileUp, Gauge, Keyboard, Loader2, Lock, Receipt, Sun, Zap } from 'lucide-react';
import { formatPhone, isValidPhone, PHONE_ERROR } from '../lib/utils';
import { whatsappUrl } from '../lib/constants';

const MAX_PDF = 3 * 1024 * 1024;
const MAX_IMAGE_SIDE = 2000;

interface Bill {
  consumption_kwh: number;
  amount_brl: number | null;
  utility_company: string;
  consumer_class: string;
  reference_month: string;
}
interface Estimate {
  kwp: number;
  modules: number;
  area_m2: number;
  generation_kwh: number;
  bill_before: number;
  bill_after: number;
  monthly_savings: number;
}
type Step = 'inicio' | 'manual' | 'resultado' | 'pronto';

const brl = (n: number) => n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });
const int = (n: number) => n.toLocaleString('pt-BR', { maximumFractionDigits: 2 });
const toNumber = (s: string) => Number(s.replace(/\./g, '').replace(',', '.'));

const readDataUrl = (blob: Blob) =>
  new Promise<string>((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(String(r.result));
    r.onerror = () => reject(r.error);
    r.readAsDataURL(blob);
  });

// Fotos de celular passam de 3 MB fácil (e HEIC não é lido por todo servidor): reduz e converte para JPEG no próprio navegador.
async function imageToJpeg(file: File) {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, MAX_IMAGE_SIDE / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext('2d')!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, 'image/jpeg', 0.85));
  if (!blob) throw new Error('imagem');
  return readDataUrl(blob);
}

async function api<T>(body: Record<string, unknown>): Promise<T> {
  const res = await fetch('/api/fatura', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
    .catch(() => { throw new Error('Sem conexão. Confira sua internet e tente de novo.'); });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.success) throw new Error(data.error || 'Não conseguimos processar agora. Tente de novo.');
  return data as T;
}

export default function BillSimulator() {
  const input = useRef<HTMLInputElement>(null);
  const [step, setStep] = useState<Step>('inicio');
  const [consent, setConsent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [manual, setManual] = useState({ consumption: '', amount: '', demand: false });
  const [result, setResult] = useState<{ capture_id: string; bill: Bill; estimate: Estimate | null } | null>(null);
  const [form, setForm] = useState({ name: '', phone: '', city: '', website: '' });

  // foco no passo novo, só depois que a pessoa navegou (nunca ao abrir a página)
  const moved = useRef(false);
  const stepRef = useCallback((el: HTMLDivElement | null) => { if (el && moved.current) el.focus({ preventScroll: true }); }, []);

  const go = (s: Step) => {
    moved.current = true;
    setError('');
    setStep(s);
    document.getElementById('fatura')?.scrollIntoView({ behavior: 'auto', block: 'start' });
  };

  const start = async (body: Record<string, unknown>) => {
    setBusy(true);
    setError('');
    try {
      setResult(await api({ ...body, consent }));
      go('resultado');
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  };

  const upload = async (file?: File) => {
    if (input.current) input.current.value = '';
    if (!file) return;
    const isPdf = file.type === 'application/pdf' || /\.pdf$/i.test(file.name);
    if (isPdf && file.size > MAX_PDF) return setError('PDF acima de 3 MB. Envie o PDF original da distribuidora ou uma foto.');
    let data: string;
    try {
      data = isPdf ? await readDataUrl(file) : await imageToJpeg(file);
    } catch {
      return setError('Não conseguimos abrir esse arquivo. Envie um PDF ou uma foto em JPG ou PNG.');
    }
    start({ action: 'ler', file: data, mimeType: isPdf ? 'application/pdf' : 'image/jpeg' });
  };

  const submitManual = (e: React.FormEvent) => {
    e.preventDefault();
    start({ action: 'manual', consumption_kwh: toNumber(manual.consumption), amount_brl: manual.amount ? toNumber(manual.amount) : null, has_demand: manual.demand });
  };

  const submitLead = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!result) return;
    if (!isValidPhone(form.phone)) return setError(PHONE_ERROR);
    setBusy(true);
    setError('');
    try {
      await api({ action: 'lead', capture_id: result.capture_id, ...form });
      go('pronto');
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  };

  const card = 'bg-[#0c0c0c] border border-white/[0.08] rounded-2xl md:rounded-2xl p-6 md:p-12';
  const field = 'w-full bg-white/[0.02] border border-white/10 rounded-xl p-4 md:p-5 text-base md:text-lg focus:outline-none focus:border-quark-lima/50 focus:ring-1 focus:ring-quark-lima/50 transition-colors text-white placeholder:text-ink-500';
  const primary = 'w-full flex items-center justify-center gap-2 rounded-xl bg-quark-lima text-black font-semibold text-lg py-4 md:py-5 hover:brightness-110 transition disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer';

  const est = result?.estimate;
  const bill = result?.bill;

  return (
    <section id="fatura" className="py-16 md:py-28 px-4 md:px-6 border-t border-white/[0.06] scroll-mt-20">
      <div className="max-w-3xl mx-auto">
        <p className="text-sm md:text-base text-ink-400 mb-3">Simulação pela sua conta de luz</p>
        <h2 className="font-heading text-3xl md:text-5xl font-medium tracking-[-0.04em] leading-tight mb-4">Veja o sistema indicado <span className="text-quark-gray">e a economia estimada.</span></h2>
        <p className="text-ink-400 text-base md:text-lg mb-8 md:mb-12">
          Envie a foto ou o PDF da sua fatura (ou digite o consumo) e veja o sistema indicado e uma estimativa de economia. Na baixa tensão, a conta continua com a contribuição de iluminação pública (CIP) e a energia: o que os créditos não cobriram mais o Fio B sobre a energia compensada, ou o custo de disponibilidade (taxa mínima), o que for maior.
        </p>

        <div className={card}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={step} ref={stepRef} tabIndex={-1} className="outline-none" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.3 }}>
              {(step === 'inicio' || step === 'manual') && (
                <>
                  <label className="flex items-start gap-3 text-sm md:text-base text-ink-300 leading-snug mb-6 cursor-pointer">
                    <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-1 h-5 w-5 shrink-0 accent-[#D1E151]" />
                    <span>
                      Autorizo a Quark Energia a usar os dados da minha conta de luz para esta simulação e a guardá-los, com acesso restrito à equipe, para preparar minha proposta, conforme a LGPD.
                    </span>
                  </label>
                  {!consent && <p className="-mt-3 mb-5 text-sm text-quark-lima">Marque a autorização para liberar a simulação.</p>}
                </>
              )}

              {step === 'inicio' && (
                <div className="grid gap-3 md:gap-4">
                  <input ref={input} type="file" accept="application/pdf,image/*" className="hidden" onChange={(e) => upload(e.target.files?.[0])} />
                  <button type="button" disabled={!consent || busy} onClick={() => input.current?.click()} className="flex items-center gap-4 w-full p-5 md:p-6 rounded-xl border border-quark-lima/30 bg-quark-lima/[0.06] hover:bg-quark-lima/[0.1] transition text-left disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer">
                    {busy ? <Loader2 className="w-8 h-8 text-quark-lima animate-spin shrink-0" /> : <FileUp className="w-8 h-8 text-quark-lima shrink-0" />}
                    <span>
                      <span className="block text-lg md:text-xl font-medium">{busy ? 'Lendo sua fatura…' : 'Enviar foto ou PDF da fatura'}</span>
                      <span className="block text-sm text-ink-400">Lemos consumo, valor, distribuidora e classe da fatura</span>
                    </span>
                  </button>
                  <button type="button" disabled={!consent || busy} onClick={() => go('manual')} className="flex items-center gap-4 w-full p-5 md:p-6 rounded-xl border border-white/5 bg-white/[0.03] hover:bg-white/[0.06] transition text-left disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer">
                    <Keyboard className="w-8 h-8 text-ink-300 shrink-0" />
                    <span>
                      <span className="block text-lg md:text-xl font-medium">Prefiro digitar meu consumo</span>
                      <span className="block text-sm text-ink-400">Consumo em kWh e valor da conta</span>
                    </span>
                  </button>
                </div>
              )}

              {step === 'manual' && (
                <form onSubmit={submitManual} className="grid gap-4">
                  <label className="grid gap-2">
                    <span className="text-ink-300">Consumo mensal (kWh)</span>
                    <input required inputMode="numeric" placeholder="Ex.: 650" value={manual.consumption} onChange={(e) => setManual({ ...manual, consumption: e.target.value.replace(/[^\d.,]/g, '') })} className={field} />
                  </label>
                  <label className="grid gap-2">
                    <span className="text-ink-300">Valor da conta (R$) <span className="text-ink-500">opcional</span></span>
                    <input inputMode="decimal" placeholder="Ex.: 720,00" value={manual.amount} onChange={(e) => setManual({ ...manual, amount: e.target.value.replace(/[^\d.,]/g, '') })} className={field} />
                  </label>
                  <label className="flex items-center gap-3 min-h-11 text-ink-300 leading-snug cursor-pointer">
                    <input type="checkbox" checked={manual.demand} onChange={(e) => setManual({ ...manual, demand: e.target.checked })} className="h-5 w-5 shrink-0 accent-[#D1E151]" />
                    <span>Minha conta tem demanda contratada (média ou alta tensão)</span>
                  </label>
                  <div className="flex gap-3">
                    <button type="button" onClick={() => go('inicio')} className="px-5 rounded-xl border border-white/10 text-ink-300 hover:bg-white/[0.04] cursor-pointer" aria-label="Voltar">
                      <ArrowLeft className="w-5 h-5" />
                    </button>
                    <button type="submit" disabled={!consent || busy} className={primary}>
                      {busy ? <Loader2 className="w-5 h-5 animate-spin" /> : null} Ver minha economia
                    </button>
                  </div>
                </form>
              )}

              {(step === 'resultado' || step === 'pronto') && bill && (
                <div className="grid gap-6">
                  {step === 'pronto' && (
                    <div className="flex items-center gap-3 text-quark-lima">
                      <CheckCircle2 className="w-7 h-7 shrink-0" />
                      <p className="text-lg md:text-xl font-medium">{est ? 'Recebemos seus dados. Um especialista vai te chamar no WhatsApp com a proposta.' : 'Recebemos seus dados. Nossa equipe vai te chamar no WhatsApp.'}</p>
                    </div>
                  )}
                  {est ? (
                  <div className="rounded-xl bg-quark-lima/10 border border-quark-lima/20 p-6 text-center">
                    <p className="text-sm text-ink-300">Economia estimada por mês</p>
                    <p className="font-mono tabular-nums text-5xl md:text-6xl font-medium tracking-[-0.03em] text-quark-lima mt-2">{brl(est.monthly_savings)}</p>
                    <p className="text-ink-400 mt-2">conta de {brl(est.bill_before)} para cerca de {brl(est.bill_after)}</p>
                    <p className="text-xs text-ink-500 mt-3">Na baixa tensão, continuam na sua conta a iluminação pública (CIP) e a energia: o que os créditos não cobrirem mais o Fio B, ou o custo de disponibilidade (taxa mínima), o que for maior.</p>
                  </div>
                  ) : (
                    <div className="rounded-xl bg-quark-lima/10 border border-quark-lima/20 p-6 text-center">
                      <h3 className="text-xl md:text-2xl font-medium text-quark-lima">Sua conta precisa de uma análise própria</h3>
                      <p className="text-ink-300 mt-3">Esta simulação foi feita para contas de baixa tensão. Para o seu caso, não mostramos um número. Deixe seu contato para a nossa equipe falar com você.</p>
                    </div>
                  )}
                  <div className="grid sm:grid-cols-2 gap-3">
                    <Info icon={<Zap />} title={`${int(bill.consumption_kwh)} kWh/mês`} sub={`Consumo${bill.reference_month ? ` · ref. ${bill.reference_month}` : ''}`} />
                    {bill.amount_brl != null && <Info icon={<Receipt />} title={brl(bill.amount_brl)} sub="Valor da conta" />}
                    {bill.utility_company && <Info icon={<Building2 />} title={bill.utility_company} sub={bill.consumer_class ? `Classe ${bill.consumer_class}` : 'Distribuidora'} />}
                    {est && (
                      <>
                        <Info icon={<Sun />} title={`${int(est.kwp)} kWp · ${est.modules} módulos`} sub={`Sistema indicado · cerca de ${est.area_m2} m²`} />
                        <Info icon={<Gauge />} title={`${int(est.generation_kwh)} kWh/mês`} sub="Geração estimada" />
                      </>
                    )}
                  </div>

                  {step === 'resultado' ? (
                    <form onSubmit={submitLead} className="grid gap-3">
                      <p className="text-lg font-medium mt-2">{est ? 'Receba a proposta completa no WhatsApp' : 'Fale com a Quark pelo WhatsApp'}</p>
                      <input required minLength={2} autoComplete="name" placeholder="Seu nome" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={field} />
                      <input required type="tel" inputMode="tel" autoComplete="tel" placeholder="WhatsApp com DDD" value={form.phone} onChange={(e) => setForm({ ...form, phone: formatPhone(e.target.value) })} className={field} />
                      <input required minLength={2} autoComplete="address-level2" placeholder="Sua cidade" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} className={field} />
                      <input tabIndex={-1} autoComplete="off" aria-hidden className="hidden" value={form.website} onChange={(e) => setForm({ ...form, website: e.target.value })} />
                      <button type="submit" disabled={busy} className={primary}>
                        {busy ? <Loader2 className="w-5 h-5 animate-spin" /> : null} {est ? 'Quero minha proposta' : 'Quero falar com a equipe'}
                      </button>
                      <p className="flex items-center justify-center gap-1.5 text-sm text-ink-500">
                        <Lock className="w-4 h-4" /> Seus dados são usados para esta simulação e para preparar a sua proposta.
                      </p>
                    </form>
                  ) : (
                    <a
                      href={whatsappUrl(est
                        ? `Olá! Sou ${form.name}, de ${form.city}. Fiz a simulação no site: consumo de ${int(bill.consumption_kwh)} kWh/mês e sistema indicado de ${int(est.kwp)} kWp. Quero a proposta.`
                        : `Olá! Sou ${form.name}, de ${form.city}. Enviei meu consumo no site: ${int(bill.consumption_kwh)} kWh/mês. Minha conta precisa de uma análise própria e quero falar com a equipe.`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={primary}
                    >
                      Falar com um especialista agora
                    </a>
                  )}
                </div>
              )}

              {error && (
                <p role="alert" className="mt-5 text-quark-alert">
                  {error}
                </p>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

function Info({ icon, title, sub }: { icon: React.ReactElement<{ className?: string }>; title: string; sub: string }) {
  return (
    <div className="flex items-center gap-4 rounded-xl border border-white/5 bg-white/[0.03] p-4">
      <span className="text-ink-400 shrink-0">{React.cloneElement(icon, { className: 'w-[18px] h-[18px]', strokeWidth: 1.5 })}</span>
      <span className="min-w-0">
        <span className="block font-mono tabular-nums truncate">{title}</span>
        <span className="block text-sm text-ink-400">{sub}</span>
      </span>
    </div>
  );
}
