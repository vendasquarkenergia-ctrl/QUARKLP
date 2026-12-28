export const PHONE_ERROR = 'Confira o WhatsApp: informe o DDD e o número (10 ou 11 dígitos).';

/** Só os dígitos, sem 0 inicial e sem o +55. Com 10 ou 11 dígitos, 55 é o DDD e fica. */
export function phoneDigits(value: string): string {
  const digits = value.replace(/\D/g, '').replace(/^0+/, '');
  return digits.length > 11 && digits.startsWith('55') ? digits.slice(2).replace(/^0+/, '') : digits;
}

export function isValidPhone(value: string): boolean {
  const { length } = phoneDigits(value);
  return length === 10 || length === 11;
}

// Não corta o excesso: cortar gravaria um número errado. Quem passa de 11 é barrado no envio.
export function formatPhone(value: string): string {
  let val = phoneDigits(value);
  if (val.length > 2) val = `(${val.slice(0, 2)}) ${val.slice(2)}`;
  if (val.length > 10) val = `${val.slice(0, 10)}-${val.slice(10)}`;
  return val;
}
