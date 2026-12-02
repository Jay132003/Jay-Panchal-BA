import { useRef, type CSSProperties } from 'react';
import { useInView } from 'motion/react';
import { cn } from '../../lib/utils';

/** The handwritten notes in the page margins (Jay, Nov 12 — after
 *  chanhdai.com's): two short lines in Caveat and a small hooked arrow, in
 *  the gutter beside the grid. Asides only: since Nov 24 (redesign step 4b)
 *  there are no "hover / tap / swipe / click" instructions. If a box needs
 *  one to make sense, fix the box. To add one: an entry here, then
 *  `<Doodle name="…" />` inside the `Row` it belongs to. */
const DOODLES = {
  me: { side: 'left', arrow: 'down', at: { top: -168 }, lines: ['hi, that’s me'] },
  // Work page
  outcomes: { side: 'left', arrow: 'down', at: { top: 38 }, lines: ['counted,', 'not guessed'] },
  // About page
  hinglish: { side: 'right', arrow: 'down', at: { top: 52 }, lines: ['Hinglish,', 'on purpose'] },
  always: { side: 'left', arrow: 'down', at: { top: 34 }, lines: ['every', 'single time'] },
  three: { side: 'right', arrow: 'down', at: { top: 22 }, lines: ['my whole job,', 'in three boxes'] },
  // Case studies
  green: { side: 'right', arrow: 'down', at: { top: 70 }, lines: ['green = nobody', 'lifts a finger'] },
} satisfies Record<
  string,
  { side: 'left' | 'right'; arrow: 'up' | 'down'; at: { top?: number; bottom?: number }; lines: string[] }
>;
export type DoodleName = keyof typeof DOODLES;

/** One margin note. Writes itself in the first time it is seen, then stays
 *  still. Decoration only: hidden from screen readers, never clickable, and
 *  only shown where the page has margins to write in (see `bento.css`). */
export function Doodle({ name, delay = 0 }: { name: DoodleName; delay?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-8% 0px' });
  const { side, arrow, lines } = DOODLES[name];
  const at: CSSProperties = DOODLES[name].at;

  return (
    <span
      ref={ref}
      className={cn('doodle', `doodle--${side}`, `doodle--${arrow}`, inView && 'is-in')}
      style={{ ...at, '--d': `${delay}s` } as CSSProperties}
      aria-hidden="true"
    >
      <span className="doodle-text">
        {lines.map((line) => (
          <span key={line}>{line}</span>
        ))}
      </span>
      {/* Drawn for the right margin, hooking down towards the page; CSS
          mirrors it for the left margin and flips it for "up". */}
      <svg width="26" height="30" viewBox="0 0 26 30">
        <path className="doodle-line" pathLength={1} d="M19 2C24 12 19 21 6 25" />
        <path className="doodle-head" pathLength={1} d="M6 25l8.6 1.6M6 25l6-6.4" />
      </svg>
    </span>
  );
}
