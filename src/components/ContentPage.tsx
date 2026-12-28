import { Fragment } from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { whatsappUrl } from '../lib/constants';

const WHATSAPP_MSG = "Olá! Vim pelo site e quero falar com a Quark sobre energia solar.";

export type Block =
  | { kind: 'p'; text: string }
  | { kind: 'list'; items: string[] }
  | { kind: 'table'; head: [string, string]; rows: [string, string][]; footnote?: string };

export type Section = { id: string; title: string; blocks: Block[] };

export type FaqItem = { q: string; a: string };

export type ArticleCopy = {
  eyebrow: string;
  h1: string;
  subtitle: string;
  lead: string;
  primaryCta: { label: string; href: string };
  sections: Section[];
  faqTitle: string;
  faq: FaqItem[];
  cta: { title: string; text: string; primaryLabel: string; primaryHref: string; whatsappLabel: string };
  related: string;
  sourcesNote?: string;
};

const INLINE = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g;

const ctaPrimary =
  'inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-quark-lima px-6 py-3 text-sm md:text-base font-semibold text-quark-darker transition-colors hover:bg-[#dcec6a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-quark-lima';
const ctaSecondary =
  'inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm md:text-base font-medium text-ink-50 transition-colors hover:border-quark-lima hover:text-quark-lima focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-quark-lima';

