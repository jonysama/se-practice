import { describe, test, expect } from 'vitest';
import { canBook } from './booking';

describe('Refactored booking logic', () => {
  test('R3 AC1: canBook rejects a start time in the past', () => {
    expect(canBook({ start: 500, end: 600, now: 550, blocked: false, bookings: [] })).toBe(false);
  });

  test('R3 AC2: canBook rejects duration over 120 minutes', () => {
    expect(canBook({ start: 600, end: 730, now: 500, blocked: false, bookings: [] })).toBe(false);
  });
});