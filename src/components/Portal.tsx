import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  BarChart3, 
  Wrench, 
  Receipt, 
  Activity, 
  ArrowRight,
  HelpCircle,
  MessageCircle,
  ShieldCheck,
  Zap,
  ChevronDown,
  Clock
} from 'lucide-react';

const bentoItems = [
  {
    colSpan: "md:col-span-2 lg:col-span-2",
    rowSpan: "md:row-span-2",
    icon: <Activity className="w-5 h-5 text-quark-green" />,
    title: "Geração em Tempo Real",
    label: "MONITORAMENTO",
    description: "Acompanhe cada kWh gerado pelo seu sistema com gráficos detalhados e atualizações ao vivo. Saiba exatamente o quanto sua usina está produzindo agora.",
    visual: (
      <div className="mt-8 flex flex-col gap-4">
        <div className="flex items-end gap-2">
          <span className="text-5xl md:text-6xl font-heading font-bold text-white tracking-tighter">1.245</span>
          <span className="text-quark-green font-mono text-sm tracking-widest pb-1.5">kWh</span>
        </div>
        <div className="h-24 w-full flex items-end gap-1.5 opacity-80">
          {[40, 60, 45, 80, 50, 90, 75, 100, 65, 85, 55, 70].map((h, i) => (
            <motion.div 
              key={i}
              initial={{ height: 0 }}
              whileInView={{ height: `${h}%` }}
              transition={{ duration: 0.8, delay: i * 0.05, ease: "easeOut" }}
              viewport={{ once: true }}
              className="flex-1 bg-gradient-to-t from-quark-green/10 to-quark-green rounded-t-sm"
            />
          ))}
        </div>
      </div>
    )
  },
  {
    colSpan: "md:col-span-1 lg:col-span-1",
    rowSpan: "md:row-span-1",
    icon: <Receipt className="w-5 h-5 text-quark-yellow" />,
    title: "Economia Acumulada",
    label: "FINANCEIRO",
    description: "Visualize o impacto real no seu bolso e o histórico detalhado de todas as suas faturas.",
    visual: (
      <div className="mt-6">
        <div className="text-3xl font-heading font-bold text-white tracking-tight">R$ 14.850<span className="text-slate-500 text-lg">,00</span></div>
        <div className="text-xs font-mono text-quark-yellow mt-2 tracking-wider flex items-center gap-1">
          <ArrowRight className="w-3 h-3 -rotate-45" /> ECONOMIA TOTAL
        </div>
      </div>
    )
  },
  {
    colSpan: "md:col-span-1 lg:col-span-1",
    rowSpan: "md:row-span-1",
    icon: <Clock className="w-5 h-5 text-blue-400" />,
    title: "Status da Instalação",
    label: "TIMELINE",
    description: "Transparência absoluta do projeto à homologação.",
    visual: (
      <div className="mt-6 flex flex-col gap-3 relative before:absolute before:inset-y-2 before:left-2 before:w-0.5 before:bg-white/10">
        {[
          { text: "Vistoria Técnica", active: true, done: true },
          { text: "Projeto Executivo", active: true, done: true },
          { text: "Homologação", active: true, done: false },
          { text: "Instalação", active: false, done: false }
        ].map((step, i) => (
          <div key={i} className="flex items-center gap-3 pl-0.5 z-10">
            <div className={`w-3.5 h-3.5 rounded-full border-2 ${step.done ? 'bg-quark-green border-quark-green' : step.active ? 'bg-quark-darker border-blue-400' : 'bg-quark-darker border-white/20'}`} />
            <span className={`text-sm ${step.active ? 'text-white font-medium' : 'text-slate-500'}`}>{step.text}</span>
          </div>
        ))}
      </div>
    )
  },
  {
    colSpan: "md:col-span-2 lg:col-span-1",
    rowSpan: "md:row-span-1",
    icon: <Wrench className="w-5 h-5 text-emerald-400" />,
    title: "Suporte Direto",
    label: "ASSISTÊNCIA",
    description: "Abra chamados técnicos que caem direto com a nossa equipe de engenharia. Resolução rápida e sem intermediários.",
    visual: null
  },
  {
    colSpan: "md:col-span-1 lg:col-span-2",
    rowSpan: "md:row-span-1",
    icon: <ShieldCheck className="w-5 h-5 text-white" />,
    title: "Saúde do Sistema",
    label: "PREVENÇÃO",
    description: "Alertas automáticos sobre a performance do inversor e lembretes para limpezas periódicas, garantindo a eficiência máxima.",
    visual: null
  }
];

