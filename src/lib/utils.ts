export function formatPhone(value: string): string {
  let val = value.replace(/\D/g, '');
  if (val.length > 11) val = val.slice(0, 11);
  if (val.length > 2) val = `(${val.slice(0, 2)}) ${val.slice(2)}`;
  if (val.length > 10) val = `${val.slice(0, 10)}-${val.slice(10)}`;
  return val;
}
