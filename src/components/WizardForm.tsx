import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, ArrowRight, CheckCircle2, ChevronRight, Loader2 } from 'lucide-react';
import StepProgress from './StepProgress';
import { maintenanceLead, quoteLead, sendLead } from '../lib/leads';
import { WHATSAPP_URL } from '../lib/constants';
import { formatPhone, isValidPhone, PHONE_ERROR } from '../lib/utils';
import { isLikelyBot } from '../lib/antibot';

type WizardFormProps = {
  /** valor da conta em R$; 0 quando o pedido é de manutenção */
  onSubmit: (bill: number) => void;
};

const MANUTENCAO = 'Manutenção ou limpeza';
const UFS = 'AC AL AM AP BA CE DF ES GO MA MG MS MT PA PB PE PI PR RJ RN RO RR RS SC SE SP TO'.split(' ');

export default function WizardForm({ onSubmit }: WizardFormProps) {
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState<Record<string, string>>({ state: 'AL' });
  const [isSending, setIsSending] = useState(false);
  const [submitError, setSubmitError] = useState(false);
  const [phoneError, setPhoneError] = useState(false);
  const [openedAt] = useState(() => Date.now());

  const [cities, setCities] = useState<{ id: number; nome: string }[]>([]);
  const [citiesFailed, setCitiesFailed] = useState(false);

  useEffect(() => {
    const abortController = new AbortController();
    if (formData.state) {
      setCities([]);
      setCitiesFailed(false);
      fetch(`https://servicodados.ibge.gov.br/api/v1/localidades/estados/${formData.state}/municipios?orderBy=nome`, { signal: abortController.signal })
        .then(res => (res.ok ? res.json() : Promise.reject(new Error(`IBGE ${res.status}`))))
        .then(data => setCities(data))
        .catch(err => { if (err.name !== 'AbortError') setCitiesFailed(true); });
    }
    return () => abortController.abort();
  }, [formData.state]);

  const isMaintenance = formData.service === MANUTENCAO;

  // foco no passo novo, só depois que a pessoa navegou (nunca ao abrir a página)
  const moved = useRef(false);
  const headingRef = useCallback((el: HTMLHeadingElement | null) => { if (el && moved.current) el.focus({ preventScroll: true }); }, []);

  const updateData = (key: string, value: string) => {
    setFormData(prev => ({ ...prev, [key]: value }));
  };

  // só avança a partir da etapa renderizada: ignora toque duplo e cliques na etapa que está saindo (animação)
  const nextStep = () => { moved.current = true; setStep(s => (s === step ? s + 1 : s)); };
  const prevStep = () => { moved.current = true; setStep(s => (s !== step ? s : isMaintenance ? 0 : s - 1)); };

  const handleFinalSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSending) return;
    // antes do anti-robô: pessoa rápida com número errado não pode ver "obrigado"
    if (!isValidPhone(formData.whatsapp || '')) {
      setPhoneError(true);
      return;
    }
    // robô: finge sucesso sem gravar nada e sem mensagem de erro
    if (isLikelyBot(new FormData(e.currentTarget).get('qk_confirma'), Date.now() - openedAt)) {
      onSubmit(isMaintenance ? 0 : Number(formData.bill || 0));
      return;
    }
    setSubmitError(false);
    setIsSending(true);

    try {
      await sendLead(isMaintenance
        ? maintenanceLead(formData, `Serviço: ${MANUTENCAO}. Observação: ${formData.observation || 'Nenhuma'}.`)
        : quoteLead(formData));
      onSubmit(isMaintenance ? 0 : Number(formData.bill || 0));
    } catch (error) {
      console.error('Erro ao salvar lead no Supabase:', error);
      setIsSending(false);
      setSubmitError(true);
    }
  };

  const steps: { id: string; question: string; type: string; options?: string[]; onSelect?: (val: string) => void; placeholder?: string }[] = [
    {
      id: 'service',
      question: 'Qual solução você procura?',
      type: 'choice',
      options: ['Orçamento de sistema solar', MANUTENCAO],
      onSelect: (val: string) => {
        updateData('service', val);
        if (val === MANUTENCAO) {
          moved.current = true;
          setStep(5);
        } else {
          nextStep();
        }
      },
    },
    {
      id: 'location_and_bill',
      question: 'Para começar a análise, informe sua localização e o valor médio atual da sua fatura de energia.',
      type: 'location_and_bill',
    },
    {
      id: 'roof_and_consumption',
      question: 'Como é a estrutura do seu telhado atual? Existe previsão para aumento de consumo (ex.: novos aparelhos de ar-condicionado ou veículo elétrico)?',
      type: 'roof_and_consumption',
    },
    {
      id: 'implication',
      question: 'Qual é o principal impacto financeiro que você busca resolver hoje?',
      type: 'choice',
      options: [
        'Reduzir o valor da minha conta com a minha própria geração',
        'Ter mais folga na conta de luz ao longo do mês',
        'Reduzir o custo de energia da minha empresa',
        'Planejar a casa ou a empresa para carregar veículo elétrico'
      ],
      onSelect: (val: string) => {
        updateData('implication', val);
        nextStep();
      },
    },
    {
      id: 'needPayoff',
      question: 'O que é mais decisivo para você na hora de escolher uma empresa de energia solar?',
      type: 'choice',
      options: [
        'Análise elétrica antes do orçamento',
        'Formas de pagamento: PIX, financiamento solar ou cartão em até 18x',
        'Equipamentos Tier 1 e instalação com EPI e obra limpa',
        'Pós-venda e acompanhamento de geração'
      ],
      onSelect: (val: string) => {
        updateData('needPayoff', val);
        nextStep();
      },
    },
    {
      id: 'contact',
      question: 'Para onde enviamos? Informe seu nome e WhatsApp.',
      type: 'contact',
    },
  ];

  const currentStep = steps[step];

  const canGoBack = step > 0 && currentStep.type === 'choice';

  return (
    <section id="wizard-form" className="py-16 md:py-32 px-4 md:px-6 relative bg-transparent">
      <div className="max-w-3xl mx-auto">
        <StepProgress currentStep={isMaintenance && step > 0 ? 1 : step} totalSteps={isMaintenance && step > 0 ? 2 : steps.length} />

        <motion.div
          layout
          className="bg-[#0c0c0c] border border-white/[0.08] rounded-2xl md:rounded-2xl p-6 md:p-14 relative overflow-hidden min-h-[400px] flex flex-col justify-center"
        >
          {/* Subtle inner glow */}

          <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={step}
                layout
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              >
                <h3 ref={headingRef} tabIndex={-1} className="outline-none text-2xl md:text-4xl font-medium tracking-tight mb-8 md:mb-10 leading-snug">
                  {currentStep.question}
                </h3>

                {currentStep.type === 'choice' && (
                  <div className="grid gap-3 md:gap-4">
                    {currentStep.options?.map((opt) => (
                      <button
                        key={opt}
                        onClick={() => currentStep.onSelect?.(opt)}
                        className="flex items-center justify-between w-full p-4 md:p-6 rounded-xl border border-white/5 bg-white/[0.03] hover:bg-white/[0.06] hover:border-quark-lima/30 transition-colors group text-left cursor-pointer"
                      >
                        <span className="text-lg md:text-xl font-medium">{opt}</span>
                        <ChevronRight className="w-5 h-5 md:w-6 md:h-6 text-ink-500 group-hover:text-quark-lima transition-colors" />
                      </button>
                    ))}
                  </div>
                )}

                {currentStep.type === 'location_and_bill' && (
                  <form onSubmit={(e) => { e.preventDefault(); nextStep(); }} className="space-y-4 md:space-y-6">
                    <div className="grid md:grid-cols-2 gap-4">
                      <select
                        required
                        aria-label="Estado"
                        value={formData.state}
                        onChange={(e) => {
                          updateData('state', e.target.value);
                          updateData('city', ''); // reset city when state changes
                        }}
                        className="w-full bg-white/[0.02] border border-white/10 rounded-xl p-5 md:p-6 text-base md:text-lg focus:outline-none focus:border-quark-lima/50 focus:ring-1 focus:ring-quark-lima/50 transition-colors text-white font-sans appearance-none"
                      >
                        {UFS.map(uf => (
                          <option key={uf} value={uf} className="text-ink-900">{uf}</option>
                        ))}
                      </select>
                      
                      {citiesFailed ? (
                        <input
                          type="text"
                          required
                          aria-label="Cidade"
                          placeholder="Sua cidade"
                          value={formData.city || ''}
                          onChange={(e) => updateData('city', e.target.value)}
                          className="w-full bg-white/[0.02] border border-white/10 rounded-xl p-5 md:p-6 text-base md:text-lg focus:outline-none focus:border-quark-lima/50 focus:ring-1 focus:ring-quark-lima/50 transition-colors text-white font-sans appearance-none disabled:opacity-50 placeholder:text-ink-500"
                        />
                      ) : (
                        <select
                          required
                          aria-label="Cidade"
                          disabled={cities.length === 0}
                          value={formData.city || ''}
                          onChange={(e) => updateData('city', e.target.value)}
                          className="w-full bg-white/[0.02] border border-white/10 rounded-xl p-5 md:p-6 text-base md:text-lg focus:outline-none focus:border-quark-lima/50 focus:ring-1 focus:ring-quark-lima/50 transition-colors text-white font-sans appearance-none disabled:opacity-50"
                        >
                          <option value="" disabled className="text-ink-900">{cities.length ? 'Selecione a cidade' : 'Carregando cidades…'}</option>
                          {cities.map(city => (
                            <option key={city.id} value={city.nome} className="text-ink-900">{city.nome}</option>
                          ))}
                        </select>
                      )}
                    </div>

                    <div className="relative">
                      <span className="absolute left-6 top-1/2 -translate-y-1/2 text-ink-400 text-lg">R$</span>
                      <input
                        type="number"
                        required
                        min={1}
                        inputMode="decimal"
                        aria-label="Valor médio da fatura mensal em reais"
                        placeholder="Valor médio da fatura mensal"
                        value={formData.bill || ''}
                        onChange={(e) => updateData('bill', e.target.value)}
                        className="w-full bg-white/[0.02] border border-white/10 rounded-xl py-5 px-6 pl-14 md:py-6 md:px-6 md:pl-16 text-base md:text-lg focus:outline-none focus:border-quark-lima/50 focus:ring-1 focus:ring-quark-lima/50 transition-colors text-white placeholder:text-ink-500 font-sans"
                      />
                    </div>

                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        aria-label="Voltar"
                        onClick={prevStep}
                        className="flex items-center justify-center gap-2 px-5 py-4 rounded-xl border border-white/10 bg-white/[0.03] hover:bg-white/[0.06] text-ink-400 hover:text-white transition-colors cursor-pointer"
                      >
                        <ArrowLeft className="w-4 h-4" />
                      </button>
                      <button
                        type="submit"
                        className="flex items-center justify-center gap-2 flex-1 md:flex-none md:w-auto px-8 md:px-10 py-4 md:py-5 rounded-xl bg-white text-black font-semibold text-base md:text-lg hover:bg-quark-lima transition-colors cursor-pointer"
                      >
                        Continuar <ArrowRight className="w-4 h-4 md:w-5 md:h-5" />
                      </button>
                    </div>
                  </form>
                )}

                {currentStep.type === 'roof_and_consumption' && (
                  <form onSubmit={(e) => { e.preventDefault(); nextStep(); }} className="space-y-4 md:space-y-6">
                    <select
                      required
                      aria-label="Tipo de telhado"
                      value={formData.roofType || ''}
                      onChange={(e) => updateData('roofType', e.target.value)}
                      className="w-full bg-white/[0.02] border border-white/10 rounded-xl p-5 md:p-6 text-base md:text-lg focus:outline-none focus:border-quark-lima/50 focus:ring-1 focus:ring-quark-lima/50 transition-colors text-white font-sans appearance-none"
                    >
                      <option value="" disabled className="text-ink-900">Tipo de Telhado</option>
                      <option value="Colonial / Cerâmica" className="text-ink-900">Colonial/Cerâmica</option>
                      <option value="Metálico" className="text-ink-900">Metálico / Zinco</option>
                      <option value="Fibrocimento / Amianto" className="text-ink-900">Fibrocimento (Amianto)</option>
                      <option value="Laje" className="text-ink-900">Laje / Chão</option>
                      <option value="Outro" className="text-ink-900">Outro/Não tenho certeza</option>
                    </select>

                    <textarea
                      required
                      rows={3}
                      aria-label="Previsão de aumento de consumo"
                      placeholder="Pretende aumentar o consumo? (Ex.: comprar ar-condicionado, carro elétrico etc.)"
                      value={formData.consumptionIncrease || ''}
                      onChange={(e) => updateData('consumptionIncrease', e.target.value)}
                      className="w-full bg-white/[0.02] border border-white/10 rounded-xl p-5 md:p-6 text-base md:text-lg focus:outline-none focus:border-quark-lima/50 focus:ring-1 focus:ring-quark-lima/50 transition-colors resize-none text-white placeholder:text-ink-500 font-sans"
                    />

                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        aria-label="Voltar"
                        onClick={prevStep}
                        className="flex items-center justify-center gap-2 px-5 py-4 rounded-xl border border-white/10 bg-white/[0.03] hover:bg-white/[0.06] text-ink-400 hover:text-white transition-colors cursor-pointer"
                      >
                        <ArrowLeft className="w-4 h-4" />
                      </button>
                      <button
                        type="submit"
                        className="flex items-center justify-center gap-2 flex-1 md:flex-none md:w-auto px-8 md:px-10 py-4 md:py-5 rounded-xl bg-white text-black font-semibold text-base md:text-lg hover:bg-quark-lima transition-colors cursor-pointer"
                      >
                        Continuar <ArrowRight className="w-4 h-4 md:w-5 md:h-5" />
                      </button>
                    </div>
                  </form>
                )}

                {currentStep.type === 'contact' && (
                  <form onSubmit={handleFinalSubmit} className="space-y-4 md:space-y-6">
                    <div className="space-y-3 md:space-y-4">
                      <input
                        type="text"
                        required
                        aria-label="Seu nome completo"
                        autoComplete="name"
                        placeholder="Seu nome completo"
                        value={formData.name || ''}
                        onChange={(e) => updateData('name', e.target.value)}
                        className="w-full bg-white/[0.02] border border-white/10 rounded-xl p-5 md:p-6 text-base md:text-lg focus:outline-none focus:border-quark-lima/50 transition-colors text-white placeholder:text-ink-500 font-sans"
                      />
                      <input
                        type="tel"
                        required
                        aria-label="WhatsApp com DDD"
                        autoComplete="tel"
                        placeholder="WhatsApp (ex.: 82 99999-9999)"
                        value={formData.whatsapp || ''}
                        onChange={(e) => { setPhoneError(false); updateData('whatsapp', formatPhone(e.target.value)); }}
                        aria-invalid={phoneError}
                        className="w-full bg-white/[0.02] border border-white/10 rounded-xl p-5 md:p-6 text-base md:text-lg focus:outline-none focus:border-quark-lima/50 transition-colors text-white placeholder:text-ink-500 font-sans"
                      />
                      {phoneError && <p role="alert" className="text-sm text-quark-alert">{PHONE_ERROR}</p>}
                      {/* honeypot: fora da tela e fora da tabulação; pessoa nunca preenche */}
                      <input
                        type="text"
                        name="qk_confirma"
                        data-1p-ignore
                        data-lpignore="true"
                        data-bwignore
                        tabIndex={-1}
                        autoComplete="off"
                        aria-hidden="true"
                        className="absolute left-[-9999px] top-0 h-px w-px overflow-hidden opacity-0"
                      />
                      <input
                        type="text"
                        aria-label="Observação (opcional)"
                        placeholder="Observação (opcional)"
                        value={formData.observation || ''}
                        onChange={(e) => updateData('observation', e.target.value)}
                        className="w-full bg-white/[0.02] border border-white/10 rounded-xl p-5 md:p-6 text-base md:text-lg focus:outline-none focus:border-quark-lima/50 transition-colors text-white placeholder:text-ink-500 font-sans"
                      />
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={prevStep}
                        aria-label="Voltar"
                        className="flex items-center justify-center gap-2 px-5 py-4 md:py-6 rounded-xl border border-white/10 bg-white/[0.03] hover:bg-white/[0.06] text-ink-400 hover:text-white transition-colors cursor-pointer"
                      >
                        <ArrowLeft className="w-5 h-5" />
                      </button>
                      <button
                        type="submit"
                        disabled={isSending}
                        className="flex-1 flex items-center justify-center gap-2 md:gap-3 w-full px-6 md:px-8 py-4 md:py-6 rounded-xl bg-quark-lima text-black font-semibold text-lg md:text-xl transition-colors cursor-pointer"
                      >
                        {isSending ? <Loader2 className="w-5 h-5 md:w-6 md:h-6 animate-spin" /> : <CheckCircle2 className="w-5 h-5 md:w-6 md:h-6" />}
                        {isSending ? 'Enviando…' : isMaintenance ? 'Pedir avaliação' : 'Receber proposta'}
                      </button>
                    </div>
                    {submitError && (
                      <p role="alert" className="mt-4 text-center text-sm text-quark-alert">
                        Não conseguimos enviar agora. Tente de novo ou{' '}
                        <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="underline">fale com a gente no WhatsApp</a>.
                      </p>
                    )}
                  </form>
                )}
                {canGoBack && (
                  <button
                    type="button"
                    onClick={prevStep}
                    className="mt-6 inline-flex items-center gap-2 py-3 text-ink-400 hover:text-white transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" /> Voltar
                  </button>
                )}
              </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
