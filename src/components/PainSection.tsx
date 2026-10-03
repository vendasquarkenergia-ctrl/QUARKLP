import { useState, useMemo, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TrendingDown, AlertTriangle, Wallet, Calculator, ShieldCheck } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

gsap.registerPlugin(ScrollTrigger);

const formatCurrencyShort = (value: number) => {
  if (value >= 1_000_000) return `R$ ${(value / 1_000_000).toFixed(1)}M`;
  if (value >= 1_000) return `R$ ${(value / 1_000).toFixed(0)}k`;
  return `R$ ${value}`;
};

export default function PainSection({ isUnlocked = true }: { isUnlocked?: boolean }) {
  const [monthlyBill, setMonthlyBill] = useState(500);
  const [years, setYears] = useState(10);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate title
      gsap.from('.gsap-title', {
        scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' },
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out'
      });

      // Animate calculator
      gsap.from('.gsap-calculator', {
        scrollTrigger: { trigger: sectionRef.current, start: 'top 60%' },
        y: 30,
        opacity: 0,
        duration: 0.8,
        delay: 0.2,
        ease: 'power3.out'
      });

      // Animate cards with stagger
      gsap.from('.gsap-card', {
        scrollTrigger: { trigger: '.gsap-card-container', start: 'top 85%' },
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out'
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (isUnlocked && sectionRef.current) {
      setTimeout(() => {
        sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    }
  }, [isUnlocked]);

  const { chartData, cumulativeGrid, cumulativeSolar, totalSavings, monthlyAverageWithSolar } = useMemo(() => {
    const data = [];
    let cumulativeGridTotal = 0;
    let cumulativeSolarTotal = 0;

    const INFLATION = 0.04;
    
    // Cálculos reais (Lei 14.300)
    const TARIFF = 0.95; // Tarifa média R$/kWh
    const estimatedKwh = monthlyBill / TARIFF;
    
    // Taxa Fio B atualizada (~30% a 45% do Fio B sobre a energia injetada)
    // R$ 0.10 a 0.12 por kWh injetado é uma estimativa realista
    const fioBCost = estimatedKwh * 0.11;
    const cipCost = 45; // Iluminação Pública média
    const minimumConnection = 100 * TARIFF; // Custo de Disponibilidade (Trifásico = 100kWh)

    // O cliente paga Fio B + CIP. Se for menor que a taxa mínima da rede, ele paga a mínima.
    let solarMonthlyBase = fioBCost + cipCost;
    if (solarMonthlyBase < minimumConnection) {
      solarMonthlyBase = minimumConnection;
    }

    for (let i = 0; i <= years; i++) {
      const currentMonthlyGrid = monthlyBill * Math.pow(1 + INFLATION, i);
      const currentMonthlySolar = solarMonthlyBase * Math.pow(1 + INFLATION, i);

      data.push({
        year: `Ano ${i}`,
        grid: Math.round(currentMonthlyGrid),
        solar: Math.round(currentMonthlySolar)
      });

      if (i > 0) {
        cumulativeGridTotal += (monthlyBill * Math.pow(1 + INFLATION, i - 1)) * 12;
        cumulativeSolarTotal += (solarMonthlyBase * Math.pow(1 + INFLATION, i - 1)) * 12;
      }
    }
    
    // Average monthly cost paid to the utility with solar installed
    const totalMonths = years * 12;
    const monthlyAverageWithSolar = totalMonths > 0 ? cumulativeSolarTotal / totalMonths : solarMonthlyBase;

    return {
      chartData: data,
      cumulativeGrid: Math.round(cumulativeGridTotal),
      cumulativeSolar: Math.round(cumulativeSolarTotal),
      totalSavings: Math.round(cumulativeGridTotal - cumulativeSolarTotal),
      monthlyAverageWithSolar: Math.round(monthlyAverageWithSolar)
    };
  }, [monthlyBill, years]);

  const formatCurrency = (value: number) =>
    new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 }).format(value);

  const painCards = [
    {
      icon: <ShieldCheck className="w-7 h-7 text-quark-green" />,
      title: 'Garantia Anti-Fantasma',
      desc: 'No mercado solar, o amadorismo custa caro. Temos histórico sólido, engenharia própria e Portal do Cliente 24/7 para você nunca ficar desamparado.',
    },
    {
      icon: <ShieldCheck className="w-7 h-7 text-quark-green" />,
      title: 'Zero Risco Estrutural',
      desc: 'Adeus vazamentos e dor de cabeça. Nossa engenharia assume responsabilidade técnica formal (ART) e aplicamos protocolos rígidos de fixação e impermeabilização.',
    },
    {
      icon: <ShieldCheck className="w-7 h-7 text-quark-green" />,
      title: 'Blindagem Regulatória',
      desc: 'Com a Lei 14.300, fazer conta errada dá prejuízo. Entregamos a engenharia financeira exata e blindamos você de cobranças indevidas da concessionária.',
    },
  ];

  return (
    <section ref={sectionRef} id="pain-section" className="py-16 md:py-32 px-4 md:px-6 bg-transparent relative border-t border-white/[0.02]">
      <div className="max-w-6xl mx-auto">
        <div className="gsap-title text-center mb-12 md:mb-16">
          <h2 className="text-4xl md:text-[3.5rem] font-bold tracking-tight text-white mb-6 leading-[1.1]">
            Faça as contas de quanto você já{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-500">perdeu.</span>
          </h2>
          <p className="text-base md:text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed font-sans">
            A conta de luz é um aluguel eterno que você paga para a concessionária. Descubra exatamente quanto dinheiro você já deixou na mesa.
          </p>
        </div>

        {/* Calculator Section */}
        <div className="gsap-calculator max-w-5xl mx-auto bg-white/[0.02] border border-white/[0.05] rounded-[32px] p-5 md:p-10 mb-16 md:mb-24 shadow-[0_8px_32px_rgba(0,0,0,0.3)] backdrop-blur-xl relative overflow-hidden focus-within:border-white/[0.1] transition-colors">
          {/* Subtle top glow line */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[1px] bg-gradient-to-r from-transparent via-red-500/50 to-transparent" />

          <div className="grid lg:grid-cols-12 gap-8 md:gap-12 relative z-10">
            {/* Inputs - Always visible, higher z-index to stay above the blur overlay if needed */}
            <div className="lg:col-span-4 space-y-8 relative z-40 bg-quark-darker/50 p-6 md:p-8 rounded-3xl border border-white/5 shadow-2xl backdrop-blur-md">
              <div className="flex items-center gap-3 mb-2 md:mb-6">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center border border-white/10">
                  <Calculator className="w-5 h-5 text-slate-300" />
                </div>
                <h3 className="text-xl font-bold text-white">Calculadora</h3>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between items-end">
                  <label className="text-xs md:text-sm font-medium text-slate-400 uppercase tracking-wider">Valor médio da conta</label>
                  <span className="text-xl md:text-2xl font-bold text-white">{formatCurrency(monthlyBill)}</span>
                </div>
                <div className="relative h-7 flex items-center">
                  <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-1.5 rounded-full bg-white/10" />
                  <div
                    className="absolute top-1/2 -translate-y-1/2 h-1.5 rounded-full bg-gradient-to-r from-quark-yellow to-yellow-400"
                    style={{ width: `${((monthlyBill - 100) / (5000 - 100)) * 100}%` }}
                  />
                  <div
                    className="absolute top-1/2 -translate-y-1/2 w-8 h-8 md:w-6 md:h-6 rounded-full -translate-x-1/2 shadow-[0_0_0_3px_rgba(250,204,21,0.25),0_0_18px_rgba(250,204,21,0.55)]"
                    style={{
                      left: `${((monthlyBill - 100) / (5000 - 100)) * 100}%`,
                      background: 'radial-gradient(circle at 35% 35%, #fff 0%, #FACC15 55%, #e6a800 100%)'
                    }}
                  />
                  <input
                    type="range" min="100" max="5000" step="50" value={monthlyBill}
                    onChange={(e) => setMonthlyBill(Number(e.target.value))}
                    className="absolute inset-0 w-full opacity-0 cursor-pointer"
                  />
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between items-end">
                  <label className="text-xs md:text-sm font-medium text-slate-400 uppercase tracking-wider">Projeção (Anos)</label>
                  <span className="text-xl md:text-2xl font-bold text-white">{years} {years === 1 ? 'ano' : 'anos'}</span>
                </div>
                <div className="relative h-7 flex items-center">
                  <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-1.5 rounded-full bg-white/10" />
                  <div
                    className="absolute top-1/2 -translate-y-1/2 h-1.5 rounded-full bg-gradient-to-r from-quark-yellow to-yellow-400"
                    style={{ width: `${((years - 1) / (25 - 1)) * 100}%` }}
                  />
                  <div
                    className="absolute top-1/2 -translate-y-1/2 w-8 h-8 md:w-6 md:h-6 rounded-full -translate-x-1/2 shadow-[0_0_0_3px_rgba(250,204,21,0.25),0_0_18px_rgba(250,204,21,0.55)]"
                    style={{
                      left: `${((years - 1) / (25 - 1)) * 100}%`,
                      background: 'radial-gradient(circle at 35% 35%, #fff 0%, #FACC15 55%, #e6a800 100%)'
                    }}
                  />
                  <input
                    type="range" min="1" max="25" step="1" value={years}
                    onChange={(e) => setYears(Number(e.target.value))}
                    className="absolute inset-0 w-full opacity-0 cursor-pointer"
                  />
                </div>
              </div>
            </div>

            {/* Results Section - Blurred if not unlocked */}
            <div className="lg:col-span-8 relative">
              <div className={`grid md:grid-cols-12 gap-8 md:gap-12 transition-all duration-700 ${!isUnlocked ? 'blur-[8px] opacity-40 grayscale pointer-events-none select-none' : ''}`}>
                
                {/* Cards */}
                <div className="md:col-span-5 space-y-4 flex flex-col justify-center">
                  {/* Card Sem Solar */}
                  <div className="bg-[#050505]/50 backdrop-blur-sm rounded-2xl p-5 border border-white/[0.03] relative flex flex-col gap-2 overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-red-500/5 to-transparent pointer-events-none" />
                    <div className="relative z-10 flex items-center justify-between">
                      <span className="text-xs font-semibold text-red-400 uppercase tracking-widest">Sem Solar</span>
                      <div className="w-2 h-2 rounded-full bg-red-500" />
                    </div>
                    <div className="relative z-10 text-2xl md:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-br from-red-400 to-orange-600 tracking-tighter">
                      {formatCurrency(cumulativeGrid)}
                    </div>
                    <p className="relative z-10 text-[10px] text-slate-500 font-sans leading-relaxed">
                      Tarifa + inflação energética de 4% a.a.
                    </p>
                  </div>

                  {/* Card Com Solar */}
                  <div className="bg-[#050505]/50 backdrop-blur-sm rounded-2xl p-5 border border-white/[0.03] relative flex flex-col gap-2 overflow-hidden group">
                    <div className="absolute inset-0 bg-gradient-to-br from-quark-green/5 to-transparent pointer-events-none" />
                    <div className="relative z-10 flex items-center justify-between">
                      <span className="text-xs font-semibold text-quark-green uppercase tracking-widest">Com Solar</span>
                      <div className="w-2 h-2 rounded-full bg-quark-green" />
                    </div>
                    <div className="relative z-10 text-2xl md:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-br from-quark-green to-emerald-300 tracking-tighter">
                      {formatCurrency(cumulativeSolar)}
                    </div>
                    <div className="relative z-10 mt-1 p-2 bg-quark-green/5 border border-quark-green/10 rounded-lg">
                      <p className="text-[11px] text-slate-300 font-sans leading-tight">
                        Equivalente a <strong className="text-quark-green">{formatCurrency(monthlyAverageWithSolar)}/mês</strong>.
                      </p>
                      <p className="text-[9px] text-slate-500 font-sans leading-tight mt-1">
                        *Incluso CIP + Fio B + Encargos Tarifários.
                      </p>
                    </div>
                  </div>

                  {/* Card Economia */}
                  <div className="bg-[#050505]/50 backdrop-blur-sm rounded-2xl p-5 border border-quark-yellow/20 shadow-[0_0_30px_rgba(250,204,21,0.05)] relative flex flex-col gap-2 overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-quark-yellow/10 to-transparent pointer-events-none" />
                    <div className="relative z-10 flex items-center justify-between">
                      <span className="text-xs font-semibold text-quark-yellow uppercase tracking-widest">Economia Total</span>
                      <span className="text-xs font-bold text-quark-yellow">🔥</span>
                    </div>
                    <div className="relative z-10 text-2xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-br from-quark-yellow to-orange-300 tracking-tighter">
                      {formatCurrency(totalSavings)}
                    </div>
                    <p className="relative z-10 text-[10px] text-slate-500 font-sans leading-relaxed">
                      Diferença em {years} {years === 1 ? 'ano' : 'anos'} com energia solar
                    </p>
                  </div>
                </div>

                {/* Chart */}
                <div className="md:col-span-7 h-[300px] md:h-full min-h-[300px] w-full relative flex flex-col justify-center">
                  <div className="absolute top-0 left-0 right-0 flex justify-between items-center mb-4 z-10 px-2">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-red-500" />
                      <span className="text-xs font-medium text-slate-300">Sem Solar</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-quark-green" />
                      <span className="text-xs font-medium text-slate-300">Com Solar</span>
                    </div>
                  </div>

                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={chartData} margin={{ top: 40, right: 10, left: 10, bottom: 0 }}>
                      <defs>
                        <linearGradient id="colorGrid" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3} />
                          <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                        </linearGradient>
                        <linearGradient id="colorSolar" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#00D26A" stopOpacity={0.3} />
                          <stop offset="95%" stopColor="#00D26A" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <XAxis dataKey="year" stroke="#475569" fontSize={11} tickLine={false} axisLine={false} dy={10} />
                      <YAxis
                        stroke="#475569"
                        fontSize={11}
                        tickLine={false}
                        axisLine={false}
                        tickFormatter={formatCurrencyShort}
                        width={60}
                      />
                      <Tooltip
                        contentStyle={{ backgroundColor: '#0A0F1E', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '12px', color: '#fff' }}
                        itemStyle={{ color: '#fff' }}
                        formatter={(value: number) => formatCurrency(value)}
                        labelStyle={{ color: '#94a3b8', marginBottom: '4px' }}
                      />
                      <Area type="monotone" dataKey="grid" name="Sem Solar" stroke="#ef4444" strokeWidth={3} fillOpacity={1} fill="url(#colorGrid)" />
                      <Area type="monotone" dataKey="solar" name="Com Solar" stroke="#00D26A" strokeWidth={3} fillOpacity={1} fill="url(#colorSolar)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>

              </div>

              {/* Locked Overlay CTA */}
              {!isUnlocked && (
                <div className="absolute inset-0 z-30 flex flex-col items-center justify-center p-4">
                  <div className="max-w-md w-full bg-[#020610]/95 backdrop-blur-xl border border-white/10 p-8 rounded-[2rem] shadow-[0_20px_60px_rgba(0,0,0,0.8)] text-center transform transition-all hover:scale-[1.02] duration-500">
                    <div className="w-16 h-16 bg-quark-yellow/10 rounded-full flex items-center justify-center mx-auto mb-6 relative">
                      <div className="absolute inset-0 rounded-full border border-quark-yellow/30 animate-ping opacity-20"></div>
                      <svg className="w-8 h-8 text-quark-yellow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                        <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                      </svg>
                    </div>
                    
                    <h3 className="text-2xl md:text-3xl font-extrabold text-white mb-3 text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400 leading-tight">
                      Sua economia <br/>está oculta.
                    </h3>
                    
                    <p className="text-slate-400 mb-8 text-sm md:text-base leading-relaxed">
                      Muitas empresas não querem que você veja esses números. Preencha o formulário abaixo para <strong className="text-white">desbloquear a simulação</strong> e descobrir o tamanho do prejuízo na sua conta.
                    </p>
                    
                    <button 
                      onClick={() => document.getElementById('wizard-form')?.scrollIntoView({ behavior: 'smooth' })}
                      className="w-full bg-gradient-to-r from-quark-yellow to-yellow-500 text-quark-darker font-extrabold px-6 py-4 rounded-xl hover:from-yellow-400 hover:to-orange-400 transition-all shadow-[0_0_20px_rgba(250,204,21,0.3)] flex items-center justify-center gap-3 group"
                    >
                      Desbloquear Resultado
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

        <div className="grid md:grid-cols-3 gap-4 md:gap-6 gsap-card-container">
          {painCards.map((card, i) => (
            <div
              key={i}
              className="gsap-card bg-white/[0.02] border border-white/[0.05] p-5 md:p-10 rounded-3xl md:rounded-[2rem] hover:bg-white/[0.05] hover:border-quark-green/20 hover:shadow-[0_0_40px_rgba(0,210,106,0.1)] hover:-translate-y-2 hover:scale-[1.02] transition-all duration-300 cursor-default group"
            >
              <div className="w-12 h-12 md:w-14 md:h-14 rounded-2xl bg-gradient-to-br from-quark-green/10 to-emerald-500/5 flex items-center justify-center mb-6 md:mb-8 border border-quark-green/20 group-hover:from-quark-green/30 transition-all duration-300">
                {card.icon}
              </div>
              <h3 className="text-xl md:text-2xl font-bold tracking-tight mb-3 md:mb-4 group-hover:text-quark-green transition-colors">{card.title}</h3>
              <p className="text-sm md:text-base text-slate-400 leading-relaxed font-medium">{card.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
