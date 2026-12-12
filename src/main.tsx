import { StrictMode, type ComponentType } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import './index.css';

// Cada HTML (index, manutencao, portal) chama mount com a sua página. No build o HTML já vem pronto (scripts/prerender.mjs) e só hidrata.
export function mount(Page: ComponentType) {
  const root = document.getElementById('root')!;
  const app = (
    <StrictMode>
      <Page />
    </StrictMode>
  );
  if (root.hasChildNodes()) hydrateRoot(root, app);
  else createRoot(root).render(app);
}
