const OBRAS = [
  { src: '/obras/comercial-elitech.webp', w: 1200, h: 675, alt: 'Vista aérea de usina solar no telhado da Elitech Club Fitness, instalada pela Quark' },
  { src: '/obras/residencia-telhado-colonial.webp', w: 1200, h: 675, alt: 'Residência com módulos solares em telhado colonial, instalação Quark' },
  { src: '/obras/modulos-instalados.webp', w: 1200, h: 675, alt: 'Fileiras de módulos solares instalados pela Quark em telhado residencial' },
  { src: '/obras/residencia-2025.webp', w: 1200, h: 675, alt: 'Casa com sistema solar instalado pela Quark em 2025, vista de drone' },
];

/** Obras e clientes reais: prova antes do pedido de contato. */
export default function ProvaSocial() {
  return (
    <section className="py-16 md:py-28 px-4 md:px-6 border-t border-white/[0.06]">
      <div className="max-w-6xl mx-auto">
        <p className="text-sm md:text-base text-ink-400 mb-3">Obras entregues</p>
        <h2 className="font-heading text-3xl md:text-5xl font-medium tracking-[-0.04em] leading-tight mb-4">
          Quem já gera a própria energia <span className="text-quark-gray">com a Quark.</span>
        </h2>
        <p className="text-ink-400 text-base md:text-lg mb-10 md:mb-14 max-w-2xl">
          Casas e empresas em Alagoas, com projeto, instalação e homologação na Equatorial feitos pela nossa equipe.
        </p>
        <div className="grid md:grid-cols-[minmax(0,1fr)_320px] gap-4 md:gap-6 items-start">
          <div className="grid grid-cols-2 gap-3 md:gap-4">
            {OBRAS.map((o) => (
              <img key={o.src} src={o.src} width={o.w} height={o.h} alt={o.alt} loading="lazy" decoding="async" className="w-full aspect-video object-cover rounded-xl border border-white/5" />
            ))}
          </div>
          <figure className="rounded-xl overflow-hidden border border-white/5 bg-black">
            <video controls preload="none" playsInline poster="/obras/depoimentos-capa.webp" width={480} height={854} className="w-full aspect-[9/16] object-cover">
              <source src="/obras/depoimentos.mp4" type="video/mp4" />
            </video>
            <figcaption className="p-4 text-sm text-ink-400">Clientes contam como foi a instalação com a Quark.</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
