import { ChevronDown } from 'lucide-react';
import { faqSchema, type FaqItem } from '../lib/faq';

type FaqProps = {
  items: FaqItem[];
};

/**
 * Perguntas frequentes com <details>/<summary>: funciona sem JS e cada item abre sozinho.
 * O FAQPage (JSON-LD) fica neste componente, e não no index.html, para aparecer só na rota
 * que tem a seção: o site é SPA e um FAQPage global vazaria para todas as páginas.
 * O JSON-LD repete exatamente o texto visível.
 */
export default function Faq({ items }: FaqProps) {
  const schema = faqSchema(items);
  // escapa "<" para o texto nunca fechar a tag <script>
  const json = JSON.stringify(schema).replace(/</g, '\\u003c');

  return (
    <section aria-labelledby="faq-titulo" className="py-16 md:py-24 px-4 md:px-6 bg-transparent">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />
      <div className="max-w-3xl mx-auto">
        <h2 id="faq-titulo" className="font-heading text-3xl md:text-5xl font-semibold tracking-[-0.04em] leading-tight text-ink-50 mb-10 md:mb-12">
          Perguntas frequentes
        </h2>
        <div>
          {items.map((item, i) => (
            <details
              key={item.q}
              className={`group border-b border-ink-900 ${i === 0 ? 'border-t' : ''}`}
            >
              <summary className="flex items-center justify-between gap-6 cursor-pointer list-none [&::-webkit-details-marker]:hidden py-5 md:py-6 min-h-11 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-quark-lima ">
                <span className="text-lg md:text-xl font-semibold leading-snug text-ink-50">{item.q}</span>
                <ChevronDown aria-hidden="true" className="w-5 h-5 shrink-0 text-ink-400 md:group-hover:text-quark-lima motion-safe:transition-transform motion-safe:duration-300 group-open:rotate-180" />
              </summary>
              <p className="pb-5 md:pb-6 text-base leading-[1.45] text-ink-400 max-w-[65ch]">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
