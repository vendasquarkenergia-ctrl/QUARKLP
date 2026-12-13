/** Tempo mínimo, em ms, entre abrir o formulário e enviar. Uma pessoa leva mais que isso para passar pelas etapas. */
export const MIN_FILL_MS = 3000;

/**
 * Robô se preencheu o campo escondido (honeypot) ou enviou rápido demais.
 * Quem chama deve fingir sucesso e não gravar nada: o robô não recebe mensagem de erro.
 */
export function isLikelyBot(honeypot: FormDataEntryValue | null, elapsedMs: number): boolean {
  const trapFilled = typeof honeypot === 'string' && honeypot.trim() !== '';
  return trapFilled || elapsedMs < MIN_FILL_MS;
}
