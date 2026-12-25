import { motion } from 'motion/react';
import { CheckCircle, MessageCircle, Instagram, AlertCircle } from 'lucide-react';
import { whatsappUrl, INSTAGRAM_URL } from '../lib/constants';

export default function ThankYou() {
  return (
    <section className="min-h-[100svh] flex items-center justify-center px-6 py-24 relative overflow-hidden bg-transparent">

      <div className="max-w-2xl mx-auto text-center relative z-10">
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
          transition={{ delay: 0.1, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          <h1 className="text-4xl md:text-6xl font-medium tracking-[-0.04em] mb-6">Recebemos seu pedido</h1>

          <p className="text-xl text-ink-400 mb-10 leading-relaxed font-sans">
            Sua projeção de economia está logo abaixo.
          </p>

          <div className="bg-white/[0.02] border border-white/10 rounded-2xl p-8 mb-12 relative overflow-hidden text-center flex flex-col items-center gap-4">
            <h4 className="text-xl font-medium text-white">Fique atento ao seu WhatsApp</h4>
            <p className="text-ink-400 font-medium leading-relaxed font-sans max-w-lg">
              Um especialista da Quark vai falar com você por lá para apresentar a proposta.
            </p>
          </div>

          <div className="space-y-4">
            <p className="text-ink-500 text-sm font-medium">Não quer esperar?</p>

            <a
              href={whatsappUrl('Olá! Acabei de pedir minha proposta de energia solar pelo site.')}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 w-full md:w-auto mx-auto px-10 py-5 rounded-xl bg-[#25D366] text-white font-medium text-lg hover:bg-[#20bd5a] transition-colors"
            >
              <MessageCircle className="w-6 h-6" />
              Falar com um especialista agora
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
