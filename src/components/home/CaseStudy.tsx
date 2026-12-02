import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from 'react';
import { animate, useInView, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { CASES } from '../../data/cases';
import { Box } from './Bento';

/** Where the "before" scraps lie on the board: x %, y %, tilt in degrees. */
const SCRAPS: [number, number, number][] = [
  [6, 16, -6],
  [46, 10, 4],
  [20, 44, -3],
  [44, 46, 6],
  [8, 76, 3],
  [46, 80, -5],
];
/** The tangle drawn between scraps — deliberately out of order. */
const TANGLE = [0, 3, 1, 4, 2, 5, 0];

/** The board's two sides, from the first client (Esprit): the real "before"
 *  lines from the case, and the one flow the app now runs — lead to order. */
const BEFORE = CASES[0].beforeAfter.map((p) => p.before).slice(0, SCRAPS.length);
const AFTER = ['Lead', 'Visit', 'Quote', 'Approval', 'Order'];

/** Box 8 — Case studies. The headline, one short line and the door on the
 *  left; on the right the before/after board (restored Nov 24): drag the
 *  handle (or use ← →) to wipe from how the work was really done to the flow
 *  it became. Fixed height, so nothing moves the grid. */
export default function CaseStudies({ index = 8 }: { index?: number }) {
  const count = CASES.length;

  return (
    <Box
      index={index}
      label="Case studies"
      aside={
        <span>
          {count} {count === 1 ? 'client' : 'clients'}
          <span className="ct-more"> · more being written</span>
        </span>
      }
      className="bx-cases"
    >
      <div className="ct">
        <div className="ct-story">
          <h3 className="ct-title">How messy operations become systems that run themselves.</h3>
          <p className="ct-text">Real client projects, told in plain words.</p>
          <a href="#case-studies" className="ct-cta">
            View case studies <ArrowRight aria-hidden="true" />
          </a>
        </div>
        <BeforeAfter />
      </div>
    </Box>
  );
}

/** The board: "before" scraps underneath, the "after" flow wiped over them. */
function BeforeAfter() {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState(50);
  const touched = useRef(false);
  const dragging = useRef(false);
  const inView = useInView(ref, { once: true, margin: '-25% 0px' });
  const still = useReducedMotion();

  // The first time it shows, the handle sweeps once so people see it moves.
  useEffect(() => {
    if (!inView || still) return;
    const run = animate(50, [50, 80, 22, 50], {
      duration: 2.8,
      delay: 0.4,
      ease: 'easeInOut',
      onUpdate: (v) => {
        if (!touched.current) setPos(v);
      },
    });
    return () => run.stop();
  }, [inView, still]);

  const at = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    setPos(Math.min(Math.max(((e.clientX - r.left) / r.width) * 100, 0), 100));
  };
  const onKey = (e: KeyboardEvent) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    e.preventDefault();
    touched.current = true;
    setPos((p) => Math.min(Math.max(p + (e.key === 'ArrowRight' ? 5 : -5), 0), 100));
  };

  return (
    <div
      ref={ref}
      className="ba"
      onPointerDown={(e) => {
        touched.current = true;
        dragging.current = true;
        e.currentTarget.setPointerCapture(e.pointerId);
        at(e);
      }}
      onPointerMove={(e) => {
        if (dragging.current) at(e);
      }}
      onPointerUp={() => (dragging.current = false)}
      onPointerCancel={() => (dragging.current = false)}
    >
      {/* Before: scraps of the real process, tangled */}
      <div className="ba-before" role="img" aria-label={`Before: ${BEFORE.join(', ')}`}>
        <svg className="ba-tangle" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          {TANGLE.slice(0, -1).map((from, i) => {
            const to = TANGLE[i + 1];
            if (from >= BEFORE.length || to >= BEFORE.length) return null;
            const [x1, y1] = SCRAPS[from];
            const [x2, y2] = SCRAPS[to];
            const cx = (x1 + x2) / 2 + (i % 2 ? 18 : -14);
            const cy = (y1 + y2) / 2 + (i % 2 ? -16 : 12);
            return <path key={i} d={`M${x1 + 12} ${y1 + 5} Q${cx} ${cy} ${x2 + 12} ${y2 + 5}`} />;
          })}
        </svg>
        {BEFORE.map((text, i) => {
          const [x, y, r] = SCRAPS[i];
          return (
            <span key={text} className="ba-scrap" style={{ left: `${x}%`, top: `${y}%`, rotate: `${r}deg` }}>
              {text}
            </span>
          );
        })}
        <span className="ba-tag">Before</span>
      </div>

      {/* After: the same work as one calm flow */}
      <div className="ba-after" role="img" style={{ clipPath: `inset(0 0 0 ${pos}%)` }} aria-label={`After: ${AFTER.join(' → ')}`}>
        <ol className="ba-flow">
          {AFTER.map((step, i) => (
            <li key={step} style={{ '--i': i } as CSSProperties}>
              <span className="ba-node">
                {i === AFTER.length - 1 && (
                  <svg viewBox="0 0 12 12" aria-hidden="true">
                    <path d="M2.2 6.4 4.9 9.1 9.8 3.2" />
                  </svg>
                )}
                {step}
              </span>
            </li>
          ))}
        </ol>
        <span className="ba-tag ba-tag--after">After</span>
      </div>

      <div
        className="ba-handle"
        style={{ left: `${pos}%` }}
        role="slider"
        tabIndex={0}
        aria-label="Before and after"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(pos)}
        onKeyDown={onKey}
      >
        <span className="ba-knob" aria-hidden="true">
          <svg viewBox="0 0 16 16">
            <path d="M6 4 2 8l4 4M10 4l4 4-4 4" />
          </svg>
        </span>
      </div>
    </div>
  );
}

/** "View all →" in a box's label row. */
export function ViewAll({ href }: { href: string }) {
  return (
    <a href={href} className="bx-aside-link">
      View all <ArrowRight aria-hidden="true" />
    </a>
  );
}
