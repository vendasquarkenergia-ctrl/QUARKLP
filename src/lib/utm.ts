// Captura os parâmetros utm_* da URL para gravar no `data` do lead. Não guarda nada no navegador.
export type Utm = Record<string, string>;

const UTM_KEY = /^utm_[a-z]{1,30}$/;
const MAX_ENTRIES = 10;
const MAX_VALUE_LENGTH = 200;

export function readUtm(search: string = window.location.search): Utm {
  const out: Utm = {};
  new URLSearchParams(search).forEach((rawValue, rawKey) => {
    const key = rawKey.toLowerCase();
    if (!UTM_KEY.test(key) || key in out || Object.keys(out).length >= MAX_ENTRIES) return;
    const value = rawValue.replace(/[\u0000-\u001f\u007f]/g, '').trim().slice(0, MAX_VALUE_LENGTH);
    if (value) out[key] = value;
  });
  return out;
}