const faqs = [
  {
    question: "Ainda não sou cliente, posso acessar?",
    answer: "Não. O portal é um ambiente de controle estrito e exclusivo para clientes com projetos em andamento ou finalizados na Quark Energia."
  },
  {
    question: "Meu documento não foi reconhecido, o que fazer?",
    answer: "O acesso está vinculado ao CPF ou CNPJ do titular do contrato. Caso haja divergência, nosso suporte técnico fará a liberação imediata."
  },
  {
    question: "Posso acessar o portal pelo celular?",
    answer: "Sim, a plataforma é totalmente responsiva e foi desenhada para oferecer o mesmo nível de controle tanto no desktop quanto no smartphone."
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
        <span className="text-lg md:text-xl font-medium text-white group-hover:text-quark-green transition-colors font-heading tracking-tight">
          {question}
        </span>
        <div className={`ml-4 shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.87,0,0.13,1)] ${isOpen ? 'rotate-180' : ''}`}>
          <ChevronDown className="w-5 h-5 text-slate-400" />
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
            <p className="pb-6 text-slate-400 leading-relaxed max-w-3xl">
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
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-quark-green/5 blur-[120px] rounded-full pointer-events-none" />
        
        <div className="flex flex-col items-center text-center relative z-10 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-2 mb-8"
          >
            <div className="w-2 h-2 rounded-full bg-quark-green animate-pulse" />
            <span className="font-mono text-xs font-semibold tracking-[0.2em] text-quark-green uppercase">
              Portal do Cliente
            </span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl md:text-7xl lg:text-8xl font-heading font-extrabold text-white tracking-tighter leading-[1.05] mb-8"
          >
            O centro de <span className="font-light text-slate-400">comando</span><br/> da sua energia.
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-12 leading-relaxed"
          >
            Controle total e transparência absoluta. Acompanhe a geração em tempo real, gerencie faturas e tenha suporte direto da engenharia Quark.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
          >
            <a 
              href={portalUrl}
              className="group relative inline-flex items-center justify-center h-14 px-8 w-full sm:w-auto bg-white text-quark-darker font-medium rounded-full overflow-hidden transition-transform hover:scale-[1.02] active:scale-[0.98]"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-slate-200 to-white opacity-0 group-hover:opacity-100 transition-opacity" />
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
          </motion.div>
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
                relative overflow-hidden rounded-[2rem] bg-[#0A0D14] border border-white/5 p-8 md:p-10 flex flex-col
                hover:border-white/10 hover:bg-[#0D111A] transition-colors duration-500 group
                ${item.colSpan} ${item.rowSpan}
              `}
            >
              <div className="absolute top-0 right-0 p-8 opacity-20 group-hover:opacity-100 transition-opacity duration-500 group-hover:scale-110 transform-gpu">
                {item.icon}
              </div>
              
              <div className="mb-4">
                <span className="font-mono text-[10px] font-semibold tracking-[0.2em] text-slate-500 uppercase">
                  {item.label}
                </span>
              </div>
              
              <h3 className="text-2xl md:text-3xl font-heading font-bold text-white tracking-tight mb-4">
                {item.title}
              </h3>
              
              <p className="text-slate-400 text-sm md:text-base leading-relaxed max-w-md">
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
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-white tracking-tight mb-4">Acesso Seguro</h2>
          <p className="text-slate-400">Três passos para o controle total da sua energia.</p>
        </div>

        <div className="border-t border-white/10">
          {[
            { num: "01", title: "Identificação", desc: "Acesse o portal e utilize o seu CPF ou CNPJ cadastrado conosco." },
            { num: "02", title: "Autenticação", desc: "Confirme seus dados e crie uma senha segura para o seu ambiente." },
            { num: "03", title: "Controle", desc: "Pronto. Todo o histórico da sua usina e ferramentas na palma da mão." }
          ].map((step, idx) => (
            <div key={idx} className="group border-b border-white/10 py-8 flex flex-col md:flex-row md:items-start gap-4 md:gap-12 hover:bg-white/[0.02] transition-colors px-4 -mx-4 rounded-xl">
              <div className="font-mono text-sm tracking-widest text-slate-500 pt-1 shrink-0">
                {step.num}
              </div>
              <div className="flex-1 md:grid md:grid-cols-2 md:gap-12">
                <h3 className="text-xl font-heading font-semibold text-white tracking-tight mb-2 md:mb-0">
                  {step.title}
                </h3>
                <p className="text-slate-400 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-16 flex justify-start">
          <a 
            href={portalUrl}
            className="inline-flex items-center gap-2 text-quark-green font-medium hover:text-emerald-400 transition-colors group"
          >
            Fazer login agora <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-white tracking-tight">Perguntas Frequentes</h2>
        </div>

        <div className="border-t border-white/10">
          {faqs.map((faq, idx) => (
            <FaqItem key={idx} question={faq.question} answer={faq.answer} />
          ))}
        </div>

        <div className="mt-16 p-8 rounded-3xl bg-[#0A0D14] border border-white/5 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h4 className="text-lg font-heading font-bold text-white mb-2">Ainda tem dúvidas?</h4>
            <p className="text-slate-400 text-sm">Nossa equipe de suporte está pronta para ajudar com o seu acesso.</p>
          </div>
          <a 
            href="https://wa.me/5511999999999" 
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
