import { lazy, Suspense, useId, useMemo, useRef, useState } from 'react';
import { useInView } from 'motion/react';
import { Calculator, ShieldCheck } from 'lucide-react';
import { BILL, clampBill, project } from '../lib/savings';

// recharts é a maior peça da página: só baixa quando a calculadora está perto de aparecer
const SavingsChart = lazy(() => import('./SavingsChart'));

const formatCurrency = (value: number) =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 }).format(value);

const plural = (years: number) => `${years} ${years === 1 ? 'ano' : 'anos'}`;

type PainSectionProps = {
  isUnlocked?: boolean;
  initialBill?: number;
};

export default function PainSection({ isUnlocked = true, initialBill = 500 }: PainSectionProps) {
  const [monthlyBill, setMonthlyBill] = useState(() => clampBill(initialBill));
  const [years, setYears] = useState(10);
  const sectionRef = useRef<HTMLElement>(null);
  const nearView = useInView(sectionRef, { once: true, margin: '300px' });

  const result = useMemo(
    () => project(monthlyBill, __SOLAR_BILLS__[(monthlyBill - BILL.min) / BILL.step], years),
    [monthlyBill, years],
  );

  const painCards = [
    {
      icon: <ShieldCheck className="w-7 h-7 text-quark-lima" />,
      title: 'Análise elétrica antes do orçamento',
      desc: 'Lemos a sua conta de luz e analisamos a parte elétrica antes do orçamento. Depois da instalação, pós-venda e acompanhamento de geração.',
    },
    {
      icon: <ShieldCheck className="w-7 h-7 text-quark-lima" />,
      title: 'Peças Tier 1 e obra limpa',
      desc: 'Equipamentos Tier 1 e instalação por equipe com EPI, com obra limpa.',
    },
    {
      icon: <ShieldCheck className="w-7 h-7 text-quark-lima" />,
      title: 'Projeto e homologação na Equatorial',
      desc: 'Projeto e homologação na Equatorial fazem parte do escopo. A simulação mostra a conta antes e depois do solar, como estimativa.',
    },
  ];

  return (
    <section ref={sectionRef} id="pain-section" className="py-16 md:py-32 px-4 md:px-6 bg-transparent relative border-t border-white/[0.02]">
      <div className="max-w-6xl mx-auto">
        <div className="reveal text-center mb-12 md:mb-16">
          <h2 className="text-4xl md:text-[3.5rem] font-semibold tracking-[-0.04em] text-white mb-6 leading-[1.1]">
            Faça as contas de quanto você{' '}
            <span className="text-quark-alert">ainda vai pagar.</span>
          </h2>
          <p className="text-base md:text-xl text-ink-400 max-w-3xl mx-auto leading-relaxed font-sans">
            Veja quanto a sua conta de luz soma nos próximos anos e quanto disso ficaria com você com energia solar, em uma estimativa.
          </p>
        </div>

        {/* Calculator Section */}
        <div className="reveal max-w-5xl mx-auto bg-white/[0.02] border border-white/[0.05] rounded-[32px] p-5 md:p-10 mb-16 md:mb-24 shadow-[0_8px_32px_rgba(0,0,0,0.3)] backdrop-blur-xl relative overflow-hidden focus-within:border-white/[0.1] transition-colors">
          {/* Subtle top glow line */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[1px] bg-gradient-to-r from-transparent via-quark-alert/40 to-transparent" />

          <div className="grid lg:grid-cols-12 gap-8 md:gap-12 relative z-10">
            {/* Inputs - Always visible, higher z-index to stay above the blur overlay if needed */}
            <div className="lg:col-span-4 space-y-8 relative z-40 bg-quark-darker/50 p-6 md:p-8 rounded-3xl border border-white/5 shadow-2xl backdrop-blur-md">
              <div className="flex items-center gap-3 mb-2 md:mb-6">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center border border-white/10">
                  <Calculator className="w-5 h-5 text-ink-300" />
                </div>
                <h3 className="text-xl font-semibold text-white">Calculadora</h3>
              </div>

              <Slider label="Valor médio da conta" value={monthlyBill} text={formatCurrency(monthlyBill)} {...BILL} onChange={setMonthlyBill} />
              <Slider label="Projeção (anos)" value={years} text={plural(years)} min={1} max={25} step={1} onChange={setYears} />
            </div>

            {/* Results Section - Blurred if not unlocked */}
            <div className="lg:col-span-8 relative">
              <div className={`grid md:grid-cols-12 gap-8 md:gap-12 transition-all duration-700 ${!isUnlocked ? 'blur-[8px] opacity-40 grayscale pointer-events-none select-none' : ''}`}>
                
                {/* Cards */}
                <div className="md:col-span-5 space-y-4 flex flex-col justify-center">
                  {/* Card Sem Solar */}
                  <div className="bg-[#000000]/50 backdrop-blur-sm rounded-2xl p-5 border border-white/[0.03] relative flex flex-col gap-2 overflow-hidden">
                    <div className="relative z-10 flex items-center justify-between">
                      <span className="text-xs font-semibold text-quark-alert uppercase tracking-widest">Sem Solar</span>
                      <div className="w-2 h-2 rounded-full bg-quark-alert" />
                    </div>
                    <div className="relative z-10 text-2xl md:text-3xl font-extrabold text-quark-alert tracking-tighter">
                      {formatCurrency(result.grid)}
                    </div>
                    <p className="relative z-10 text-xs text-ink-400 font-sans leading-relaxed">
                      Sua conta de hoje com reajuste de 4% ao ano (premissa do cálculo).
                    </p>
                  </div>

                  {/* Card Com Solar */}
                  <div className="bg-[#000000]/50 backdrop-blur-sm rounded-2xl p-5 border border-white/[0.03] relative flex flex-col gap-2 overflow-hidden group">
                    <div className="relative z-10 flex items-center justify-between">
                      <span className="text-xs font-semibold text-quark-lima uppercase tracking-widest">Com Solar</span>
                      <div className="w-2 h-2 rounded-full bg-quark-lima" />
                    </div>
                    <div className="relative z-10 text-2xl md:text-3xl font-extrabold text-quark-lima tracking-tighter">
                      {formatCurrency(result.solar)}
                    </div>
                    <div className="relative z-10 mt-1 p-2 bg-quark-lima/5 border border-quark-lima/10 rounded-lg">
                      <p className="text-xs text-ink-300 font-sans leading-tight">
                        Equivalente a <strong className="text-quark-lima">{formatCurrency(result.solarMonthlyAvg)}/mês</strong>.
                      </p>
                      <p className="text-xs text-ink-400 font-sans leading-tight mt-1">
                        O custo de disponibilidade (taxa mínima), a iluminação pública (CIP) e o Fio B continuam na conta. Não inclui o investimento no sistema.
                      </p>
                    </div>
                  </div>

                  {/* Card Economia */}
                  <div className="bg-[#000000]/50 backdrop-blur-sm rounded-2xl p-5 border border-quark-lima/20 relative flex flex-col gap-2 overflow-hidden">
                    <div className="relative z-10 flex items-center justify-between">
                      <span className="text-xs font-semibold text-quark-lima uppercase tracking-widest">Economia estimada em {plural(years)}</span>
                    </div>
                    <div className="relative z-10 text-2xl md:text-4xl font-extrabold text-quark-lima tracking-tighter">
                      {formatCurrency(result.savings)}
                    </div>
                    <p className="relative z-10 text-xs text-ink-400 font-sans leading-relaxed">
                      Estimativa de diferença na conta de luz em {plural(years)}
                    </p>
                  </div>
                </div>

                {/* Chart */}
                <div className="md:col-span-7 h-[300px] md:h-full min-h-[300px] w-full relative flex flex-col justify-center">
                  <div className="absolute top-0 left-0 right-0 flex justify-between items-center mb-4 z-10 px-2">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-quark-alert" />
                      <span className="text-xs font-medium text-ink-300">Sem Solar</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-quark-lima" />
                      <span className="text-xs font-medium text-ink-300">Com Solar</span>
                    </div>
                  </div>

                  {nearView && (
                    <Suspense fallback={null}>
                      <SavingsChart data={result.chart} />
                    </Suspense>
                  )}
                </div>

              </div>

              {/* Locked Overlay CTA */}
              {!isUnlocked && (
                <div className="absolute inset-0 z-30 flex flex-col items-center justify-center p-4">
                  <div className="max-w-md w-full bg-[#000000]/95 backdrop-blur-xl border border-white/10 p-8 rounded-[2rem] shadow-[0_20px_60px_rgba(0,0,0,0.8)] text-center transform transition-all hover:scale-[1.02] duration-500">
                    <div className="w-16 h-16 bg-quark-lima/10 rounded-full flex items-center justify-center mx-auto mb-6 relative">
                      <div className="absolute inset-0 rounded-full border border-quark-lima/30 animate-ping opacity-20"></div>
                      <svg className="w-8 h-8 text-quark-lima" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                        <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                      </svg>
                    </div>
                    
                    <h3 className="text-2xl md:text-3xl font-semibold text-white mb-3  leading-tight">
                      Veja sua projeção completa.
                    </h3>
                    
                    <p className="text-ink-400 mb-8 text-sm md:text-base leading-relaxed">
                      Responda o formulário abaixo para <strong className="text-white">liberar a projeção</strong> com o valor da sua conta: quanto você paga hoje e quanto pagaria com solar.
                    </p>
                    
                    <button 
                      onClick={() => document.getElementById('wizard-form')?.scrollIntoView({ behavior: 'smooth' })}
                      className="w-full bg-quark-lima text-black font-semibold px-6 py-4 rounded-full hover:brightness-110 transition-all flex items-center justify-center gap-3 group"
                    >
                      Liberar minha projeção
                      <svg className="w-5 h-5 group-hover:translate-y-1 transition-transform" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="12" y1="5" x2="12" y2="19"></line>
                        <polyline points="19 12 12 19 5 12"></polyline>
                      </svg>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-4 md:gap-6">
          {painCards.map((card, i) => (
            <div
              key={i}
              className="reveal bg-white/[0.02] border border-white/[0.05] p-5 md:p-10 rounded-3xl md:rounded-[2rem] hover:bg-white/[0.05] hover:border-quark-lima/20 hover:-translate-y-2 hover:scale-[1.02] transition-all duration-300 cursor-default group"
            >
              <div className="w-12 h-12 md:w-14 md:h-14 rounded-2xl bg-quark-lima/10 flex items-center justify-center mb-6 md:mb-8 border border-quark-lima/20 group-hover:from-quark-lima/30 transition-all duration-300">
                {card.icon}
              </div>
              <h3 className="text-xl md:text-2xl font-semibold tracking-tight mb-3 md:mb-4 group-hover:text-quark-lima transition-colors">{card.title}</h3>
              <p className="text-sm md:text-base text-ink-400 leading-relaxed font-medium">{card.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

type SliderProps = { label: string; text: string; value: number; min: number; max: number; step: number; onChange: (value: number) => void };

function Slider({ label, text, value, min, max, step, onChange }: SliderProps) {
  const id = useId();
  const percent = `${((value - min) / (max - min)) * 100}%`;
  return (
    <div className="space-y-1">
      <div className="flex justify-between items-end">
        <label htmlFor={id} className="text-xs md:text-sm font-medium text-ink-400 uppercase tracking-wider">{label}</label>
        <span className="text-xl md:text-2xl font-bold text-white">{text}</span>
      </div>
      <div className="relative h-11 rounded-full has-[:focus-visible]:outline-2 outline-quark-lima">
        <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-1.5 rounded-full bg-white/10" />
        <div className="absolute top-1/2 -translate-y-1/2 h-1.5 rounded-full bg-quark-lima" style={{ width: percent }} />
        <div className="absolute top-1/2 -translate-1/2 w-8 h-8 md:w-6 md:h-6 rounded-full bg-quark-lima" style={{ left: percent }} />
        <input
          id={id}
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          aria-valuetext={text}
          onChange={(e) => onChange(Number(e.target.value))}
          className="absolute inset-0 opacity-0"
          style={{ height: '100%' }}
        />
      </div>
    </div>
  );
}
