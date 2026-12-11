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

async function checkReason(input: ReturnType<typeof request>, reason: string, text: RegExp) {
  expect(input.reasonCode).toBe(reason);
  const result = await explainAvailability(input, mockAdapter);
  expect(result.source).toBe('generated');
  expect(result.explanation).toMatch(input.isAvailable ? /\bavailable\b/i : /\bunavailable\b/i);
  expect(result.explanation).toMatch(text);
}

test('E1 F1: adjacent available slot', async () => {
  await checkReason(request(), 'available', /\bavailable\b/i);
});

test('E2 F2: overlapping slot', async () => {
  await checkReason(request(630, 690), 'overlap', /overlap/i);
});

test('E3 F2: blocked room', async () => {
  await checkReason(request(660, 720, true), 'room_blocked', /block/i);
});

test('E4 F2: reversed interval', async () => {
  await checkReason(request(750, 720), 'invalid_time', /time|interval|end/i);
});

test('E5 F2: past start', async () => {
  await checkReason(request(480, 510), 'past_time', /past|future|start/i);
});

async function rejectLabel(roomLabel: string) {
  const adapter = vi.fn(mockAdapter);
  await expect(explainAvailability({ ...request(), roomLabel }, adapter)).rejects.toThrow();
  expect(adapter).not.toHaveBeenCalled();
}

test('E6 F3: blank room label', async () => {
  await rejectLabel('   ');
});

test('E7 F3: oversized room label', async () => {
  await rejectLabel('x'.repeat(500));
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

test('V1 F3: rejects a reversed interval reported as available before calling the adapter', async () => {
  const adapter = vi.fn(mockAdapter);
  await expect(explainAvailability({ ...request(), start: '12:30' }, adapter)).rejects.toThrow();
  expect(adapter).not.toHaveBeenCalled();
});

async function rejectReply(explanation: string) {
  const input = request(630, 690);
  const result = await explainAvailability(input, async () => ({ explanation }));
  expect(result).toEqual({ source: 'fallback',
    explanation: 'The room is unavailable because the request overlaps an existing booking.' });
  expect(input.isAvailable).toBe(false);
}

test('V2 F2: rejects a contradictory status', async () => {
  await rejectReply('The room is available.');
});

test('V2 F2: rejects an invented time', async () => {
  await rejectReply('The room is unavailable because another booking runs until 15:00.');
});
