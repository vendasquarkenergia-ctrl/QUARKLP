import { useEffect, useState } from 'react';
import { getConsent, setConsent } from '../lib/consent';
import { loadTracking } from '../lib/tracking';

// Aparece só sem escolha salva. Nenhuma medição carrega antes do "Aceitar".
export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const saved = getConsent();
    if (saved === 'accepted') loadTracking();
    else if (saved === null) setVisible(true);
  }, []);

  if (!visible) return null;

  const accept = () => {
    setConsent('accepted');
    setVisible(false);
    loadTracking();
  };

  const decline = () => {
    setConsent('declined');
    setVisible(false);
  };

  return (
    <div
      role="region"
      aria-label="Aviso de cookies"
      className="fixed inset-x-3 bottom-3 z-50 mx-auto max-w-2xl rounded-2xl border border-white/[0.1] bg-quark-dark/95 p-4 text-ink-100 shadow-[0_8px_32px_rgba(0,0,0,0.5)] backdrop-blur-xl md:p-5"
    >
      <p className="text-sm leading-relaxed text-ink-200">
        Usamos cookies de medição (Google Analytics e Meta Pixel) para saber de onde vêm os visitantes. Eles só são carregados se você aceitar. Sem a sua escolha, nada disso é carregado.
      </p>
      <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:justify-end">
        <button
          type="button"
          onClick={decline}
          className="min-h-[44px] rounded-full border border-white/[0.15] px-5 py-2 text-sm font-medium text-ink-200 transition-colors hover:text-white"
        >
          Recusar
        </button>
        <button
          type="button"
          onClick={accept}
          className="min-h-[44px] rounded-full bg-quark-lima px-5 py-2 text-sm font-semibold text-black transition-opacity hover:opacity-90"
        >
          Aceitar
        </button>
      </div>
    </div>
  );
}
