// insert puro: o anon só tem política de INSERT em `leads`; upsert (ON CONFLICT DO UPDATE) é barrado pelo RLS.
export async function insertLead(id: string, data: Record<string, unknown>): Promise<void> {
  const { supabase } = await import('./supabase');
  const { error } = await supabase.from('leads').insert({ id, data });
  if (error) throw error;
}
