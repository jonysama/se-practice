import type { Room } from './rooms';

type CanBookArgs = { start: number; end: number; now: number; blocked: boolean; bookings: { start: number; end: number }[]; };

export function canBook({ start, end, now, blocked, bookings }: CanBookArgs): boolean {
  if (!Number.isInteger(now) || now < 0 || now >= 1440) return false;
  if (!(0 <= start && start < end && end <= 1440)) return false;
  if (start <= now) return false;
  if (end - start > 120) return false;
  if (blocked) return false;
  for (const b of bookings) {
    if (start < b.end && end > b.start) return false;
  }
  return true;
}

export function checkRoom(rooms: Room[], roomId: string, request: { start: number; end: number; now: number }): boolean {
  const room = rooms.find(r => r.id === roomId);
  if (!room) return false;
  return canBook({ start: request.start, end: request.end, now: request.now, blocked: room.blocked, bookings: room.bookings });
}
