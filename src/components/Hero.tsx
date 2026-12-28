import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight } from 'lucide-react';

// Cena: a casa sem painéis vira a casa com painéis conforme a pessoa rola. É a única animação ligada ao scroll.
const SHADE = 'absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.85)_0%,rgba(0,0,0,0.55)_45%,rgba(0,0,0,0)_75%),linear-gradient(180deg,rgba(0,0,0,0)_60%,#000_100%)]';

export default function Hero() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] });
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.25], [0, 1]);

  return (
    <section ref={sectionRef} className="relative w-full min-h-[100svh] flex flex-col justify-center overflow-hidden">
      <div className="absolute inset-0">
        <img src="/casa-vazia.webp" width={1920} height={1072} fetchPriority="high" alt="Casa ao entardecer, ainda sem energia solar" className="w-full h-full object-cover object-[70%_center]" />
        <div className={SHADE} />
      </div>
      <motion.div style={{ opacity: overlayOpacity }} className="absolute inset-0">
        <img src="/casa-paineis.webp" width={1920} height={1072} fetchPriority="low" alt="A mesma casa com módulos solares e inversor instalados" className="w-full h-full object-cover object-[70%_center]" />
        <div className={SHADE} />
      </motion.div>

      <div className="relative z-10 w-full max-w-6xl mx-auto px-6 md:px-8 pt-32 pb-24 md:pt-40 md:pb-32">
        <div className="max-w-2xl">
          <h1 className="motion-safe:animate-rise text-[40px] leading-[1.05] sm:text-6xl md:text-7xl md:leading-[1.02] font-medium text-white mb-6 tracking-[-0.03em]">
            Sua conta de luz não precisa ser um aluguel. <span className="text-quark-gray">A Quark troca por uma usina sua</span>
          </h1>
          <p className="motion-safe:animate-rise text-lg md:text-xl text-ink-300 mb-10 max-w-[36rem] leading-relaxed">
            Analisamos sua parte elétrica antes do orçamento, instalamos com peças Tier 1 e cuidamos da homologação na Equatorial. O prazo de cada etapa fica escrito no contrato.
          </p>
          <div className="motion-safe:animate-rise flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
            <a
              href="#fatura"
              data-cta-topo
              className="group inline-flex items-center justify-center gap-2 h-12 px-6 rounded-[10px] bg-quark-lima text-black font-medium text-base hover:brightness-105 active:scale-[0.98] transition-[filter,transform]"
            >
              Ver quanto eu economizo
              <ArrowRight className="w-[18px] h-[18px]" strokeWidth={1.75} />
            </a>
            <p className="text-sm text-ink-400">Simulação grátis e sem compromisso</p>
          </div>
        </div>
      </div>
    </section>
  );
}
