import { afterEach, expect, test, vi } from 'vitest';
import { availabilityReason, canBook } from './booking';
import { explainAvailability, mockAdapter } from './explain';

const format = (minutes: number) =>
  [Math.floor(minutes / 60), minutes % 60].map(n => String(n).padStart(2, '0')).join(':');

function request(start = 660, end = 720, blocked = false) {
  const args = { start, end, now: 540, blocked, bookings: [{ start: 600, end: 660 }] };
  return { roomLabel: 'Room A-101', start: format(start), end: format(end),
    isAvailable: canBook(args), reasonCode: availabilityReason(args) };
}

afterEach(() => vi.useRealTimers());

test.each([
  ['E1 F1: adjacent available slot', request(), 'available', /\bavailable\b/i],
  ['E2 F2: overlapping slot', request(630, 690), 'overlap', /overlap/i],
  ['E3 F2: blocked room', request(660, 720, true), 'room_blocked', /block/i],
  ['E4 F2: reversed interval', request(750, 720), 'invalid_time', /time|interval|end/i],
  ['E5 F2: past start', request(480, 510), 'past_time', /past|future|start/i],
] as const)('%s', async (_, input, reason, text) => {
  expect(input.reasonCode).toBe(reason);
  const result = await explainAvailability(input, mockAdapter);
  expect(result.source).toBe('generated');
  expect(result.explanation).toMatch(input.isAvailable ? /\bavailable\b/i : /\bunavailable\b/i);
  expect(result.explanation).toMatch(text);
});

test.each([
  ['E6 F3: blank room label', '   '],
  ['E7 F3: oversized room label', 'x'.repeat(500)],
])('%s', async (_, roomLabel) => {
  const adapter = vi.fn(mockAdapter);
  await expect(explainAvailability({ ...request(), roomLabel }, adapter)).rejects.toThrow();
  expect(adapter).not.toHaveBeenCalled();
});

test('E8 F4: hanging adapter times out', async () => {
  vi.useFakeTimers();
  const result = explainAvailability(request(), () => new Promise(() => {}), 30);
  await vi.advanceTimersByTimeAsync(30);
  expect(await result).toMatchObject({ source: 'fallback', explanation: expect.stringMatching(/\bavailable\b/i) });
});

test('E9 F4: thrown error uses the overlap fallback', async () => {
  const result = await explainAvailability(request(630, 690), async () => { throw Error('offline'); });
  expect(result.source).toBe('fallback');
  expect(result.explanation).toMatch(/overlap/i);
});

test('F3 rejects a reversed interval reported as available before calling the adapter', async () => {
  const adapter = vi.fn(mockAdapter);
  await expect(explainAvailability({ ...request(), start: '12:30' }, adapter)).rejects.toThrow();
  expect(adapter).not.toHaveBeenCalled();
});

test.each([
  'The room is available.',
  'The room is unavailable because another booking runs until 15:00.',
])('F2 discards unsupported output: %s', async explanation => {
  const input = request(630, 690);
  const result = await explainAvailability(input, async () => ({ explanation }));
  expect(result).toEqual({ source: 'fallback',
    explanation: 'The room is unavailable because the request overlaps an existing booking.' });
  expect(input.isAvailable).toBe(false);
});
