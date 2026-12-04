import type { Room } from './rooms';

export function filterRooms(rooms: Room[], criteria: { attendees: number; equipment: string[] }): Room[] {
  return rooms.filter(room => {
    if (room.capacity < criteria.attendees) return false;
    for (const eq of criteria.equipment) {
      if (!room.equipment.includes(eq)) return false;
    }
    return true;
  });
}
