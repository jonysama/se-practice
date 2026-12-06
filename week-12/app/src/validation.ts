export interface AvailabilityInput {
  start: string;
  durationMinutes: string | number;
  roomBlocked: boolean;
  now: string;
}

export function clockMinutes(value: string): number | null {
  if (typeof value !== 'string' || !/^(?:[01][0-9]|2[0-3]):[0-5][0-9]$/.test(value)) return null;
  const [hours, minutes] = value.split(':').map(Number);
  return hours * 60 + minutes;
}

export function validateRequest(input: AvailabilityInput) {
  const start = clockMinutes(input.start);
  const now = clockMinutes(input.now);
  const duration = typeof input.durationMinutes === 'number' ? input.durationMinutes :
    typeof input.durationMinutes === 'string' && /^[0-9]+$/.test(input.durationMinutes) ? Number(input.durationMinutes) : NaN;
  if (start === null || now === null || !Number.isSafeInteger(duration) || duration <= 0 ||
      start + duration > 1440 || typeof input.roomBlocked !== 'boolean') return null;
  return { start, now, end: start + duration, blocked: input.roomBlocked };
}
