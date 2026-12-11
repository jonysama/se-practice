import { availabilityReason } from './booking';
import type { ReasonCode } from './booking';
import { validateRequest } from './validation';
import type { AvailabilityInput } from './validation';

export const BOOKINGS = Object.freeze([
  Object.freeze({ id: 'B1', start: 600, end: 660, label: '10:00–11:00' }),
  Object.freeze({ id: 'B2', start: 840, end: 900, label: '14:00–15:00' })
]);

export interface AvailabilityResult {
  isAvailable: boolean;
  reasonCode: ReasonCode;
  message: string;
}

const messages: Record<Exclude<ReasonCode, 'too_long'>, string> = {
  invalid_time: 'Enter valid HH:MM times and a positive whole-minute duration ending by 24:00.',
  past_time: 'Choose a start time later than the current time.',
  room_blocked: 'Room A-101 is blocked.',
  overlap: 'The requested interval overlaps an existing booking.',
  available: 'Room A-101 is available for the requested interval.'
};

export function checkAvailability(input: AvailabilityInput): AvailabilityResult {
  const request = validateRequest(input);
  const reasonCode: ReasonCode = request === null ? 'invalid_time' :
    availabilityReason({ ...request, bookings: BOOKINGS.map(({ start, end }) => ({ start, end })) });
  const message = reasonCode === 'too_long'
    ? `You requested ${Number(input.durationMinutes)} minutes. Choose 120 minutes or less.`
    : messages[reasonCode];
  return { isAvailable: reasonCode === 'available', reasonCode, message };
}
