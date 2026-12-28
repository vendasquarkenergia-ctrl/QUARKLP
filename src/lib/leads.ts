import type { SupabaseClient } from '@supabase/supabase-js';

import { readUtm } from './utm.ts';

export type PublicLead = {
  name: string;
  phone: string;
  city: string;
  avg_bill: number | '';
  source: 'Site - Orçamento' | 'Site - Manutenção';
  notes: string;
};

type Answers = Record<string, string | undefined>;
const or = (v: string | undefined, fallback = 'Não informado') => v || fallback;

/** WizardForm no caminho de orçamento. */
export function quoteLead(a: Answers): PublicLead {
  const city = a.city ? `${a.city} - ${a.state}` : '';
  return {
    name: a.name ?? '',
    phone: a.whatsapp ?? '',
    city,
    avg_bill: a.bill ? Number(a.bill) : '',
    source: 'Site - Orçamento',
    notes: `Lead cadastrado via Landing Page (Orçamento).
Serviço: ${or(a.service)}
Cidade: ${or(city)}
Fatura Média: R$ ${a.bill || '0'}
Telhado: ${or(a.roofType)}
Aumento de Consumo: ${or(a.consumptionIncrease)}
Impacto Financeiro (Dor): ${or(a.implication)}
Critérios Decisivos (Expectativa): ${or(a.needPayoff)}
Observação: ${or(a.observation, 'Nenhuma')}`,
  };
}

/** Pedido de manutenção, pelo MaintenanceForm ou pelo WizardForm. */
export function maintenanceLead(a: Answers, details: string): PublicLead {
  return {
    name: a.name ?? '',
    phone: a.whatsapp ?? '',
    city: '',
    avg_bill: '',
    source: 'Site - Manutenção',
    notes: `Lead cadastrado via Landing Page (Manutenção). ${details}`,
  };
}

/** A função do CRM não tem campo de campanha: as utm_* vão nas observações, logo após a primeira linha. */
export function withUtm(lead: PublicLead, search: string): PublicLead {
  const utm = Object.entries(readUtm(search)).map(([k, v]) => `${k}=${v}`).join(', ');
  if (!utm) return lead;
  const [first, ...rest] = lead.notes.split('\n');
  return { ...lead, notes: [first, `Campanha: ${utm.slice(0, 600)}`, ...rest].join('\n') };
}

export async function sendLead(lead: PublicLead, client?: Pick<SupabaseClient, 'rpc'>, search: string = globalThis.location?.search ?? ''): Promise<void> {
  const db = client ?? (await import('./supabase')).supabase;
  const { error } = await db.rpc('create_public_lead', { p: withUtm(lead, search) });
  if (error) throw error;
}
