import { useRef, useState } from 'react';
import { availabilityReason } from './booking';
import { explainAvailability, mockAdapter } from './explain';
import type { Adapter, ExplanationInput, ExplanationResult } from './explain';

type Interval = { start: number; end: number };
type Room = { id: string; name: string; blocked: boolean; bookings: Interval[] };

const ROOMS: Room[] = [
  { id: 'a101', name: 'Room A-101', blocked: false, bookings: [{ start: 600, end: 660 }] },
  { id: 'b204', name: 'Room B-204', blocked: false, bookings: [] },
];

const toMinutes = (value: string) => {
  const [h, m] = value.split(':').map(Number);
  return h * 60 + m;
};
const fmt = (m: number) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;

const failingAdapter: Adapter = async () => { throw new Error('Simulated API failure.'); };

export default function App() {
  const [roomId, setRoomId] = useState('a101');
  const [now, setNow] = useState('09:00');
  const [blocked, setBlocked] = useState(false);
  const [start, setStart] = useState('11:00');
  const [end, setEnd] = useState('12:00');
  const [endOfDay, setEndOfDay] = useState(false);
  const [result, setResult] = useState<ExplanationInput | null>(null);
  const [error, setError] = useState('');

  const [simulateFailure, setSimulateFailure] = useState(false);
  const [explanation, setExplanation] = useState<ExplanationResult | null>(null);
  const [loading, setLoading] = useState(false);
  const version = useRef(0);

  function clearExplanation() {
    version.current++;
    setExplanation(null);
    setLoading(false);
  }

  function invalidateCheck() {
    clearExplanation();
    setResult(null);
    setError('');
  }

  async function explain() {
    if (!result) return;
    const requestVersion = ++version.current;
    setExplanation(null);
    setLoading(true);
    try {
      const next = await explainAvailability(result, simulateFailure ? failingAdapter : mockAdapter);
      if (version.current === requestVersion) setExplanation(next);
    } catch {
      if (version.current === requestVersion) setError('Check the room and times before requesting an explanation.');
    } finally {
      if (version.current === requestVersion) setLoading(false);
    }
  }

  const room = ROOMS.find(r => r.id === roomId)!;

  function check() {
    invalidateCheck();
    if (!start || !now || (!end && !endOfDay)) {
      setError('Fill in the current time, the start and the end.');
      return;
    }
    const s = toMinutes(start);
    const e = endOfDay ? 1440 : toMinutes(end);
    const n = toMinutes(now);
    if (!(s < e)) {
      setError('The end time must be after the start time.');
    } else {
      setError('');
    }

    const reasonCode = availabilityReason({ start: s, end: e, now: n, blocked, bookings: room.bookings });
    setResult({ roomLabel: room.name, start, end: fmt(e), isAvailable: reasonCode === 'available', reasonCode });
  }

  return (
    <main className="page">
      <h1>Smart Campus Room Availability</h1>
      <div className="row" onChange={invalidateCheck}>
        <label>Room
          <select value={roomId} onChange={e => setRoomId(e.target.value)}>
            {ROOMS.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}
          </select>
        </label>
        <label>Current time<input type="time" value={now} onChange={e => setNow(e.target.value)} /></label>
        <label>Start<input type="time" value={start} onChange={e => setStart(e.target.value)} /></label>
        <label>End<input type="time" value={end} disabled={endOfDay} onChange={e => setEnd(e.target.value)} /></label>
        <label className="inline"><input type="checkbox" checked={endOfDay} onChange={e => setEndOfDay(e.target.checked)} /> Ends at 24:00</label>
        <label className="inline"><input type="checkbox" checked={blocked} onChange={e => setBlocked(e.target.checked)} /> Room blocked</label>
      </div>
      <button onClick={check}>Check availability</button>
      {error && <p className="error">{error}</p>}
      {result !== null && (
        <section aria-label="Availability result">
          <p className={`result ${result.isAvailable ? 'available' : 'unavailable'}`}>
            {result.isAvailable ? 'Available' : 'Unavailable'}
          </p>
          <label>
            <input type="checkbox" checked={simulateFailure} onChange={e => {
              setSimulateFailure(e.target.checked);
              clearExplanation();
            }} /> Simulate API failure
          </label>
          <div><button onClick={explain} disabled={loading}>Explain availability</button></div>
          <div role="status">
            {loading && <p>Preparing explanation…</p>}
            {explanation && <>
              <h2>{explanation.source === 'fallback' ? 'Fallback explanation' : 'Generated explanation (mock)'}</h2>
              <p>{explanation.explanation}</p>
            </>}
          </div>
        </section>
      )}
      <h2>Existing bookings</h2>
      <ul>{room.bookings.length ? room.bookings.map((b, i) => <li key={i}>{fmt(b.start)}–{fmt(b.end)}</li>) : <li>none</li>}</ul>
    </main>
  );
}