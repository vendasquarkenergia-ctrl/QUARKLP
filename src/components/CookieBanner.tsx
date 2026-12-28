import { useEffect, useRef, useState } from 'react';
import { getConsent, setConsent, type ConsentValue } from '../lib/consent';
import { envIds, loadTracking } from '../lib/tracking';
import { FORMS, useCovered } from '../lib/useCovered';

// Aparece só quando há medição configurada e não há escolha salva. Nada carrega antes do "Aceitar".
export default function CookieBanner() {
  const [visible, setVisible] = useState(false);
  const [height, setHeight] = useState(0);
  const box = useRef<HTMLDivElement>(null);
  // fica no topo, por cima do cabeçalho; some se um formulário ou o botão principal passar por baixo dele
  const covered = useCovered(height, visible, `${FORMS}, [data-cta-topo]`, 'top');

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

  // os dois botões com o mesmo destaque
  const button = 'min-h-11 flex-1 md:flex-none md:w-32 rounded-full border border-quark-lima px-4 py-2 text-sm font-semibold text-white hover:bg-white/10 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-quark-lima';

  return (
    <div
      ref={box}
      role="region"
      aria-label="Aviso de cookies"
      className={`fixed inset-x-0 top-0 z-[60] border-b border-white/10 bg-quark-darker px-3 py-2 shadow-[0_8px_32px_rgba(0,0,0,0.5)] ${covered ? 'invisible' : ''}`}
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-2 md:min-h-12 md:flex-row md:items-center md:justify-between md:gap-6 md:px-5">
        <p className="text-xs leading-4 text-ink-200 md:text-sm md:leading-5">
          Cookies de medição (Google Analytics e Meta Pixel) só carregam se você aceitar.
        </p>
        <div className="flex shrink-0 gap-2">
          <button type="button" onClick={() => choose('declined')} className={button}>
            Recusar
          </button>
          <button type="button" onClick={() => choose('accepted')} className={button}>
            Aceitar
          </button>
        </div>
      </div>
    </div>
  );
}
