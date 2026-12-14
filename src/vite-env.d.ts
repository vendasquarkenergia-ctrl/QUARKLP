/// <reference types="vite/client" />

/** Conta mensal com solar por passo da calculadora (vite.config.ts → scripts/solar-bills.mjs). */
declare const __SOLAR_BILLS__: number[];

interface ImportMetaEnv {
  /** ID do Google Analytics 4 (G-XXXXXXX). Vazio = não carrega */
  readonly VITE_GA4_ID?: string;
  /** ID do Meta Pixel (só números). Vazio = não carrega */
  readonly VITE_META_PIXEL_ID?: string;
}
