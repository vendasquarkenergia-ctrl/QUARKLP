// POST /api/fatura (função serverless da Vercel). Lógica e validações em ./_lib/fatura.ts.
// Variáveis no projeto da Vercel: SUPABASE_URL (ou VITE_SUPABASE_URL), SUPABASE_SERVICE_ROLE_KEY e GEMINI_API_KEY.
import type { IncomingMessage, ServerResponse } from 'node:http';
import { GoogleGenAI } from '@google/genai';
import { createClient } from '@supabase/supabase-js';
import { handleFatura } from './_lib/fatura.js';

const PROMPT = `Você lê faturas de energia elétrica brasileiras (Equatorial, Enel, CPFL, Cemig, Copel, Energisa, Neoenergia...).
Extraia só estes campos e responda com JSON puro:
{
  "consumption_kwh": consumo total faturado no mês de referência em kWh (número),
  "amount_brl": valor total a pagar em reais (número),
  "tariff_rate": tarifa de energia com impostos em R$/kWh (número, ex: 0.98), ou null,
  "utility_company": nome da distribuidora,
  "consumer_class": classe/subclasse como impressa (ex: "B1 Residencial", "B3 Comercial", "A4"),
  "tariff_group": "A" se o subgrupo for A1, A2, A3, A3a, A4 ou AS, ou se houver demanda contratada ou medida em kW, ou se for optante B; "B" se for B1 a B4 sem esses sinais; "" se não der para saber,
  "connection_type": "monofasico", "bifasico" ou "trifasico" (tipo de fornecimento), ou "" se não constar,
  "reference_month": mês de referência no formato MM/AAAA
}
No grupo A, consumption_kwh é a soma do consumo de ponta e fora de ponta.
Se não for uma fatura de energia ou o consumo não estiver legível, use consumption_kwh = 0.`;

export function geminiOcr(apiKey: string, model = process.env.GEMINI_MODEL || 'gemini-3.8-flash') {
  // O SDK já repete 503/429 com espera crescente; 3 tentativas de até 20 s cabem no limite da função.
  const ai = new GoogleGenAI({ apiKey, httpOptions: { timeout: 20_000, retryOptions: { attempts: 3 } } });
  return async (base64: string, mimeType: string) => {
    const r = await ai.models.generateContent({
      model,
      contents: [{ role: 'user', parts: [{ text: PROMPT }, { inlineData: { data: base64, mimeType } }] }],
      config: { responseMimeType: 'application/json', temperature: 0 },
    });
    return JSON.parse(r.text ?? '{}') as Record<string, unknown>;
  };
}

export function serviceDb() {
  const url = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw new Error('SUPABASE_URL/SUPABASE_SERVICE_ROLE_KEY ausentes');
  return createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
}

type Req = IncomingMessage & { body?: unknown };
type Res = ServerResponse & { status: (c: number) => Res; json: (b: unknown) => void };

export default async function handler(req: Req, res: Res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ success: false, error: 'Use POST.' });
  if (!process.env.GEMINI_API_KEY || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
    console.error('[fatura] variáveis de ambiente ausentes');
    return res.status(503).json({ success: false, error: 'Simulação indisponível no momento.' });
  }
  const ip = String(req.headers['x-forwarded-for'] ?? '').split(',')[0].trim() || req.socket.remoteAddress || 'desconhecido';
  try {
    const r = await handleFatura(req.body, ip, {
      db: serviceDb(),
      ocr: geminiOcr(process.env.GEMINI_API_KEY),
      ipSecret: process.env.SUPABASE_SERVICE_ROLE_KEY,
    });
    res.status(r.status).json(r.body);
  } catch (err) {
    console.error('[fatura] erro inesperado:', (err as Error).message);
    res.status(500).json({ success: false, error: 'Não conseguimos processar agora. Tente de novo.' });
  }
}
