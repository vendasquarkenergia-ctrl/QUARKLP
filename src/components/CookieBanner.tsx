import { useEffect, useRef, useState } from 'react';
import { getConsent, setConsent, type ConsentValue } from '../lib/consent';
import { envIds, loadTracking } from '../lib/tracking';
import { FORMS, useCovered } from '../lib/useCovered';

// Aparece só quando há medição configurada e não há escolha salva. Nada carrega antes do "Aceitar".
export default function CookieBanner() {
  const [visible, setVisible] = useState(false);
  const [height, setHeight] = useState(0);
  const box = useRef<HTMLDivElement>(null);
  // some enquanto um formulário ou o botão do topo passar pela faixa onde o aviso fica, para não cobrir os botões
  const covered = useCovered(height + 24, visible, `${FORMS}, [data-cta-topo]`);

  useEffect(() => {
    const { ga4, meta } = envIds();
    if (!ga4 && !meta) return;
    const saved = getConsent();
    if (saved === 'accepted') loadTracking();
    else if (saved === null) setVisible(true);
  }, []);

  useEffect(() => {
    if (!box.current) return;
    const observer = new ResizeObserver(() => setHeight(box.current?.offsetHeight ?? 0));
    observer.observe(box.current);
    return () => observer.disconnect();
  }, [visible]);

  if (!visible) return null;

  const choose = (value: ConsentValue) => {
    setConsent(value);
    setVisible(false);
    if (value === 'accepted') loadTracking();
  };

  const button = 'min-h-11 flex-1 rounded-full px-4 py-2 text-sm cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-quark-lima';

  return (
    <>
      {/* espaço no fim da página: o rodapé não fica preso atrás do aviso */}
      <div aria-hidden="true" style={{ height: height + 24 }} />
      <div
        ref={box}
        role="region"
        aria-label="Aviso de cookies"
        // a direita fica livre para o botão do WhatsApp
        className={`fixed bottom-3 left-3 right-[84px] z-40 rounded-2xl border border-white/10 bg-quark-darker p-3 shadow-[0_8px_32px_rgba(0,0,0,0.5)] md:bottom-6 md:left-6 md:right-auto md:w-96 md:p-4 ${covered ? 'invisible' : ''}`}
      >
        <p className="text-xs leading-relaxed text-ink-200 md:text-sm">
          Usamos cookies de medição (Google Analytics e Meta Pixel) para saber de onde vêm os visitantes. Só carregam se você aceitar.
        </p>
        <div className="mt-3 flex gap-2">
          <button type="button" onClick={() => choose('declined')} className={`${button} border border-white/20 font-medium text-ink-200 hover:text-white`}>
            Recusar
          </button>
          <button type="button" onClick={() => choose('accepted')} className={`${button} bg-quark-lima font-semibold text-black hover:opacity-90`}>
            Aceitar
          </button>
        </div>
      </div>
    </>
  );
}
