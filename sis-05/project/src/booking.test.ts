import { describe, test, expect } from 'vitest';
import { canBook, checkRoom } from './booking';
import { filterRooms } from './filter';
import type { Room } from './rooms';

const TEST_ROOMS: Room[] = [
  { id: 'r1', name: 'Test Room 1', capacity: 10, equipment: ['projector'], blocked: false, bookings: [{ start: 600, end: 660 }] },
  { id: 'r2', name: 'Test Room 2', capacity: 5, equipment: ['whiteboard'], blocked: false, bookings: [] },
  { id: 'r3', name: 'Test Room 3', capacity: 20, equipment: ['projector', 'whiteboard'], blocked: true, bookings: [] },
];

describe('booking rules AC1-AC5', () => {
  test('AC1: start equal to end is rejected', () => {
    expect(canBook({ start: 720, end: 720, now: 600, blocked: false, bookings: [] })).toBe(false);
  });
  test('AC1: start in the past is rejected', () => {
    expect(canBook({ start: 540, end: 600, now: 600, blocked: false, bookings: [] })).toBe(false);
  });
  test('AC2 B1: exactly 120 minutes is available', () => {
    expect(canBook({ start: 720, end: 840, now: 600, blocked: false, bookings: [] })).toBe(true);
  });
  test('AC2 B2: 121 minutes is rejected', () => {
    expect(canBook({ start: 720, end: 841, now: 600, blocked: false, bookings: [] })).toBe(false);
  });
  test('AC3: blocked room is rejected', () => {
    expect(canBook({ start: 720, end: 780, now: 600, blocked: true, bookings: [] })).toBe(false);
  });
  test('AC4 B3: touching an existing booking is available', () => {
    expect(canBook({ start: 660, end: 720, now: 600, blocked: false, bookings: [{ start: 600, end: 660 }] })).toBe(true);
  });
  test('AC4 B4: overlapping an existing booking is rejected', () => {
    expect(canBook({ start: 630, end: 720, now: 600, blocked: false, bookings: [{ start: 600, end: 660 }] })).toBe(false);
  });
  test('AC5: canBook does not mutate the bookings array', () => {
    const bookings = [{ start: 600, end: 660 }];
    const copy = JSON.parse(JSON.stringify(bookings));
    canBook({ start: 720, end: 780, now: 600, blocked: false, bookings });
    expect(bookings).toEqual(copy);
  });
});

describe('checkRoom F3, F5', () => {
  test('F3: checkRoom returns false for a blocked room', () => {
    expect(checkRoom(TEST_ROOMS, 'r3', { start: 720, end: 780, now: 600 })).toBe(false);
  });
  test('F5: checkRoom uses the chosen room bookings, not another room', () => {
    expect(checkRoom(TEST_ROOMS, 'r1', { start: 630, end: 720, now: 600 })).toBe(false);
    expect(checkRoom(TEST_ROOMS, 'r2', { start: 630, end: 720, now: 600 })).toBe(true);
  });
});

describe('integration', () => {
  test('INT: filterRooms result can be checked with checkRoom', () => {
    const filtered = filterRooms(TEST_ROOMS, { attendees: 8, equipment: ['projector'] });
    const r1 = filtered.find(r => r.id === 'r1');
    expect(r1).toBeDefined();
    expect(checkRoom(filtered, 'r1', { start: 720, end: 780, now: 600 })).toBe(true);
  });
});
