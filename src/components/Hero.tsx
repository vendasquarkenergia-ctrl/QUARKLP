import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ShieldCheck, ArrowRight } from 'lucide-react';

export default function Hero() {
  const sectionRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"]
  });

  // Animação suavizada para dispositivos móveis: termina com 25% de scroll da seção
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.25], [0, 1]);
  // O conteúdo some de forma mais gradual (com 20% de scroll)
  const contentY = useTransform(scrollYProgress, [0, 0.25], [0, 40]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.20], [1, 0]);

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-[100svh] flex flex-col justify-center overflow-hidden"
    >
      {/* ── IMAGEM BASE: Casa Vazia (escura) ─────────────────────── */}
      <div className="absolute inset-0">
        <img
          src="/casa-vazia.webp"
          width={1920}
          height={1072}
          fetchPriority="high"
          alt="Casa de alto padrão ao entardecer"
          className="w-full h-full object-cover object-center"
        />
        {/* Gradiente escuro por cima da foto para o texto ficar legível */}
        <div className="absolute inset-0 bg-gradient-to-b from-quark-darker/70 via-quark-darker/40 to-quark-darker/90" />
        {/* Vinheta nas laterais */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_50%,rgba(0,0,0,0.7)_100%)]" />
      </div>

      {/* ── IMAGEM OVERLAY: Casa com painéis + efeito de dinheiro ── */}
      <motion.div
        style={{ opacity: overlayOpacity }}
        className="absolute inset-0"
      >
        <img
          src="/casa-paineis.webp"
          width={1920}
          height={1072}
          fetchPriority="low"
          alt="Casa com energia solar instalada"
          className="w-full h-full object-cover object-center"
        />
        {/* Mesmos gradientes por cima */}
        <div className="absolute inset-0 bg-gradient-to-b from-quark-darker/70 via-quark-darker/40 to-quark-darker/90" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_50%,rgba(0,0,0,0.7)_100%)]" />
      </motion.div>

      {/* ── CONTEÚDO DE TEXTO ────────────────────────────────────── */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 md:pt-40 md:pb-32 flex flex-col items-center text-center"
      >
        <p className="inline-flex items-center gap-2 px-3 py-1.5 md:px-4 md:py-2 rounded-full border border-white/15 bg-white/5 mb-8 md:mb-10 text-[11px] md:text-[13px] font-medium text-ink-200">
          <span className="w-2 h-2 rounded-full bg-quark-lima" />
          Energia solar em Maceió, Alagoas
        </p>

        <h1
          className="motion-safe:animate-rise text-4xl sm:text-6xl md:text-7xl font-semibold text-white mb-6 md:mb-8 leading-[1.05] max-w-4xl"
          style={{ letterSpacing: '-0.045em' }}
        >
          Sua conta de luz não precisa ser um aluguel.{' '}
          <span className="text-quark-gray">Em Maceió, a Quark troca por uma usina sua.</span>
        </h1>

        <p className="motion-safe:animate-rise text-lg sm:text-xl md:text-2xl text-ink-300 mb-10 md:mb-12 max-w-2xl mx-auto leading-relaxed font-normal drop-shadow-lg">
          Análise elétrica, equipamento Tier 1 e homologação na Equatorial. O orçamento sai do seu consumo, não de um kit de prateleira.
        </p>

        <button
          onClick={() => document.getElementById('fatura')?.scrollIntoView({ behavior: 'smooth' })}
          className="motion-safe:animate-rise group flex items-center justify-center gap-3 w-full sm:w-auto px-10 py-5 font-semibold text-base md:text-lg rounded-full bg-quark-lima text-black hover:brightness-105 transition cursor-pointer"
        >
          Simular pela minha conta
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
        </button>

        <p className="mt-10 md:mt-14 flex items-center justify-center gap-2 text-sm font-medium text-ink-300">
          <ShieldCheck className="w-5 h-5 text-quark-lima" />
          PIX, financiamento solar ou cartão em até 18x
        </p>
      </motion.div>

      {/* Seta de scroll visual */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        style={{ opacity: contentOpacity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1"
      >
        <span className="text-[10px] uppercase tracking-widest text-ink-400 font-medium">Role para baixo</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="w-5 h-8 rounded-full border border-white/20 flex items-start justify-center pt-1.5"
        >
          <div className="w-1 h-2 bg-white/40 rounded-full" />
        </motion.div>
      </motion.div>

      {/* Linha decorativa no fundo */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
    </section>
  );
}
