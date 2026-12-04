import { useState } from 'react';
import { ROOMS } from './rooms';
import { filterRooms } from './filter';
import { checkRoom } from './booking';

const ALL_EQUIPMENT = ['projector', 'whiteboard', 'video-conference', 'smartboard'];

const toMinutes = (value: string) => {
  const [h, m] = value.split(':').map(Number);
  return h * 60 + m;
};

const fmt = (m: number) =>
  String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0');

export default function App() {
  const [attendees, setAttendees] = useState(1);
  const [equipment, setEquipment] = useState<string[]>([]);
  const [roomId, setRoomId] = useState('');
  const [now, setNow] = useState('09:00');
  const [start, setStart] = useState('11:00');
  const [end, setEnd] = useState('12:00');
  const [endOfDay, setEndOfDay] = useState(false);
  const [result, setResult] = useState<boolean | null>(null);
  const [error, setError] = useState('');

  const filtered = filterRooms(ROOMS, { attendees, equipment });
  const room = filtered.find(r => r.id === roomId);

  function toggleEquipment(eq: string) {
    setEquipment(prev => prev.includes(eq) ? prev.filter(e => e !== eq) : [...prev, eq]);
    setResult(null);
  }

  function check() {
    setResult(null);
    setError('');
    if (!roomId) { setError('Select a room first.'); return; }
    if (!start || !now || (!end && !endOfDay)) { setError('Fill in the current time, the start and the end.'); return; }
    const s = toMinutes(start);
    const e = endOfDay ? 1440 : toMinutes(end);
    const n = toMinutes(now);
    if (!(s < e)) { setError('The end time must be after the start time.'); return; }
    setResult(checkRoom(ROOMS, roomId, { start: s, end: e, now: n }));
  }

  return (
    <main className='page'>
      <h1>Smart Campus Room Availability</h1>
      <section>
        <h2>Filter rooms</h2>
        <div className='row'>
          <label>Attendees
            <input type='number' min={1} value={attendees} onChange={e => { setAttendees(Number(e.target.value) || 0); setResult(null); }} />
          </label>
        </div>
        <div className='equipment'>
          {ALL_EQUIPMENT.map(eq => (
            <label key={eq} className='inline'>
              <input type='checkbox' checked={equipment.includes(eq)} onChange={() => toggleEquipment(eq)} /> {eq}
            </label>
          ))}
        </div>
      </section>
      <section>
        <h2>Rooms ({filtered.length})</h2>
        {filtered.length === 0 ? (
          <p className='empty'>No rooms match your criteria. Try fewer attendees or less equipment.</p>
        ) : (
          <ul className='rooms'>
            {filtered.map(r => (
              <li key={r.id} className={r.id === roomId ? 'selected' : ''}>
                <button type='button' onClick={() => { setRoomId(r.id); setResult(null); }}>
                  {r.name} - {r.capacity} seats - {r.equipment.join(', ') || 'no equipment'}
                  {r.blocked && <span className='blocked'> (blocked)</span>}
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
      {room && (
        <section>
          <h2>Check {room.name}</h2>
          <div className='row'>
            <label>Current time<input type='time' value={now} onChange={e => setNow(e.target.value)} /></label>
            <label>Start<input type='time' value={start} onChange={e => setStart(e.target.value)} /></label>
            <label>End<input type='time' value={end} disabled={endOfDay} onChange={e => setEnd(e.target.value)} /></label>
            <label className='inline'><input type='checkbox' checked={endOfDay} onChange={e => setEndOfDay(e.target.checked)} /> Ends at 24:00</label>
          </div>
          <button onClick={check}>Check availability</button>
          {error && <p className='error'>{error}</p>}
          {result !== null && (<p className={'result ' + (result ? 'available' : 'unavailable')}>{result ? 'Available' : 'Unavailable'}</p>)}
          <h3>Existing bookings</h3>
          <ul>{room.bookings.length ? room.bookings.map((b, i) => <li key={i}>{fmt(b.start)}-{fmt(b.end)}</li>) : <li>none</li>}</ul>
        </section>
      )}
    </main>
  );
}
