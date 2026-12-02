import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import type { CaseStudy } from '../../data/cases/types';
import { StepList } from './StepList';

const ease = [0.22, 1, 0.36, 1] as const;

/** Every workflow, one at a time: the list on the left, the chosen flow on the
 *  right — its trigger, its steps (person or automatic) and what it used to
 *  take. The right side keeps one height, so switching never moves the page. */
export default function Workflows({ flows }: { flows: CaseStudy['workflows'] }) {
  const [pick, setPick] = useState(0);
  const flow = flows[pick];
  const auto = (f: (typeof flows)[number]) => f.steps.filter((s) => s.by === 'system').length;

  return (
    <div className="cx-flows">
      <ol className="cx-flows-list">
        {flows.map((f, i) => (
          <li key={f.id}>
            <button type="button" aria-pressed={i === pick} onClick={() => setPick(i)}>
              <span className="cx-flows-no gx-tabular">{String(i + 1).padStart(2, '0')}</span>
              <span className="cx-flows-name">{f.name}</span>
              <span className="cx-flows-auto gx-tabular" title="Automatic steps">
                {auto(f)}/{f.steps.length}
              </span>
            </button>
          </li>
        ))}
      </ol>
      <div className="cx-flows-panel" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={flow.id}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -8 }}
            transition={{ duration: 0.25, ease }}
          >
            <p className="cx-kicker">When</p>
            <h3 className="cx-flows-trigger">{flow.trigger}</h3>
            <StepList steps={flow.steps} />
            <div className="cx-flows-was">
              <p className="cx-kicker">It used to be</p>
              <ul className="cx-removed">
                {flow.replaced.map((r) => (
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
