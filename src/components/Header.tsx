import { Zap, Settings, User } from 'lucide-react';

export type Page = 'solar' | 'manutencao' | 'portal' | 'residencial' | 'empresas' | 'lei14300';

const items = [
  { id: 'solar', href: '/', label: 'Instalação Solar', labelMobile: 'Solar', icon: Zap },
  { id: 'manutencao', href: '/manutencao', label: 'Manutenção', labelMobile: 'Revisão', icon: Settings },
  { id: 'portal', href: '/portal', label: 'Portal', labelMobile: 'Portal', icon: User },
];

export default function Header({ page }: { page: Page }) {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 md:px-6 py-4 md:py-6 bg-transparent pointer-events-none">
      <div className="max-w-6xl mx-auto pointer-events-auto">
        <div className="flex items-center justify-between gap-2 px-3 md:px-6 py-3 bg-[#000000]/70 backdrop-blur-2xl border border-white/[0.05] rounded-[24px] shadow-[0_8px_32px_rgba(0,0,0,0.4)]">
          <a href="/" className="shrink-0 group">
            <img
              src="/logo.webp"
              alt="Quark Energia"
              width={400}
              height={137}
              className="h-7 md:h-11 w-auto object-contain transition-transform group-hover:scale-105"
            />
          </a>

          <nav aria-label="Principal" className="bg-white/[0.02] border border-white/[0.05] rounded-full p-1 flex items-center shrink-0">
            {items.map(({ id, href, label, labelMobile, icon: Icon }) => {
              const isActive = page === id;
              return (
                <a
                  key={id}
                  href={href}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex items-center justify-center gap-1.5 md:gap-2 px-2 md:px-5 py-2 rounded-full border text-xs md:text-sm font-medium transition-colors ${
                    isActive ? 'text-white bg-white/[0.08] border-white/[0.1]' : 'text-ink-400 border-transparent hover:text-white'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 md:w-4 md:h-4 ${isActive ? 'text-quark-lima' : ''}`} />
                  <span className="hidden sm:inline">{label}</span>
                  <span className="sm:hidden">{labelMobile}</span>
                </a>
              );
            })}
          </nav>
        </div>
      </div>
    </header>
  );
}
