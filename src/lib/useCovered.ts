import { useEffect, useState } from 'react';

export const FORMS = '#fatura, #wizard-form, #maintenance-form';

const HEADER = 65; // h-16 + 1px de borda

/**
 * true enquanto o que `selector` acha passa pela faixa de `band` px na borda `edge` da tela.
 * No topo, a parte sobre o cabeçalho não conta: o que passa ali já está atrás dele.
 */
export function useCovered(band: number, key: unknown, selector = FORMS, edge: 'top' | 'bottom' = 'bottom'): boolean {
  const [covered, setCovered] = useState(false);

  useEffect(() => {
    setCovered(false);
    if (edge === 'top' && band <= HEADER) return;
    const inside = new Set<Element>();
    const rest = Math.max(window.innerHeight - band, 0);
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting && e.intersectionRect.height > 0 ? inside.add(e.target) : inside.delete(e.target)));
      setCovered(inside.size > 0);
    }, { rootMargin: edge === 'top' ? `-${HEADER}px 0px -${rest}px 0px` : `-${rest}px 0px 0px 0px`, threshold: [0, 0.001] });
    document.querySelectorAll(selector).forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [band, key, selector, edge]);

  return covered;
}
