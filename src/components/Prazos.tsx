import { FileText, Package, Wrench, BadgeCheck } from 'lucide-react';

// Prazos padrão dos contratos (fonte: FICHA_OFERTA). Mudou o contrato, muda aqui.
const ETAPAS = [
  { icon: FileText, title: 'Projeto', prazo: 'até 5 dias úteis', desc: 'depois da assinatura do contrato.' },
  { icon: Package, title: 'Kit entregue', prazo: 'até 20 dias úteis', desc: 'após a confirmação do pedido, feito em até 5 dias úteis da assinatura.' },
  { icon: Wrench, title: 'Instalação e testes', prazo: 'até 15 dias', desc: 'depois que o kit chega, salvo condições do clima.' },
  { icon: BadgeCheck, title: 'Documentação final', prazo: 'até 5 dias úteis', desc: 'depois da vistoria e da liberação da Equatorial.' },
];

export default function Prazos() {
  return (
    <section className="py-16 md:py-28 px-4 md:px-6 border-t border-white/[0.06]">
      <div className="max-w-6xl mx-auto">
        <p className="text-sm md:text-base text-ink-400 mb-3">Do contrato à usina ligada</p>
        <h2 className="font-heading text-3xl md:text-5xl font-medium tracking-[-0.04em] leading-tight mb-4">
          Você sabe o que acontece <span className="text-quark-gray">e quando acontece.</span>
        </h2>
        <p className="text-ink-400 text-base md:text-lg mb-10 md:mb-14 max-w-2xl">
          Nada de "a gente te avisa". Cada etapa tem prazo escrito no contrato, e você acompanha a obra com a nossa equipe.
        </p>
        <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
          {ETAPAS.map(({ icon: Icon, title, prazo, desc }, i) => (
            <li key={title} className="rounded-2xl border border-white/[0.08] bg-[#0c0c0c] p-6">
              <div className="flex items-center justify-between mb-5">
                <Icon className="w-[18px] h-[18px] text-ink-400" strokeWidth={1.5} />
                <span className="font-mono text-sm text-ink-500 tabular-nums">0{i + 1}</span>
              </div>
              <h3 className="text-lg font-semibold mb-1">{title}</h3>
              <p className="font-mono tabular-nums text-ink-50 mb-2">{prazo}</p>
              <p className="text-sm text-ink-400 leading-relaxed">{desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