export function Inline({ text }: { text: string }) {
  const parts = text.split(INLINE).filter(Boolean);
  return (
    <>
      {parts.map((part, i) => {
        if (part.startsWith('**') && part.endsWith('**')) {
          return (
            <strong key={i} className="font-semibold text-ink-50">
              {part.slice(2, -2)}
            </strong>
          );
        }
        const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
        if (link) {
          const [, label, rawHref] = link;
          const href = rawHref === "WHATSAPP_URL" ? whatsappUrl(WHATSAPP_MSG) : rawHref;
          const external = href.startsWith('http');
          return (
            <a
              key={i}
              href={href}
              {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="font-medium text-quark-lima underline decoration-quark-lima/40 underline-offset-4 transition-colors hover:decoration-quark-lima"
            >
              {label}
            </a>
          );
        }
        return <Fragment key={i}>{part}</Fragment>;
      })}
    </>
  );
}

function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((block, i) => {
        if (block.kind === 'p') {
          return (
            <p key={i} className="mb-4 text-base md:text-[17px] leading-relaxed text-ink-300 last:mb-0">
              <Inline text={block.text} />
            </p>
          );
        }
        if (block.kind === 'list') {
          return (
            <ul key={i} className="mb-4 space-y-3 last:mb-0">
              {block.items.map((item, j) => (
                <li key={j} className="flex gap-3 text-base md:text-[17px] leading-relaxed text-ink-300">
                  <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-quark-lima" />
                  <span>
                    <Inline text={item} />
                  </span>
                </li>
              ))}
            </ul>
          );
        }
        return (
          <div key={i} className="mb-4 last:mb-0">
            <div className="overflow-x-auto rounded-2xl border border-white/[0.08] bg-quark-dark">
              <table className="w-full text-left text-sm md:text-base">
                <thead>
                  <tr className="border-b border-white/[0.08]">
                    {block.head.map((h) => (
                      <th
                        key={h}
                        scope="col"
                        className="px-4 py-3 font-mono text-xs font-medium uppercase tracking-[0.14em] text-quark-lima md:px-5"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {block.rows.map((row, r) => (
                    <tr key={r} className="border-b border-white/[0.05] last:border-0">
                      <th scope="row" className="px-4 py-3 align-top font-medium text-ink-50 md:px-5">
                        {row[0]}
                      </th>
                      <td className="px-4 py-3 align-top text-ink-300 md:px-5">
                        <Inline text={row[1]} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {block.footnote ? (
              <p className="mt-3 text-sm leading-relaxed text-ink-400">
                <Inline text={block.footnote} />
              </p>
            ) : null}
          </div>
        );
      })}
    </>
  );
}

export default function ContentPage({ copy }: { copy: ArticleCopy }) {
  return (
    <article className="relative overflow-hidden pb-8 pt-32 md:pt-44">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-[radial-gradient(60%_60%_at_50%_0%,rgba(209,225,81,0.10),transparent_70%)]"
      />
      <div className="relative mx-auto max-w-6xl px-4 md:px-6">
        <header className="max-w-3xl">
          <p className="mb-5 font-mono text-xs uppercase tracking-[0.18em] text-quark-lima md:text-sm">{copy.eyebrow}</p>
          <h1 className="mb-5 text-4xl font-semibold leading-[1.05] tracking-[-0.04em] text-white md:text-6xl">{copy.h1}</h1>
          <p className="mb-6 text-xl font-medium tracking-[-0.01em] text-quark-gray md:text-2xl">{copy.subtitle}</p>
          <p className="mb-8 text-base leading-relaxed text-ink-200 md:text-lg">
            <Inline text={copy.lead} />
          </p>
          <a data-cta-topo href={copy.primaryCta.href} className={ctaPrimary}>
            {copy.primaryCta.label}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </header>

        {copy.sections.map((section) => (
          <section
            key={section.id}
            id={section.id}
            aria-labelledby={`${section.id}-titulo`}
            className="mt-14 max-w-3xl scroll-mt-28 border-t border-white/[0.08] pt-10 md:mt-20 md:pt-12"
          >
            <h2
              id={`${section.id}-titulo`}
              className="mb-5 text-2xl font-semibold tracking-[-0.03em] text-white md:text-3xl"
            >
              {section.title}
            </h2>
            <Blocks blocks={section.blocks} />
          </section>
        ))}

        <section
          aria-labelledby="faq-titulo"
          className="mt-14 max-w-3xl border-t border-white/[0.08] pt-10 md:mt-20 md:pt-12"
        >
          <h2 id="faq-titulo" className="mb-8 text-2xl font-semibold tracking-[-0.03em] text-white md:text-3xl">
            {copy.faqTitle}
          </h2>
          <div className="space-y-8">
            {copy.faq.map((item) => (
              <div key={item.q}>
                <h3 className="mb-2 text-lg font-semibold tracking-[-0.01em] text-white md:text-xl">{item.q}</h3>
                <p className="text-base leading-relaxed text-ink-300 md:text-[17px]">
                  <Inline text={item.a} />
                </p>
              </div>
            ))}
          </div>
        </section>

        <section
          aria-labelledby="cta-titulo"
          className="mt-14 rounded-[28px] border border-white/[0.08] bg-quark-dark p-6 md:mt-20 md:flex md:items-center md:justify-between md:gap-10 md:p-10"
        >
          <div className="mb-6 max-w-xl md:mb-0">
            <h2 id="cta-titulo" className="mb-3 text-2xl font-semibold tracking-[-0.03em] text-white md:text-3xl">
              {copy.cta.title}
            </h2>
            <p className="text-base leading-relaxed text-ink-300 md:text-[17px]">
              <Inline text={copy.cta.text} />
            </p>
          </div>
          <div className="flex shrink-0 flex-col gap-3 sm:flex-row md:flex-col">
            <a href={copy.cta.primaryHref} className={ctaPrimary}>
              {copy.cta.primaryLabel}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a href={whatsappUrl(WHATSAPP_MSG)} target="_blank" rel="noopener noreferrer" className={ctaSecondary}>
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              {copy.cta.whatsappLabel}
            </a>
          </div>
        </section>

        <div className="mt-10 max-w-3xl space-y-2 text-sm leading-relaxed text-ink-400 md:mt-12">
          <p>
            <Inline text={copy.related} />
          </p>
          {copy.sourcesNote ? (
            <p>
              <Inline text={copy.sourcesNote} />
            </p>
          ) : null}
        </div>
      </div>
    </article>
  );
}
