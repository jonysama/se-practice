import { useState } from 'react';
import { BOOKINGS, checkAvailability } from './availability';
import type { AvailabilityResult } from './availability';

export default function App() {
  const [start, setStart] = useState('11:30');
  const [duration, setDuration] = useState('60');
  const [now, setNow] = useState('09:00');
  const [blocked, setBlocked] = useState(false);
  const [result, setResult] = useState<AvailabilityResult | null>(null);

  function reset() { setResult(null); }

  return (
    <main className="page">
      <header><span className="eyebrow">SMART CAMPUS · WEEK 12</span>
        <h1>Room A-101 availability</h1>
        <p>Check a fictional study room before planning your session.</p>
      </header>
      <form onSubmit={e => { e.preventDefault(); setResult(checkAvailability({ start, durationMinutes: duration, roomBlocked: blocked, now })); }}>
        <div className="row">
          <label htmlFor="start">Start (HH:MM)
            <input id="start" value={start} onChange={e => { setStart(e.target.value); reset(); }} placeholder="11:30" />
          </label>
          <label htmlFor="durationMinutes">Duration (minutes)
            <input id="durationMinutes" inputMode="numeric" value={duration} onChange={e => { setDuration(e.target.value); reset(); }} />
          </label>
          <label htmlFor="now">Current time (HH:MM)
            <input id="now" value={now} onChange={e => { setNow(e.target.value); reset(); }} />
          </label>
          <label className="inline" htmlFor="roomBlocked">
            <input id="roomBlocked" type="checkbox" checked={blocked} onChange={e => { setBlocked(e.target.checked); reset(); }} />
            Room blocked
          </label>
        </div>
        <button type="submit">Check availability</button>
      </form>
      {result && <section aria-label="Availability result" role="status" className={'result ' + (result.isAvailable ? 'available' : 'unavailable')}>
        <h2>{result.isAvailable ? 'Available' : 'Unavailable'}</h2>
        <p>isAvailable: <strong id="isAvailable">{String(result.isAvailable)}</strong></p>
        <p>reasonCode: <code id="reasonCode">{result.reasonCode}</code></p>
        <p id="message">{result.message}</p>
      </section>}
      <section aria-label="Existing bookings" className="bookings">
        <h2>Existing bookings</h2>
        <ul id="bookings">{BOOKINGS.map(b => <li key={b.id}><strong>{b.id}</strong> <span>{b.label}</span></li>)}</ul>
        <p className="muted">Read-only availability check. No reservation is created.</p>
      </section>
    </main>
  );
}
