import React, { useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, ArrowRight, CheckCircle2, ChevronRight, Loader2 } from 'lucide-react';
import StepProgress from './StepProgress';
import { maintenanceLead, sendLead } from '../lib/leads';
import { WHATSAPP_URL } from '../lib/constants';
import { formatPhone, isValidPhone, PHONE_ERROR } from '../lib/utils';
import { isLikelyBot } from '../lib/antibot';

type MaintenanceFormProps = {
  onSubmit: () => void;
};

export default function MaintenanceForm({ onSubmit }: MaintenanceFormProps) {
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [isSending, setIsSending] = useState(false);
  const [submitError, setSubmitError] = useState(false);
  const [phoneError, setPhoneError] = useState(false);
  const [openedAt] = useState(() => Date.now());

  // foco no passo novo, só depois que a pessoa navegou (nunca ao abrir a página)
  const moved = useRef(false);
  const headingRef = useCallback((el: HTMLHeadingElement | null) => { if (el && moved.current) el.focus({ preventScroll: true }); }, []);

  const updateData = (key: string, value: string) => {
    setFormData(prev => ({ ...prev, [key]: value }));
  };

  // só avança a partir da etapa renderizada: ignora toque duplo e cliques na etapa que está saindo (animação)
  const nextStep = () => { moved.current = true; setStep(s => (s === step ? s + 1 : s)); };
  const prevStep = () => { moved.current = true; setStep(s => (s === step ? s - 1 : s)); };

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
      onSubmit();
      return;
    }
    setSubmitError(false);
    setIsSending(true);

    try {
      await sendLead(maintenanceLead(formData, `Tipo: ${formData.urgency || 'Não informado'}. Última manutenção: ${formData.last_maintenance || 'Não informado'}. Sintomas: ${formData.symptoms || 'Não informado'}. Inversor/Painéis: ${formData.structure || 'Não informado'}.`));
      onSubmit();
    } catch (error) {
      console.error('Erro ao salvar lead de manutenção:', error);
      setIsSending(false);
      setSubmitError(true);
    }
  };

  const steps = [
    {
      id: 'last_maintenance',
      question: 'Há quanto tempo foi realizada a última limpeza ou revisão técnica no seu sistema?',
      type: 'choice',
      options: ['Menos de 6 meses', 'Entre 6 meses e 1 ano', 'Mais de 1 ano', 'Nunca foi feita'],
      onSelect: (val: string) => {
        updateData('last_maintenance', val);
        nextStep();
      },
    },
    {
      id: 'symptoms',
      question: 'Você notou uma queda brusca na geração ou o sistema apresenta algum alerta no inversor?',
      type: 'choice',
      options: ['Sim, queda na geração', 'Sim, luz vermelha/alerta no inversor', 'Não, apenas manutenção preventiva', 'Não sei avaliar'],
      onSelect: (val: string) => {
        updateData('symptoms', val);
        nextStep();
      },
    },
    {
      id: 'structure',
      question: 'Qual é a marca do inversor e quantos painéis o sistema tem?',
      type: 'textarea',
      placeholder: 'Ex.: 12 painéis.',
    },
    {
      id: 'urgency',
      question: 'O sistema é residencial, comercial ou de solo?',
      type: 'choice',
      options: ['Residência', 'Comércio / Indústria', 'Usina de solo'],
      onSelect: (val: string) => {
        updateData('urgency', val);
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

  return (
    <section id="maintenance-form" className="py-24 md:py-32 px-4 md:px-6 relative bg-transparent">
      <div className="max-w-3xl mx-auto">
        <StepProgress currentStep={step} totalSteps={steps.length} stepLabel="Etapa" />

        <div className="bg-[#0c0c0c] border border-white/[0.08] rounded-2xl md:rounded-2xl p-6 md:p-12 relative overflow-hidden min-h-[400px] flex flex-col justify-center">
          <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={step}
                initial={{ opacity: 0, y: 10, filter: 'blur(4px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -10, filter: 'blur(4px)' }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              >
                <h3 ref={headingRef} tabIndex={-1} className="outline-none text-xl md:text-3xl font-medium tracking-tight mb-8 md:mb-10 text-white leading-snug">
                  {currentStep.question}
                </h3>

                {currentStep.type === 'choice' && (
                  <div className="grid gap-3">
                    {currentStep.options?.map((opt) => (
                      <button
                        key={opt}
                        onClick={() => currentStep.onSelect?.(opt)}
                        className="flex items-center justify-between w-full p-4 md:p-5 rounded-xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.05] hover:border-quark-lima/30 transition-colors group text-left cursor-pointer"
                      >
                        <span className="text-base md:text-lg font-medium text-ink-300 group-hover:text-white transition-colors">{opt}</span>
                        <ChevronRight className="w-4 h-4 md:w-5 md:h-5 text-ink-600 group-hover:text-quark-lima transition-colors" />
                      </button>
                    ))}
                  </div>
                )}

                {currentStep.type === 'textarea' && (
                  <form onSubmit={(e) => { e.preventDefault(); nextStep(); }} className="space-y-4 md:space-y-6">
                    <textarea
                      required
                      rows={4}
                      aria-label="Marca do inversor e número de painéis"
                      placeholder={currentStep.placeholder}
                      value={formData[currentStep.id] || ''}
                      onChange={(e) => updateData(currentStep.id, e.target.value)}
                      className="w-full bg-white/[0.02] border border-white/10 rounded-xl p-4 md:p-6 text-base md:text-lg focus:outline-none focus:border-quark-lima/50 focus:ring-1 focus:ring-quark-lima/50 transition-colors resize-none text-white placeholder:text-ink-500 font-sans"
                    />
                    <button
                      type="submit"
                      className="flex items-center justify-center gap-2 w-full md:w-auto px-8 md:px-10 py-4 md:py-5 rounded-xl bg-white text-black font-semibold text-base md:text-lg hover:bg-white/90 transition-colors cursor-pointer"
                    >
                      Próxima Etapa <ArrowRight className="w-4 h-4" />
                    </button>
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
                        className="w-full bg-white/[0.02] border border-white/10 rounded-xl p-4 md:p-6 text-base md:text-lg focus:outline-none focus:border-quark-lima/50 transition-colors text-white placeholder:text-ink-500 font-sans"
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
                        className="w-full bg-white/[0.02] border border-white/10 rounded-xl p-4 md:p-6 text-base md:text-lg focus:outline-none focus:border-quark-lima/50 transition-colors text-white placeholder:text-ink-500 font-sans"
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
                    </div>
                    <button
                      type="submit"
                      disabled={isSending}
                      className="flex items-center justify-center gap-2 md:gap-3 w-full px-8 md:px-10 py-4 md:py-5 rounded-xl bg-quark-lima text-black font-semibold text-base md:text-lg transition-colors cursor-pointer"
                    >
                      {isSending ? <Loader2 className="w-5 h-5 animate-spin" /> : <CheckCircle2 className="w-5 h-5" />}
                      {isSending ? 'Enviando…' : 'Pedir avaliação'}
                    </button>
                    {submitError && (
                      <p role="alert" className="mt-4 text-center text-sm text-quark-alert">
                        Não conseguimos enviar agora. Tente de novo ou{' '}
                        <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="underline">fale com a gente no WhatsApp</a>.
                      </p>
                    )}
                  </form>
                )}
                {step > 0 && (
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
        </div>
      </div>
    </section>
  );
}
