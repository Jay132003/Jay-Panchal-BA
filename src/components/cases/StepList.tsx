import { User, Zap } from 'lucide-react';
import type { Step } from '../../data/cases/types';
import { cn } from '../../lib/utils';

/** A step chain. Steps a person takes get an outline marker; steps the system
 *  takes on its own are green with a bolt — the automation is visible at a
 *  glance. */
export function StepList({ steps, compact }: { steps: Step[]; compact?: boolean }) {
  return (
    <ol className={cn('cx-steps', compact && 'cx-steps--compact')}>
      {steps.map((s, i) => (
        <li key={i} data-by={s.by}>
          <span className="cx-step-mark" aria-hidden="true">
            {s.by === 'system' ? <Zap /> : <User />}
          </span>
          <span className="cx-step-text">
            {s.text}
            <span className="sr-only">{s.by === 'system' ? ' (automatic)' : ' (done by a person)'}</span>
          </span>
        </li>
      ))}
    </ol>
  );
}

/** The legend for StepList. */
export function StepKey() {
  return (
    <span className="cx-key" aria-hidden="true">
      <span data-by="person">
        <User /> Person
      </span>
      <span data-by="system">
        <Zap /> Automatic
      </span>
    </span>
  );
}
