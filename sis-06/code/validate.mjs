export function validate(quantity, size, status) {
  if (typeof quantity !== 'string' || !/^[1-9][0-9]{0,2}$/.test(quantity) || Number(quantity) > 500) return 'Enter a quantity from 1 to 500.';
  if (size !== 'A5' && size !== 'A6') return 'Choose A5 or A6.';
  if (status !== 'Ready' && status !== 'Offline') return 'Choose Ready or Offline.';
  return null;
}
