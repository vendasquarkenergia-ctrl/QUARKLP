import { motion } from 'motion/react';
import { ShieldCheck, Zap, TrendingUp, Activity } from 'lucide-react';

export default function MaintenanceBenefits() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 30, filter: 'blur(10px)' },
    show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
  };

  return (
    <section className="py-24 md:py-32 px-4 md:px-6 bg-transparent relative border-t border-white/[0.02]">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-semibold tracking-[-0.04em] mb-4">
            O que fazemos pelo{' '}
            <span className="text-quark-gray">
              seu sistema
            </span>
          </h2>
          <p className="text-base md:text-lg text-ink-400 max-w-2xl mx-auto leading-relaxed font-sans">
            Limpeza, termografia e revisão elétrica, com relatório do que encontramos.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6"
        >
          {/* Bento Item 1 - Large */}
          <motion.div
            variants={item}
            whileHover={{ y: -4 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            className="md:col-span-8 bg-white/[0.02] border border-white/[0.05] p-6 md:p-10 rounded-3xl flex flex-col justify-between hover:bg-white/[0.04] hover:border-quark-lima/20 backdrop-blur-xl transition-colors cursor-default"
          >
            <ShieldCheck className="w-8 h-8 md:w-10 md:h-10 text-quark-lima mb-4 md:mb-6" />
            <div>
              <h3 className="text-xl md:text-2xl font-semibold text-white mb-2 md:mb-3">Diagnóstico e prevenção</h3>
              <p className="text-sm md:text-base text-ink-400 font-sans leading-relaxed">
                A termografia procura pontos de superaquecimento. A revisão elétrica confere conexões e o inversor.
              </p>
            </div>
          </motion.div>

          {/* Bento Item 2 - Small */}
          <motion.div
            variants={item}
            whileHover={{ y: -4 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            className="md:col-span-4 bg-white/[0.02] border border-white/[0.05] p-6 md:p-10 rounded-3xl flex flex-col justify-between hover:bg-white/[0.04] hover:border-quark-lima/20 backdrop-blur-xl transition-colors cursor-default"
          >
            <Zap className="w-8 h-8 md:w-10 md:h-10 text-quark-lima mb-4 md:mb-6" />
            <div>
              <h3 className="text-lg md:text-xl font-semibold text-white mb-2 md:mb-3">Limpeza do painel</h3>
              <p className="text-sm text-ink-400 font-sans leading-relaxed">
                Remoção de sujeira que pode reduzir a captação de luz.
              </p>
            </div>
          </motion.div>

          {/* Bento Item 3 - Small */}
          <motion.div
            variants={item}
            whileHover={{ y: -4 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            className="md:col-span-4 bg-white/[0.02] border border-white/[0.05] p-6 md:p-10 rounded-3xl flex flex-col justify-between hover:bg-white/[0.04] hover:border-quark-lima/20 backdrop-blur-xl transition-colors cursor-default"
          >
            <TrendingUp className="w-8 h-8 md:w-10 md:h-10 text-quark-lima mb-4 md:mb-6" />
            <div>
              <h3 className="text-lg md:text-xl font-semibold text-white mb-2 md:mb-3">Revisão do inversor</h3>
              <p className="text-sm text-ink-400 font-sans leading-relaxed">
                Painel limpo e inversor revisado ajudam a manter a geração.
              </p>
            </div>
          </motion.div>

          {/* Bento Item 4 - Large */}
          <motion.div
            variants={item}
            whileHover={{ y: -4 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            className="md:col-span-8 bg-white/[0.02] border border-white/[0.05] p-6 md:p-10 rounded-3xl flex flex-col justify-between hover:bg-white/[0.04] hover:border-quark-lima/20 backdrop-blur-xl transition-colors cursor-default"
          >
            <Activity className="w-8 h-8 md:w-10 md:h-10 text-quark-lima mb-4 md:mb-6" />
            <div>
              <h3 className="text-xl md:text-2xl font-semibold text-white mb-2 md:mb-3">Diagnóstico</h3>
              <p className="text-sm md:text-base text-ink-400 font-sans leading-relaxed">
                Análise termográfica e elétrica. Mostramos o que encontrarmos e o que recomendamos.
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
