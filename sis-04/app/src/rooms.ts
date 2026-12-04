export type Room = { id: string; name: string; capacity: number; equipment: string[]; blocked: boolean; bookings: { start: number; end: number }[]; };
export const ROOMS: Room[] = [
  { id: 'a101', name: 'A-101 Lecture Hall', capacity: 30, equipment: ['projector', 'whiteboard', 'video-conference'], blocked: false, bookings: [{ start: 600, end: 660 }] },
  { id: 'b204', name: 'B-204 Seminar Room', capacity: 12, equipment: ['projector', 'whiteboard'], blocked: false, bookings: [{ start: 720, end: 780 }] },
  { id: 'c305', name: 'C-305 Lab', capacity: 20, equipment: ['projector', 'smartboard'], blocked: false, bookings: [] },
  { id: 'd406', name: 'D-406 Meeting Room', capacity: 6, equipment: ['whiteboard'], blocked: true, bookings: [{ start: 540, end: 600 }] },
  { id: 'e507', name: 'E-507 Auditorium', capacity: 50, equipment: ['projector', 'whiteboard', 'video-conference', 'smartboard'], blocked: false, bookings: [{ start: 780, end: 840 }] },
];
