import { useEffect, useRef, useState, type CSSProperties, type ReactNode, type RefObject } from 'react';
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'motion/react';

// "Coming soon" stand-ins for the case study, gallery and inspirations boxes and
// their pages (Oct 25). Each one hints at what's coming instead of sitting
// empty: the case study keeps rearranging its research, the gallery's frames are
// still developing, and the inspirations' cards keep shuffling with blanks where the
// faces, names and stories will go.

const ease = [0.22, 1, 0.36, 1] as const;

/** A small "● Coming soon" tag; the dot breathes. */
export function SoonBadge({ children = 'Coming soon', tone }: { children?: ReactNode; tone?: 'red' }) {
  return (
    <span className="soon-badge" data-tone={tone}>
      <span className="soon-dot" aria-hidden="true" />
      {children}
    </span>
  );
}

/** Runs only while the element is on screen and motion is allowed. */
function useTicker(ref: RefObject<Element | null>, ms: number) {
  const reduce = useReducedMotion();
  const inView = useInView(ref, { margin: '-80px' });
  const [tick, setTick] = useState(0);
  useEffect(() => {
    if (reduce || !inView) return;
    const id = window.setInterval(() => setTick((t) => t + 1), ms);
    return () => window.clearInterval(id);
  }, [reduce, inView, ms]);
  return tick;
}

/* ── Gallery: frames still developing ─────────────────────────── */

/** Frame shapes per column (true = landscape), and how far each column travels. */
const REEL: { wide: boolean[]; range: [number, number] }[] = [
  { wide: [false, true, false, false, true, false, true, false], range: [-40, -420] },
  { wide: [true, false, false, true, false, false, true, false], range: [-520, -120] },
  { wide: [false, false, true, false, true, false, false, true], range: [-20, -560] },
];

export function DevelopingReel({ height = 600 }: { height?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const glide = useSpring(scrollYProgress, { stiffness: 80, damping: 22, mass: 0.5 });

  return (
    <div ref={ref} className="gl-stage soon-reel" style={{ height }}>
      {REEL.map((col, c) => (
        <FrameColumn key={c} wide={col.wide} range={col.range} progress={glide} still={!!reduce} offset={c} />
      ))}
      <div className="soon-veil">
        <SoonBadge tone="red">Developing · coming soon</SoonBadge>
        <p>Photos I've taken are still in the darkroom.</p>
      </div>
    </div>
  );
}

function FrameColumn({
  wide,
  range,
  progress,
  still,
  offset,
}: {
  wide: boolean[];
  range: [number, number];
  progress: MotionValue<number>;
  still: boolean;
  offset: number;
}) {
  const y = useTransform(progress, [0, 1], range);
  return (
    <motion.div className="gl-col" style={{ y: still ? (range[0] + range[1]) / 2 : y }} aria-hidden="true">
      {wide.map((w, i) => (
        <span
          key={i}
          className="soon-frame"
          data-wide={w || undefined}
          style={{ '--d': `${((i * 3 + offset * 5) % 11) * -0.7}s`, '--k': (i + offset) % 4 } as CSSProperties}
        >
          <span className="soon-frame-no">{String(offset * wide.length + i + 1).padStart(2, '0')}</span>
        </span>
      ))}
    </motion.div>
  );
}

/* ── Inspirations: a deck of cards still waiting for faces ─────── */

const DECK = 4;
const TILTS = [0, -6, 5, -3];

export function CardDeck({ height = 300 }: { height?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const tick = useTicker(ref, 2800);

  return (
    <div ref={ref} className="soon-deck" style={{ height }}>
      {Array.from({ length: DECK }, (_, card) => {
        // Position in the pile: 0 is on top; every tick the top card goes to the back.
        const pos = (card - (tick % DECK) + DECK) % DECK;
        const wasTop = !reduce && tick > 0 && pos === DECK - 1;
        return (
          <motion.div
            key={card}
            className="soon-card"
            initial={false}
            animate={{
              x: wasTop ? [0, 150, 0] : 0,
              y: pos * 7,
              rotate: wasTop ? [0, 14, TILTS[pos]] : TILTS[pos],
              scale: 1 - pos * 0.04,
              zIndex: wasTop ? [DECK + 1, DECK + 1, 0] : DECK - pos,
            }}
            transition={{ duration: reduce ? 0 : wasTop ? 1 : 0.6, ease, times: wasTop ? [0, 0.45, 1] : undefined }}
            aria-hidden="true"
          >
            <span className="soon-card-photo">?</span>
            <span className="soon-card-lines">
              <span className="soon-line soon-line--name" />
              <span className="soon-line" />
              <span className="soon-line soon-line--short" />
              <span className="soon-card-handle">@coming.soon</span>
            </span>
          </motion.div>
        );
      })}
    </div>
  );
}
