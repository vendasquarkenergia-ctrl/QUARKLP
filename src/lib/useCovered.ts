import { useEffect, useState } from 'react';

/** true enquanto o simulador ou um formulário passa pela faixa de baixo da tela, com `band` px de altura. */
export function useCovered(band: number, key: unknown): boolean {
  const [covered, setCovered] = useState(false);

  useEffect(() => {
    const inside = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting && e.intersectionRect.height > 0 ? inside.add(e.target) : inside.delete(e.target)));
      setCovered(inside.size > 0);
    }, { rootMargin: `-${Math.max(window.innerHeight - band, 0)}px 0px 0px 0px`, threshold: [0, 0.001] });
    document.querySelectorAll('#fatura, #wizard-form, #maintenance-form').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [band, key]);

  return covered;
}
