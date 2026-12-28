export type Page = 'solar' | 'manutencao' | 'portal' | 'residencial' | 'empresas' | 'lei14300';

const items: { id: Page; href: string; label: string; labelMobile: string }[] = [
  { id: 'solar', href: '/', label: 'Instalação solar', labelMobile: 'Solar' },
  { id: 'manutencao', href: '/manutencao', label: 'Manutenção', labelMobile: 'Manutenção' },
  { id: 'portal', href: '/portal', label: 'Portal do cliente', labelMobile: 'Portal' },
];

export default function Header({ page }: { page: Page }) {
  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-black/85 border-b border-white/[0.08]">
      <div className="max-w-6xl mx-auto h-16 px-6 md:px-8 flex items-center justify-between gap-4">
        <a href="/" className="shrink-0 inline-flex items-center min-h-11">
          <img src="/logo.webp" alt="Quark Energia" width={400} height={137} className="h-7 md:h-8 w-auto" />
        </a>
        <nav aria-label="Principal" className="flex items-center gap-1 md:gap-2">
          {items.map(({ id, href, label, labelMobile }) => {
            const isActive = page === id;
            return (
              <a
                key={id}
                href={href}
                aria-current={isActive ? 'page' : undefined}
                className={`inline-flex items-center h-11 px-2 md:px-3 text-sm transition-colors ${isActive ? 'text-white' : 'text-ink-400 hover:text-white'}`}
              >
                <span className="hidden sm:inline">{label}</span>
                <span className="sm:hidden">{labelMobile}</span>
              </a>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
