const links = [
  { href: '/', label: 'Início' },
  { href: '/energia-solar-residencial-maceio', label: 'Energia solar residencial em Maceió' },
  { href: '/energia-solar-para-empresas-maceio', label: 'Energia solar para empresas em Maceió' },
  { href: '/lei-14300-alagoas', label: 'Lei 14.300/2022 em Alagoas' },
  { href: '/manutencao', label: 'Manutenção' },
  { href: '/portal', label: 'Portal' },
];

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-white/[0.08] bg-quark-darker">
      <div className="mx-auto max-w-6xl px-4 py-10 md:px-6 md:py-12">
        <nav aria-label="Rodapé">
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.18em] text-quark-lima">Navegação</p>
          <ul className="flex flex-col sm:flex-row sm:flex-wrap sm:gap-x-8">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="inline-flex min-h-11 items-center py-2 text-sm leading-snug text-ink-200 transition-colors hover:text-quark-lima focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-quark-lima"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
