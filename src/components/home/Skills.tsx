import { useEffect, useRef, type CSSProperties } from 'react';
import { useInView, useReducedMotion } from 'motion/react';
import { capabilities } from '../../data/portfolio';
import { Box } from './Bento';

const STAGES = ['Understand', 'Build', 'Land it'];
/** Seconds: when the beam reaches each stage. */
const stageAt = (i: number) => 0.25 + i * 0.75;
const GLYPHS = 'abcdefghijklmnopqrstuvwxyz/<>{}=+*#';

/** Text that decodes into place left to right, like the intro's name —
 *  written straight to the DOM so nothing re-renders per frame. */
function Scramble({ text, run, delay }: { text: string; run: boolean; delay: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const still = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || !run || still) return;
    let raf = 0;
    const dur = 420 + text.length * 14;
    const timer = window.setTimeout(() => {
      const t0 = performance.now();
      el.dataset.on = '';
      const tick = (now: number) => {
        const done = Math.floor(((now - t0) / dur) * text.length);
        el.textContent =
          text.slice(0, done) +
          [...text.slice(done)].map((c) => (c === ' ' ? ' ' : GLYPHS[(Math.random() * GLYPHS.length) | 0])).join('');
        if (done < text.length) raf = requestAnimationFrame(tick);
        else el.textContent = text;
      };
      raf = requestAnimationFrame(tick);
    }, delay * 1000);
    return () => {
      window.clearTimeout(timer);
      cancelAnimationFrame(raf);
    };
  }, [run]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <span ref={ref} className="hw-scramble" data-on={still ? '' : undefined} aria-label={text}>
      {text}
    </span>
  );
}

/** Row 6 — Skills as how Jay works: Understand → Build → Land it. Three big
 *  words on a rail, each with its title and every one of its skills listed
 *  underneath. Since Nov 24 (redesign step 5) nothing waits for a hover: the
 *  skills used to appear one stage at a time in a footer line ("Hover a stage
 *  to see its skills"). The rail draws in, each word decodes into place as the
 *  beam reaches it, then its list fades up. */
export default function Skills({ index = 7 }: { index?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <Box id="skills" index={index} label="Skills" aside={<span>How I work</span>} className="hw-skills">
      <div ref={ref} className="hw-pipe" data-run={inView || undefined}>
        <div className="hw-rail" aria-hidden="true">
          <i className="hw-rail-beam" />
          <i className="hw-rail-end" />
        </div>

        <ol className="hw-stages">
          {capabilities.map((g, i) => (
            <li key={g.title} className="hw-stage" style={{ '--at': `${stageAt(i)}s` } as CSSProperties}>
              <i className="hw-node" aria-hidden="true" />
              <span className="hw-stage-step">{String(i + 1).padStart(2, '0')}</span>
              <span className="hw-stage-word">
                <Scramble text={STAGES[i]} run={inView} delay={stageAt(i) + 0.05} />
              </span>
              <span className="hw-stage-title">{g.title}</span>
              <ul className="hw-skill-list">
                {g.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </Box>
  );
}
