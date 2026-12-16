import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig, loadEnv, type Plugin} from 'vite';
import {solarBills} from './scripts/solar-bills.mjs';

// Em dev, serve /api/* com as mesmas funções que a Vercel publica (api/*.ts), para testar o fluxo inteiro localmente.
const devApi = (): Plugin => ({
  name: 'dev-api',
  configureServer(server) {
    server.middlewares.use('/api/fatura', async (req, res) => {
      const chunks: Buffer[] = [];
      for await (const c of req) chunks.push(c as Buffer);
      const raw = Buffer.concat(chunks).toString('utf8');
      const vres = Object.assign(res, {
        status: (c: number) => ((res.statusCode = c), vres),
        json: (b: unknown) => (res.setHeader('Content-Type', 'application/json'), res.end(JSON.stringify(b))),
      });
      const mod = await server.ssrLoadModule('/api/fatura.ts');
      await mod.default(Object.assign(req, {body: raw ? JSON.parse(raw) : {}}), vres);
    });
  },
});

export default defineConfig(({mode}) => {
  const env = loadEnv(mode, '.', '');
  return {
    plugins: [react(), tailwindcss(), devApi()],
    define: {
      'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY),
      __SOLAR_BILLS__: JSON.stringify(solarBills()),
    },
    build: {
      rollupOptions: {
        input: [
          'index.html',
          'manutencao.html',
          'portal.html',
          'energia-solar-residencial-maceio.html',
          'energia-solar-para-empresas-maceio.html',
          'lei-14300-alagoas.html',
        ],
      },
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modifyâfile watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
    },
  };
});
