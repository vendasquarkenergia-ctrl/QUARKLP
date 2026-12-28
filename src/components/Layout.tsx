import type { ReactNode } from 'react';
import Header, { type Page } from './Header';
import WhatsAppButton from './WhatsAppButton';

export default function Layout({ page, children }: { page: Page; children: ReactNode }) {
  return (
    <div className="min-h-screen bg-quark-darker text-ink-50 font-sans flex flex-col relative">
      <Header page={page} />
      <main>{children}</main>
      <WhatsAppButton page={page} />
    </div>
  );
}
