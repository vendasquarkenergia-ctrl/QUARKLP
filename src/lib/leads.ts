import type { SupabaseClient } from '@supabase/supabase-js';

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

export async function sendLead(lead: PublicLead, client?: Pick<SupabaseClient, 'rpc'>): Promise<void> {
  const db = client ?? (await import('./supabase')).supabase;
  const { error } = await db.rpc('create_public_lead', { p: lead });
  if (error) throw error;
}
