import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, ArrowRight, CheckCircle2, ChevronRight, Loader2 } from 'lucide-react';
import StepProgress from './StepProgress';
import { insertLead } from '../lib/leads';
import { WHATSAPP_URL } from '../lib/constants';
import { formatPhone } from '../lib/utils';
import { isLikelyBot } from '../lib/antibot';

type WizardFormProps = {
  /** valor da conta em R$; 0 quando o pedido é de manutenção */
  onSubmit: (bill: number) => void;
};

const UFS = 'AC AL AM AP BA CE DF ES GO MA MG MS MT PA PB PE PI PR RJ RN RO RR RS SC SE SP TO'.split(' ');

export default function WizardForm({ onSubmit }: WizardFormProps) {
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState<Record<string, string>>({ state: 'AL' });
  const [isSending, setIsSending] = useState(false);
  const [submitError, setSubmitError] = useState(false);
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

  const isMaintenance = formData.service === 'Manutenção ou Limpeza';

  const updateData = (key: string, value: string) => {
    setFormData(prev => ({ ...prev, [key]: value }));
  };

  // só avança a partir da etapa renderizada: ignora toque duplo e cliques na etapa que está saindo (animação)
  const nextStep = () => setStep(s => (s === step ? s + 1 : s));
  const prevStep = () => setStep(s => (s !== step ? s : isMaintenance ? 0 : s - 1));

  const handleFinalSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSending) return;
    // robô: finge sucesso sem gravar nada e sem mensagem de erro
    if (isLikelyBot(new FormData(e.currentTarget).get('website'), Date.now() - openedAt)) {
      onSubmit(isMaintenance ? 0 : Number(formData.bill || 0));
      return;
    }
    setSubmitError(false);
    setIsSending(true);

    try {
      const newLeadId = crypto.randomUUID();
      const leadData = {
        id: newLeadId,
        name: formData.name || 'Não informado',
        phone: formData.whatsapp || 'Não informado',
        city: formData.city ? `${formData.city} - ${formData.state}` : 'Não informado',
        value: isMaintenance ? 0 : Number(formData.bill || 0),
        monthlyConsumption: 0,
        status: 'Lead',
        assignee: 'Sistema',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        history: [{
          id: Date.now().toString(),
          action: 'Criação',
          details: `Lead cadastrado via Landing Page (Orçamento).
Serviço: ${formData.service || 'Não informado'}
Cidade: ${formData.city ? `${formData.city} - ${formData.state}` : 'Não informado'}
Fatura Média: R$ ${formData.bill || '0'}
Telhado: ${formData.roofType || 'Não informado'}
Aumento de Consumo: ${formData.consumptionIncrease || 'Não informado'}
Impacto Financeiro (Dor): ${formData.implication || 'Não informado'}
Critérios Decisivos (Expectativa): ${formData.needPayoff || 'Não informado'}
Observação: ${formData.observation || 'Nenhuma'}`,
          timestamp: new Date().toISOString(),
          author: 'Landing Page'
        }]
      };

      await insertLead(newLeadId, leadData);
      onSubmit(isMaintenance ? 0 : leadData.value);
    } catch (error) {
      console.error('Erro ao salvar lead no Supabase:', error);
      setIsSending(false);
      setSubmitError(true);
    }
  };

  const steps: { id: string; question: string; type: string; options?: string[]; onSelect?: (val: string) => void; placeholder?: string }[] = [
    {
      id: 'service',
      question: 'Qual solução energética você busca implementar?',
      type: 'choice',
      options: ['Orçamento de Usina Solar', 'Manutenção ou Limpeza'],
      onSelect: (val: string) => {
        updateData('service', val);
        if (val === 'Manutenção ou Limpeza') {
          setStep(5);
        } else {
          nextStep();
        }
      },
    },
    {
      id: 'location_and_bill',
      question: 'Para iniciarmos seu estudo de viabilidade, informe sua localização e o valor médio atual da sua fatura de energia.',
      type: 'location_and_bill',
    },
    {
      id: 'roof_and_consumption',
      question: 'Como é a estrutura do seu telhado atual? Existe previsão para aumento de consumo (ex: novos aparelhos de ar-condicionado ou veículo elétrico)?',
      type: 'roof_and_consumption',
    },
    {
      id: 'implication',
      question: 'Qual é o principal impacto financeiro que você busca resolver hoje?',
      type: 'choice',
      options: [
        'Trocar o dinheiro jogado na Equatorial pela parcela da minha própria usina',
        'Ligar o ar-condicionado sem medo do valor da conta no final do mês',
        'Reduzir os custos fixos da minha empresa para aumentar o lucro líquido',
        'Preparar minha residência/empresa para carregar veículo elétrico'
      ],
      onSelect: (val: string) => {
        updateData('implication', val);
        nextStep();
      },
    },
    {
      id: 'needPayoff',
      question: 'O que é mais decisivo para você fechar com uma empresa de engenharia?',
      type: 'choice',
      options: [
        'Segurança e garantia real de que a empresa não vai sumir em 2 anos',
        'Condições facilitadas de pagamento (até 18x no cartão ou financiamento)',
        'Equipamentos de altíssima qualidade (Tier 1) e instalação sem risco de vazamento',
        'Pós-venda ativo com manutenção e monitoramento contínuo'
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
        <StepProgress currentStep={step} totalSteps={steps.length} />

        <motion.div
          layout
          className="bg-white/[0.02] border border-white/[0.05] rounded-3xl md:rounded-[2.5rem] p-6 md:p-14 backdrop-blur-xl shadow-2xl relative overflow-hidden min-h-[400px] flex flex-col justify-center"
        >
          {/* Subtle inner glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

          <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={step}
                layout
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              >
                <h3 className="text-2xl md:text-4xl font-semibold tracking-tight mb-8 md:mb-10 leading-snug">
                  {currentStep.question}
                </h3>

                {currentStep.type === 'choice' && (
                  <div className="grid gap-3 md:gap-4">
                    {currentStep.options?.map((opt) => (
                      <button
                        key={opt}
                        onClick={() => currentStep.onSelect?.(opt)}
                        className="flex items-center justify-between w-full p-4 md:p-6 rounded-2xl border border-white/5 bg-white/[0.03] hover:bg-white/[0.06] hover:border-quark-lima/30 transition-all group text-left cursor-pointer"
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
                        className="w-full bg-white/[0.02] border border-white/10 rounded-2xl p-5 md:p-6 text-base md:text-lg focus:outline-none focus:border-quark-lima/50 focus:ring-1 focus:ring-quark-lima/50 transition-all text-white font-sans appearance-none"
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
                          className="w-full bg-white/[0.02] border border-white/10 rounded-2xl p-5 md:p-6 text-base md:text-lg focus:outline-none focus:border-quark-lima/50 focus:ring-1 focus:ring-quark-lima/50 transition-all text-white font-sans appearance-none disabled:opacity-50 placeholder:text-ink-500"
                        />
                      ) : (
                        <select
                          required
                          aria-label="Cidade"
                          disabled={cities.length === 0}
                          value={formData.city || ''}
                          onChange={(e) => updateData('city', e.target.value)}
                          className="w-full bg-white/[0.02] border border-white/10 rounded-2xl p-5 md:p-6 text-base md:text-lg focus:outline-none focus:border-quark-lima/50 focus:ring-1 focus:ring-quark-lima/50 transition-all text-white font-sans appearance-none disabled:opacity-50"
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
                        className="w-full bg-white/[0.02] border border-white/10 rounded-2xl py-5 px-6 pl-14 md:py-6 md:px-6 md:pl-16 text-base md:text-lg focus:outline-none focus:border-quark-lima/50 focus:ring-1 focus:ring-quark-lima/50 transition-all text-white placeholder:text-ink-500 font-sans"
                      />
                    </div>

                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        aria-label="Voltar"
                        onClick={prevStep}
                        className="flex items-center justify-center gap-2 px-5 py-4 rounded-full border border-white/10 bg-white/[0.03] hover:bg-white/[0.06] text-ink-400 hover:text-white transition-all cursor-pointer"
                      >
                        <ArrowLeft className="w-4 h-4" />
                      </button>
                      <button
                        type="submit"
                        className="flex items-center justify-center gap-2 flex-1 md:flex-none md:w-auto px-8 md:px-10 py-4 md:py-5 rounded-full bg-white text-black font-semibold text-base md:text-lg hover:bg-quark-lima transition-colors cursor-pointer"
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
                      className="w-full bg-white/[0.02] border border-white/10 rounded-2xl p-5 md:p-6 text-base md:text-lg focus:outline-none focus:border-quark-lima/50 focus:ring-1 focus:ring-quark-lima/50 transition-all text-white font-sans appearance-none"
                    >
                      <option value="" disabled className="text-ink-900">Tipo de Telhado</option>
                      <option value="Colonial / Cerâmica" className="text-ink-900">Colonial / Cerâmica</option>
                      <option value="Metálico" className="text-ink-900">Metálico / Zinco</option>
                      <option value="Fibrocimento / Amianto" className="text-ink-900">Fibrocimento (Amianto)</option>
                      <option value="Laje" className="text-ink-900">Laje / Chão</option>
                      <option value="Outro" className="text-ink-900">Outro / Não tenho certeza</option>
                    </select>

                    <textarea
                      required
                      rows={3}
                      aria-label="Previsão de aumento de consumo"
                      placeholder="Pretende aumentar o consumo? (Ex: Comprar ar-condicionado, carro elétrico, etc)"
                      value={formData.consumptionIncrease || ''}
                      onChange={(e) => updateData('consumptionIncrease', e.target.value)}
                      className="w-full bg-white/[0.02] border border-white/10 rounded-2xl p-5 md:p-6 text-base md:text-lg focus:outline-none focus:border-quark-lima/50 focus:ring-1 focus:ring-quark-lima/50 transition-all resize-none text-white placeholder:text-ink-500 font-sans"
                    />

                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        aria-label="Voltar"
                        onClick={prevStep}
                        className="flex items-center justify-center gap-2 px-5 py-4 rounded-full border border-white/10 bg-white/[0.03] hover:bg-white/[0.06] text-ink-400 hover:text-white transition-all cursor-pointer"
                      >
                        <ArrowLeft className="w-4 h-4" />
                      </button>
                      <button
                        type="submit"
                        className="flex items-center justify-center gap-2 flex-1 md:flex-none md:w-auto px-8 md:px-10 py-4 md:py-5 rounded-full bg-white text-black font-semibold text-base md:text-lg hover:bg-quark-lima transition-colors cursor-pointer"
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
                        className="w-full bg-white/[0.02] border border-white/10 rounded-2xl p-5 md:p-6 text-base md:text-lg focus:outline-none focus:border-quark-lima/50 transition-all text-white placeholder:text-ink-500 font-sans"
                      />
                      <input
                        type="tel"
                        required
                        aria-label="WhatsApp com DDD"
                        autoComplete="tel"
                        placeholder="WhatsApp (ex: 82 99999-9999)"
                        value={formData.whatsapp || ''}
                        onChange={(e) => updateData('whatsapp', formatPhone(e.target.value))}
                        className="w-full bg-white/[0.02] border border-white/10 rounded-2xl p-5 md:p-6 text-base md:text-lg focus:outline-none focus:border-quark-lima/50 transition-all text-white placeholder:text-ink-500 font-sans"
                      />
                      {/* honeypot: fora da tela e fora da tabulação; pessoa nunca preenche */}
                      <input
                        type="text"
                        name="website"
                        tabIndex={-1}
                        autoComplete="off"
                        aria-hidden="true"
                        className="absolute left-[-9999px] top-0 h-px w-px overflow-hidden opacity-0"
                      />
                      <input
                        type="text"
                        aria-label="Observação (opcional)"
                        placeholder="Alguma observação sobre seu telhado ou negócio? (Opcional)"
                        value={formData.observation || ''}
                        onChange={(e) => updateData('observation', e.target.value)}
                        className="w-full bg-white/[0.02] border border-white/10 rounded-2xl p-5 md:p-6 text-base md:text-lg focus:outline-none focus:border-quark-lima/50 transition-all text-white placeholder:text-ink-500 font-sans"
                      />
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={prevStep}
                        aria-label="Voltar"
                        className="flex items-center justify-center gap-2 px-5 py-4 md:py-6 rounded-full border border-white/10 bg-white/[0.03] hover:bg-white/[0.06] text-ink-400 hover:text-white transition-all cursor-pointer"
                      >
                        <ArrowLeft className="w-5 h-5" />
                      </button>
                      <button
                        type="submit"
                        disabled={isSending}
                        className="flex-1 flex items-center justify-center gap-2 md:gap-3 w-full px-6 md:px-8 py-4 md:py-6 rounded-full bg-quark-lima text-black font-semibold text-lg md:text-xl transition-all cursor-pointer"
                      >
                        {isSending ? <Loader2 className="w-5 h-5 md:w-6 md:h-6 animate-spin" /> : <CheckCircle2 className="w-5 h-5 md:w-6 md:h-6" />}
                        {isSending ? 'Enviando…' : 'Receber proposta'}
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
