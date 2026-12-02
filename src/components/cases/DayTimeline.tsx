import { useState } from 'react';
import type { CaseStudy } from '../../data/cases/types';
import { cn } from '../../lib/utils';

const minutes = (t: string) => {
  const [h, m] = t.split(':').map(Number);
  return h * 60 + m;
};
const at = (t: string) => `${(minutes(t) / 1440) * 100}%`;

/** Midnight to midnight: what the platform does with nobody touching it. A
 *  24-hour rail with a marker per job (the live-location window is the soft
 *  band), and the jobs written out below. Hovering either side lights the
 *  other. */
export default function DayTimeline({ day }: { day: CaseStudy['day'] }) {
  const [hot, setHot] = useState<number | null>(null);
  const location = day.events.find((e) => e.kind === 'location');

  return (
    <div className="cx-day" onPointerLeave={() => setHot(null)}>
      <div className="cx-day-rail" aria-hidden="true">
        {location && <span className="cx-day-band" style={{ left: at(location.time), right: 0 }} />}
        {day.events.map((e, i) => (
          <span
            key={e.time}
            className={cn('cx-day-dot', hot === i && 'is-hot')}
            data-kind={e.kind}
            style={{ left: at(e.time) }}
            onPointerEnter={() => setHot(i)}
          />
        ))}
        {['00:00', '06:00', '12:00', '18:00', '24:00'].map((t) => (
          <span key={t} className="cx-day-tick" style={{ left: t === '24:00' ? '100%' : at(t) }}>
            {t}
          </span>
        ))}
      </div>
      <ol className="cx-day-list">
        {day.events.map((e, i) => (
          <li
            key={e.time}
            data-kind={e.kind}
            className={cn(hot === i && 'is-hot')}
            onPointerEnter={() => setHot(i)}
          >
            <time className="cx-day-time gx-tabular">{e.time}</time>
            <span className="cx-day-title">{e.title}</span>
            <span className="cx-day-text">{e.text}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
