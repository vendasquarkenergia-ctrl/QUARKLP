import { Settings, ShieldCheck, ArrowRight } from 'lucide-react';

export default function MaintenanceHero() {
  return (
    <section className="relative min-h-[100svh] flex flex-col justify-center overflow-hidden">

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20 md:pt-40 md:pb-32 flex flex-col items-center text-center">
        <p className="inline-flex items-center gap-2 px-3 py-1.5 md:px-4 md:py-2 rounded-full border border-white/10 bg-white/5 mb-8 md:mb-10 text-[11px] md:text-[13px] font-medium text-ink-300">
          <Settings className="w-3.5 h-3.5 text-quark-lima" />
          Manutenção de energia solar em Maceió
        </p>

        <h1
          className="motion-safe:animate-rise text-4xl sm:text-6xl md:text-7xl font-semibold text-white mb-6 md:mb-8 leading-[1.05] max-w-5xl"
          style={{ letterSpacing: '-0.045em' }}
        >
          Seu sistema está gerando o máximo possível, ou{' '}
          <span className="text-quark-gray">apenas o que restou?</span>
        </h1>

        <p className="motion-safe:animate-rise text-lg sm:text-xl md:text-2xl text-ink-400 mb-10 md:mb-12 max-w-2xl mx-auto leading-relaxed font-normal">
          Sujeira e falhas técnicas reduzem a geração sem avisar. A Quark limpa, mede e corrige para o seu sistema voltar a entregar o que deveria.
        </p>

        <button
          onClick={() => document.getElementById('maintenance-form')?.scrollIntoView({ behavior: 'smooth' })}
          className="motion-safe:animate-rise group flex items-center justify-center gap-3 w-full sm:w-auto px-10 py-5 font-semibold text-base md:text-lg rounded-full bg-quark-lima text-black hover:brightness-105 transition cursor-pointer"
        >
          Pedir diagnóstico do meu sistema
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
        </button>

        <p className="mt-10 md:mt-14 flex items-center justify-center gap-2 text-sm font-medium text-ink-300">
          <ShieldCheck className="w-5 h-5 text-quark-lima" />
          Limpeza, termografia e revisão elétrica
        </p>
      </div>
      
      {/* Decorative Bottom Line Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
    </section>
  );
}
