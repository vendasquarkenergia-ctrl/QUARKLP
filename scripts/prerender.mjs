// Depois do vite build: escreve o HTML de cada página dentro de dist/*.html, para Google e celular lento não dependerem do JS.
import { readFile, writeFile } from 'node:fs/promises';
import { createElement, StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { createServer } from 'vite';

const ROOT = '<div id="root"></div>';
const vite = await createServer({ server: { middlewareMode: true, hmr: false }, appType: 'custom', logLevel: 'error' });
try {
  for (const [file, page] of [
    ['index', 'Solar'],
    ['manutencao', 'Manutencao'],
    ['portal', 'Portal'],
    ['energia-solar-residencial-maceio', 'EnergiaSolarResidencialMaceio'],
    ['energia-solar-para-empresas-maceio', 'EnergiaSolarParaEmpresasMaceio'],
    ['lei-14300-alagoas', 'Lei14300Alagoas'],
  ]) {
    const path = `dist/${file}.html`;
    const html = await readFile(path, 'utf8');
    const { default: Page } = await vite.ssrLoadModule(`/src/pages/${page}.tsx`);
    const body = renderToString(createElement(StrictMode, null, createElement(Page)));
    if (!html.includes(ROOT) || !body.includes('<h1')) throw new Error(`prerender: ${path} sem raiz ou sem h1`);
    await writeFile(path, html.replace(ROOT, () => `<div id="root">${body}</div>`));
    console.log(`prerender ${path} · ${Math.round(body.length / 1024)} KB`);
  }
} finally {
  await vite.close();
}
