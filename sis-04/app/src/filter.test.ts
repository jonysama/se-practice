import { describe, test, expect } from 'vitest';
import { filterRooms } from './filter';
import type { Room } from './rooms';

const TEST_ROOMS: Room[] = [
  { id: 'r1', name: 'Test Room 1', capacity: 10, equipment: ['projector'], blocked: false, bookings: [] },
  { id: 'r2', name: 'Test Room 2', capacity: 5, equipment: ['whiteboard'], blocked: false, bookings: [] },
  { id: 'r3', name: 'Test Room 3', capacity: 20, equipment: ['projector', 'whiteboard'], blocked: true, bookings: [] },
];

describe('filterRooms F1, F2, F4', () => {
  test('F1: rooms with capacity below attendees are excluded', () => {
    const result = filterRooms(TEST_ROOMS, { attendees: 8, equipment: [] });
    expect(result.map(r => r.id)).not.toContain('r2');
    expect(result.map(r => r.id)).toContain('r1');
  });
  test('F2: room must have ALL selected equipment', () => {
    const result = filterRooms(TEST_ROOMS, { attendees: 1, equipment: ['projector', 'whiteboard'] });
    expect(result.map(r => r.id)).toEqual(['r3']);
  });
  test('F4: filterRooms returns empty when no rooms match', () => {
    expect(filterRooms(TEST_ROOMS, { attendees: 100, equipment: [] })).toEqual([]);
  });
  test('B5 F1: capacity exactly equal to attendees is included', () => {
    const result = filterRooms(TEST_ROOMS, { attendees: 10, equipment: [] });
    expect(result.map(r => r.id)).toContain('r1');
  });
  test('B6 F1: capacity one below attendees is excluded', () => {
    const result = filterRooms(TEST_ROOMS, { attendees: 11, equipment: [] });
    expect(result.map(r => r.id)).not.toContain('r1');
  });
});
