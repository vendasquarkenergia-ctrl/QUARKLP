import { MessageCircle } from 'lucide-react';
import { whatsappUrl } from '../lib/constants';
import { useCovered } from '../lib/useCovered';
import type { Page } from './Header';

const MESSAGE: Record<Page, string> = {
  solar: 'Olá! Vim pelo site e quero saber sobre energia solar.',
  manutencao: 'Olá! Vim pelo site e quero saber sobre manutenção do meu sistema solar.',
  portal: 'Olá! Sou cliente e preciso de ajuda com o Portal.',
  residencial: 'Olá! Vim pelo site e quero saber sobre energia solar residencial em Maceió.',
  empresas: 'Olá! Vim pelo site e quero saber sobre energia solar para a minha empresa em Maceió.',
  lei14300: 'Olá! Vim pelo site e quero entender a Lei 14.300 e o Fio B em Alagoas.',
};

/** Atalho fixo para quem prefere falar direto em vez de preencher formulário. */
export default function WhatsAppButton({ page }: { page: Page }) {
  // no celular, some enquanto o simulador ou um formulário passa pela faixa de baixo, onde o botão fica
  const covered = useCovered(96, page);

  return (
    <a
      href={whatsappUrl(MESSAGE[page])}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar com a Quark no WhatsApp"
      className={`fixed bottom-4 right-4 md:bottom-6 md:right-6 z-40 grid place-items-center w-14 h-14 rounded-full bg-[#25D366] text-white shadow-[0_8px_24px_rgba(0,0,0,0.45)] hover:brightness-110 transition ${covered ? 'max-md:invisible' : ''}`}
    >
      <MessageCircle className="w-7 h-7" />
    </a>
  );
}
