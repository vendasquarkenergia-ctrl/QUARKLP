import { useEffect, useState } from 'react';

export const FORMS = '#fatura, #wizard-form, #maintenance-form';

/** true enquanto o que `selector` acha passa pela faixa de baixo da tela, com `band` px de altura. */
export function useCovered(band: number, key: unknown, selector = FORMS): boolean {
  const [covered, setCovered] = useState(false);

  useEffect(() => {
    const inside = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting && e.intersectionRect.height > 0 ? inside.add(e.target) : inside.delete(e.target)));
      setCovered(inside.size > 0);
    }, { rootMargin: `-${Math.max(window.innerHeight - band, 0)}px 0px 0px 0px`, threshold: [0, 0.001] });
    document.querySelectorAll(selector).forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [band, key, selector]);

  return covered;
}
