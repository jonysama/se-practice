import { test } from 'node:test';
import assert from 'node:assert/strict';
import { canBook, checkRoom } from '../src/booking.ts';
import { filterRooms } from '../src/filter.ts';

const rooms = [
  { id: 'a', name: 'A', capacity: 10, equipment: ['projector'], blocked: false, bookings: [{ start: 600, end: 660 }] },
  { id: 'b', name: 'B', capacity: 5, equipment: ['whiteboard'], blocked: false, bookings: [] },
  { id: 'c', name: 'C', capacity: 20, equipment: ['projector', 'whiteboard'], blocked: true, bookings: [] }
];
const request = { start: 720, end: 780, now: 600, blocked: false, bookings: [] };

test('AC1: valid interval and duration boundaries', () => {
  assert.equal(canBook(request), true);
  assert.equal(canBook({ ...request, start: 600 }), false);
  assert.equal(canBook({ ...request, end: 720 }), false);
  assert.equal(canBook({ ...request, end: 840 }), true);
  assert.equal(canBook({ ...request, end: 841 }), false);
});
test('AC2: blocked and overlapping rooms are unavailable; touching is allowed', () => {
  assert.equal(canBook({ ...request, blocked: true }), false);
  assert.equal(canBook({ ...request, bookings: [{ start: 700, end: 730 }] }), false);
  assert.equal(canBook({ ...request, bookings: [{ start: 660, end: 720 }] }), true);
});
test('AC3: capacity and all required equipment', () => {
  assert.deepEqual(filterRooms(rooms, { attendees: 10, equipment: ['projector'] }).map(r => r.id), ['a', 'c']);
  assert.deepEqual(filterRooms(rooms, { attendees: 1, equipment: ['projector', 'whiteboard'] }).map(r => r.id), ['c']);
  assert.deepEqual(filterRooms(rooms, { attendees: 100, equipment: [] }), []);
});
test('AC4: selected room and input preservation', () => {
  const before = structuredClone(rooms);
  assert.equal(checkRoom(rooms, 'a', { start: 630, end: 690, now: 600 }), false);
  assert.equal(checkRoom(rooms, 'b', { start: 630, end: 690, now: 600 }), true);
  assert.equal(checkRoom(rooms, 'missing', request), false);
  assert.deepEqual(rooms, before);
});

test('test_R1_invalid_current_time', () => {
  for (const now of [NaN, -1, -Infinity, 600.5]) {
    assert.equal(canBook({ ...request, now }), false, `now=${now}`);
  }
  assert.equal(canBook({ ...request, now: 0 }), true);
});

test('test_R2_invalid_attendee_count', () => {
  for (const attendees of [0, -1, NaN, 1.5, Infinity]) {
    assert.deepEqual(filterRooms(rooms, { attendees, equipment: [] }), [], `attendees=${attendees}`);
  }
  assert.equal(filterRooms(rooms, { attendees: 1, equipment: [] }).length, 3);
});
