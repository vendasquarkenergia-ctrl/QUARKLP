import { motion } from 'motion/react';
import { CheckCircle, MessageCircle, Instagram, AlertCircle } from 'lucide-react';
import { whatsappUrl, INSTAGRAM_URL } from '../lib/constants';

export default function MaintenanceThankYou() {
  return (
    <section className="min-h-[100svh] flex items-center justify-center px-4 md:px-6 py-24 relative overflow-hidden bg-transparent">
      {/* Background glow */}

      <div className="max-w-2xl mx-auto w-full text-center relative z-10">
        {/* Icon — mesmo nível visual do ThankYou solar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="w-14 h-14 bg-quark-lima/10 rounded-full flex items-center justify-center mx-auto mb-8"
        >
          <CheckCircle className="w-7 h-7 text-quark-lima" strokeWidth={1.5} />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <h1 className="text-3xl md:text-5xl font-medium tracking-[-0.04em] mb-4 md:mb-6 text-white">
            Recebemos seu pedido
          </h1>

          <p className="text-base md:text-xl text-ink-400 mb-10 leading-relaxed font-sans px-2">
            Nossa equipe vai analisar o que você informou.
          </p>

          {/* Notice de urgência — equalizado com o ThankYou solar */}
          <div className="bg-quark-lima/5 border border-quark-lima/20 rounded-2xl p-8 mb-10 relative overflow-hidden text-left flex gap-6 items-start">
            <div className="absolute top-0 left-0 w-1 h-full bg-quark-lima" />
            <AlertCircle className="w-8 h-8 text-quark-lima shrink-0 mt-1" />
            <div>
              <h4 className="text-lg font-medium text-quark-lima mb-2">Retorno pelo WhatsApp</h4>
              <p className="text-quark-lima/80 font-medium leading-relaxed font-sans">
                Nossa equipe fala com você por lá.
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <p className="text-ink-500 text-sm font-medium">Próximo passo</p>

            <a
              href={whatsappUrl('Olá! Acabei de pedir o diagnóstico de manutenção do meu sistema solar pelo site.')}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 w-full md:w-auto mx-auto px-10 py-5 rounded-xl bg-[#25D366] text-white font-medium text-lg hover:bg-[#20bd5a] transition-colors"
            >
              <MessageCircle className="w-6 h-6" />
              Falar com a equipe de manutenção
            </a>

            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 w-full md:w-auto mx-auto px-10 py-5 rounded-xl bg-white/[0.03] border border-white/5 text-white font-medium hover:bg-white/[0.06] transition-colors"
            >
              <Instagram className="w-5 h-5" />
              Siga a Quark no Instagram
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
