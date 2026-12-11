import { validate } from './validate.mjs';

export function estimate(quantity, size, status) {
  const error = validate(quantity, size, status);
  if (error) return error;
  if (status === 'Offline') return 'Printer offline. Try again later.';
  const sheets = Math.ceil(Number(quantity) / (size === 'A5' ? 2 : 4));
  return sheets + (sheets === 1 ? ' sheet' : ' sheets');
}
