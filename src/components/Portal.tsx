import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Activity, ArrowRight, MessageCircle, ChevronDown } from 'lucide-react';
import { WHATSAPP_URL } from '../lib/constants';

const bentoItems = [
  {
    colSpan: "md:col-span-3 lg:col-span-4",
    rowSpan: "md:row-span-1",
    icon: <Activity className="w-5 h-5 text-quark-lima" />,
    title: "Geração do sistema",
    label: "Acompanhamento",
    description: "Acompanhe a geração do seu sistema solar.",
    visual: null
  }
];

const faqs = [
  {
    question: "Ainda não sou cliente, posso acessar?",
    answer: "Não. O portal é para clientes com projeto em andamento ou concluído na Quark Energia."
  },
  {
    question: "Meu documento não foi reconhecido, o que fazer?",
    answer: "O acesso está vinculado ao CPF ou CNPJ do titular do contrato. Caso haja divergência, fale com a gente pelo WhatsApp."
  }
];

function FaqItem({ question, answer }: { question: string, answer: string, key?: React.Key }) {
  const [isOpen, setIsOpen] = useState(false);
  const faqId = React.useId();

  return (
    <div className="border-b border-white/10">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-controls={faqId}
        className="w-full py-6 flex items-center justify-between text-left focus:outline-none group"
      >
        <span className="text-lg md:text-xl font-medium text-white group-hover:text-quark-lima transition-colors font-heading tracking-tight">
          {question}
        </span>
        <div className={`ml-4 shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.87,0,0.13,1)] ${isOpen ? 'rotate-180' : ''}`}>
          <ChevronDown className="w-5 h-5 text-ink-400" />
        </div>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={faqId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.04, 0.62, 0.23, 0.98] }}
            className="overflow-hidden"
          >
            <p className="pb-6 text-ink-400 leading-relaxed max-w-3xl">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Portal() {
  const portalUrl = import.meta.env.VITE_PORTAL_URL || "https://quark-saas-v4.vercel.app/portal/login";

  return (
    <div className="w-full flex flex-col items-center pt-24 pb-20">
      
      {/* Hero Section */}
      <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 md:pt-20 lg:pt-32 pb-24 relative z-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-quark-lima/5 blur-[120px] rounded-full pointer-events-none" />
        
        <div className="flex flex-col items-center text-center relative z-10 max-w-4xl mx-auto">
          <div
            className="flex items-center gap-2 mb-8"
          >
            <div className="w-2 h-2 rounded-full bg-quark-lima animate-pulse" />
            <span className="font-mono text-xs font-semibold tracking-[0.2em] text-quark-lima uppercase">
              Portal do Cliente
            </span>
          </div>

          <h1
            className="text-5xl md:text-7xl lg:text-8xl font-heading font-semibold text-white tracking-[-0.045em] leading-[1.05] mb-8"
          >
            Acompanhe a sua<br/> <span className="text-quark-gray">energia solar.</span>
          </h1>

          <p
            className="text-lg md:text-xl text-ink-400 max-w-2xl mx-auto mb-12 leading-relaxed"
          >
            Área exclusiva para clientes Quark. Acompanhe a geração do seu sistema e fale com a nossa equipe pelo WhatsApp.
          </p>

          <div
            className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
          >
            <a 
              href={portalUrl}
              className="group relative inline-flex items-center justify-center h-14 px-8 w-full sm:w-auto bg-quark-lima text-black font-semibold rounded-full overflow-hidden transition-transform hover:scale-[1.02] active:scale-[0.98]"
            >
              <span className="relative z-10 flex items-center gap-2 text-[15px]">
                Acessar meu Portal <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </span>
            </a>
            <a 
              href="#como-acessar"
              className="inline-flex items-center justify-center h-14 px-8 w-full sm:w-auto text-white font-medium rounded-full border border-white/10 hover:bg-white/5 transition-colors text-[15px]"
            >
              Como funciona
            </a>
          </div>
        </div>
      </section>

      {/* Bento Grid Features */}
      <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 auto-rows-[auto]">
          {bentoItems.map((item, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={`
                relative overflow-hidden rounded-[2rem] bg-[#0B0B0C] border border-white/5 p-8 md:p-10 flex flex-col
                hover:border-white/10 hover:bg-[#0B0B0C] transition-colors duration-500 group
                ${item.colSpan} ${item.rowSpan}
              `}
            >
              <div className="absolute top-0 right-0 p-8 opacity-20 group-hover:opacity-100 transition-opacity duration-500 group-hover:scale-110 transform-gpu">
                {item.icon}
              </div>
              
              <div className="mb-4">
                <span className="font-mono text-[10px] font-semibold tracking-[0.2em] text-ink-500 uppercase">
                  {item.label}
                </span>
              </div>
              
              <h2 className="text-2xl md:text-3xl font-heading font-semibold text-white tracking-tight mb-4">
                {item.title}
              </h2>
              
              <p className="text-ink-400 text-sm md:text-base leading-relaxed max-w-md">
                {item.description}
              </p>

              {item.visual && (
                <div className="mt-auto pt-8">
                  {item.visual}
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </section>

      {/* Como Acessar - Ledger Style */}
      <section id="como-acessar" className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-semibold text-white tracking-[-0.04em] mb-4">Como acessar</h2>
          <p className="text-ink-400">Três passos para entrar no seu portal.</p>
        </div>

        <div className="border-t border-white/10">
          {[
            { num: "01", title: "Identificação", desc: "Acesse o portal e utilize o seu CPF ou CNPJ cadastrado." },
            { num: "02", title: "Autenticação", desc: "Confirme seus dados e crie uma senha para o seu acesso." },
            { num: "03", title: "Acesso", desc: "Pronto. Você acessa o portal pelo celular ou pelo computador." }
          ].map((step, idx) => (
            <div key={idx} className="group border-b border-white/10 py-8 flex flex-col md:flex-row md:items-start gap-4 md:gap-12 hover:bg-white/[0.02] transition-colors px-4 -mx-4 rounded-xl">
              <div className="font-mono text-sm tracking-widest text-ink-500 pt-1 shrink-0">
                {step.num}
              </div>
              <div className="flex-1 md:grid md:grid-cols-2 md:gap-12">
                <h3 className="text-xl font-heading font-semibold text-white tracking-tight mb-2 md:mb-0">
                  {step.title}
                </h3>
                <p className="text-ink-400 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-16 flex justify-start">
          <a 
            href={portalUrl}
            className="inline-flex items-center gap-2 text-quark-lima font-medium hover:text-quark-lima transition-colors group"
          >
            Fazer login agora <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-semibold text-white tracking-[-0.04em]">Perguntas Frequentes</h2>
        </div>

        <div className="border-t border-white/10">
          {faqs.map((faq, idx) => (
            <FaqItem key={idx} question={faq.question} answer={faq.answer} />
          ))}
        </div>

        <div className="mt-16 p-8 rounded-3xl bg-[#0B0B0C] border border-white/5 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-lg font-heading font-bold text-white mb-2">Ainda tem dúvidas?</h3>
            <p className="text-ink-400 text-sm">Fale com a nossa equipe pelo WhatsApp para dúvidas sobre o acesso.</p>
          </div>
          <a 
            href={WHATSAPP_URL}
            target="_blank" 
            rel="noreferrer"
            className="shrink-0 inline-flex items-center justify-center h-12 px-6 bg-white/5 text-white font-medium rounded-full border border-white/10 hover:bg-white/10 transition-colors text-sm gap-2"
          >
            <MessageCircle className="w-4 h-4" />
            Suporte via WhatsApp
          </a>
        </div>
      </section>
      
    </div>
  );
}
