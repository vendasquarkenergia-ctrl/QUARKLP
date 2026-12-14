// Google Analytics 4 e Meta Pixel. Só são carregados por loadTracking(), chamado depois do aceite.
// IDs vêm de VITE_GA4_ID e VITE_META_PIXEL_ID. Sem ID válido, nada é carregado.

type GtagArgs = IArguments;
type FbqFn = ((...args: unknown[]) => void) & { queue?: unknown[]; loaded?: boolean; version?: string; push?: unknown };

interface TrackingWindow extends Window {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
  fbq?: FbqFn;
  _fbq?: FbqFn;
}

const GA4_ID = (import.meta.env.VITE_GA4_ID ?? '').trim();
const META_PIXEL_ID = (import.meta.env.VITE_META_PIXEL_ID ?? '').trim();

const GA4_PATTERN = /^G-[A-Z0-9]{4,20}$/;
const META_PATTERN = /^\d{5,20}$/;

let started = false;

function appendScript(src: string): void {
  const script = document.createElement('script');
  script.async = true;
  script.src = src;
  document.head.appendChild(script);
}

function startGa4(id: string): void {
  const w = window as TrackingWindow;
  w.dataLayer = w.dataLayer ?? [];
  // gtag.js precisa receber o objeto `arguments`, não um array
  w.gtag = function gtag(this: unknown) {
    (w.dataLayer as unknown[]).push(arguments as unknown as GtagArgs);
  };
  w.gtag('js', new Date());
  w.gtag('config', id);
  appendScript(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`);
}

function startMetaPixel(id: string): void {
  const w = window as TrackingWindow;
  if (!w.fbq) {
    const fbq = function (this: unknown) {
      const f = w.fbq as FbqFn;
      f.queue = f.queue ?? [];
      f.queue.push(arguments);
    } as FbqFn;
    w.fbq = fbq;
    w._fbq = fbq;
    fbq.loaded = true;
    fbq.version = '2.0';
    fbq.queue = [];
  }
  w.fbq('init', id);
  w.fbq('track', 'PageView');
  appendScript('https://connect.facebook.net/en_US/fbevents.js');
}

/** Carrega a medição configurada. Chamar só depois do aceite. Idempotente. */
export function loadTracking(): void {
  if (started || typeof window === 'undefined') return;
  started = true;
  if (GA4_PATTERN.test(GA4_ID)) startGa4(GA4_ID);
  if (META_PATTERN.test(META_PIXEL_ID)) startMetaPixel(META_PIXEL_ID);
}
