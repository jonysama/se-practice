import { describe, expect, it } from 'vitest';
import { BOOKINGS, checkAvailability } from './availability';

const base = { start: '11:30', durationMinutes: '60', now: '09:00', roomBlocked: false };
const cases = [
  ['T1', {}, 'available'],
  ['T2', { start: '10:30' }, 'overlap'],
  ['T3', { roomBlocked: true }, 'room_blocked'],
  ['T4', { durationMinutes: '0' }, 'invalid_time'],
  ['T5', { durationMinutes: '121' }, 'too_long'],
  ['T6', { start: '08:00', durationMinutes: '30' }, 'past_time'],
  ['T7', { start: '13:00' }, 'available']
] as const;

describe('Week 12 common contract', () => {
  it.each(cases)('%s', (id, overrides, expected) => {
    const result = checkAvailability({ ...base, ...overrides });
    console.log(id, JSON.stringify(result));
    expect(result.reasonCode).toBe(expected);
    expect(result.isAvailable).toBe(expected === 'available');
    expect(result.message.length).toBeGreaterThan(0);
  });
  it('T8 preserves both bookings after the same seven checks', () => {
    const before = JSON.stringify(BOOKINGS);
    cases.forEach(([, overrides]) => checkAvailability({ ...base, ...overrides }));
    expect(BOOKINGS.map(b => [b.id, b.start, b.end])).toEqual([['B1', 600, 660], ['B2', 840, 900]]);
    expect(JSON.stringify(BOOKINGS)).toBe(before);
    console.log('T8 unchanged', JSON.stringify(BOOKINGS));
  });
  it.each(['abc', '-5', '<img src=x onerror=alert(1)>', '1.5', 'Infinity', ''])('rejects invalid duration %s', durationMinutes => {
    expect(checkAvailability({ ...base, durationMinutes }).reasonCode).toBe('invalid_time');
  });
  it('prioritizes invalid time, then past time, then length, then blocked', () => {
    expect(checkAvailability({ ...base, durationMinutes: '0', start: '08:00', roomBlocked: true }).reasonCode).toBe('invalid_time');
    expect(checkAvailability({ ...base, durationMinutes: '121', start: '08:00', roomBlocked: true }).reasonCode).toBe('past_time');
    expect(checkAvailability({ ...base, durationMinutes: '121', roomBlocked: true }).reasonCode).toBe('too_long');
    expect(checkAvailability({ ...base, start: '10:30', roomBlocked: true }).reasonCode).toBe('room_blocked');
    expect(checkAvailability({ ...base, start: '23:50', durationMinutes: '20' }).reasonCode).toBe('invalid_time');
    expect(checkAvailability({ ...base, start: '23:00' }).reasonCode).toBe('available');
  });
});

it('C3 gives actionable feedback for 121 minutes while C2 accepts 120', () => {
  const result = checkAvailability({ ...base, durationMinutes: '121' });
  expect(result.reasonCode).toBe('too_long');
  expect(result.isAvailable).toBe(false);
  expect(result.message).toBe('You requested 121 minutes. Choose 120 minutes or less.');
  expect(checkAvailability({ ...base, durationMinutes: '120' }).reasonCode).toBe('available');
});
