import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import type { CaseStudy, MapNode } from '../../data/cases/types';
import { cn } from '../../lib/utils';
import { StepList } from './StepList';

const ease = [0.22, 1, 0.36, 1] as const;

/** The sales chain as one line of stops, with the visit's loops drawn above
 *  it. Pick a stop and the panel below says what sets it off, what happens
 *  (who does each step: a person, or the system), who hears about it and the
 *  manual work it removed. The panel keeps one height for every stop, so the
 *  page never jumps. */
export default function SystemMap({ map }: { map: CaseStudy['map'] }) {
  const { nodes, loops } = map;
  const [pick, setPick] = useState(nodes.find((n) => n.id === 'visit')?.id ?? nodes[0].id);
  const node = nodes.find((n) => n.id === pick) as MapNode;
  const cols = Math.max(...nodes.map((n) => n.col)) + 1;

  // Loops are drawn in real pixels (measured), so curves and arrowheads
  // never stretch with the box.
  const lineRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const el = lineRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setWidth(e.contentRect.width));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const colOf = (id: string) => nodes.find((n) => n.id === id)?.col ?? 0;
  const xOf = (col: number) => ((col + 0.5) / cols) * width;
  const H = 92;
  // Next-door loops stay low; longer ones arch high, so their labels never meet.
  const loopTop = (span: number) => (span <= 1 ? H - 34 : 14);

  return (
    <div className="cx-map">
      <div ref={lineRef} className="cx-map-line" style={{ '--cols': cols } as React.CSSProperties}>
        {width > 0 && (
          <svg className="cx-map-loops" width={width} height={H} aria-hidden="true">
            {loops.map((l, i) => {
              const x1 = xOf(colOf(l.from));
              const x2 = xOf(colOf(l.to));
              const span = Math.abs(colOf(l.from) - colOf(l.to));
              const top = loopTop(span);
              const d = `M${x1} ${H - 4} C${x1} ${top} ${x2} ${top} ${x2} ${H - 4}`;
              const on = l.from === pick || l.to === pick;
              const dir = x2 > x1 ? 1 : -1;
              return (
                <g key={i} className={cn('cx-loop', on && 'is-on')}>
                  <path d={d} />
                  <path className="cx-loop-head" d={`M${x2} ${H - 4}l${-4 * dir} -7M${x2} ${H - 4}l${5 * dir} -6`} />
                </g>
              );
            })}
          </svg>
        )}
        {width > 0 &&
          loops.map((l) => {
            const x = (xOf(colOf(l.from)) + xOf(colOf(l.to))) / 2;
            const span = Math.abs(colOf(l.from) - colOf(l.to));
            const top = loopTop(span);
            const apex = 0.25 * (H - 4) + 0.75 * top; // the curve's highest point
            return (
              <span
                key={l.label}
                className={cn('cx-loop-label', (l.from === pick || l.to === pick) && 'is-on')}
                style={{ left: x, top: apex - 9 }}
              >
                {l.label}
              </span>
            );
          })}

        <ol className="cx-map-nodes">
          {nodes.map((n) => (
            <li key={n.id} style={{ gridColumn: n.col + 1 }}>
              <button
                type="button"
                className="cx-node"
                aria-pressed={n.id === pick}
                onClick={() => setPick(n.id)}
              >
                <span className="cx-node-no">{String(n.col + 1).padStart(2, '0')}</span>
                <span className="cx-node-label">{n.label}</span>
                <span className="cx-node-sub">{n.sub}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>

      {/* Loops written out for small screens, where the arcs are hidden. */}
      <ul className="cx-map-loops-text">
        {loops.map((l) => (
          <li key={l.label}>
            <b>{nodes.find((n) => n.id === l.from)?.label}</b> → <b>{nodes.find((n) => n.id === l.to)?.label}</b>: {l.label}
          </li>
        ))}
      </ul>

      <div className="cx-map-panel" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={node.id}
            className="cx-map-panel-in"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25, ease }}
          >
            <div className="cx-map-col">
              <h3 className="cx-map-title">{node.label}</h3>
              <p className="cx-kicker">Sets it off</p>
              <p className="cx-map-text">{node.trigger}</p>
              <p className="cx-kicker">Who hears about it</p>
              <p className="cx-map-text">{node.told}</p>
            </div>
            <div className="cx-map-col">
              <p className="cx-kicker">What happens</p>
              <StepList steps={node.happens} compact />
            </div>
            <div className="cx-map-col">
              <p className="cx-kicker">Manual work removed</p>
              <ul className="cx-removed">
                {node.removed.map((r) => (
                  <li key={r}>
                    <s>{r}</s>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
