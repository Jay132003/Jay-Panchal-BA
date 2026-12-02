import { useEffect, useState } from 'react';
import { ArrowUpRight, ImageIcon } from 'lucide-react';
import { CASES, caseHref, type CaseStudy } from '../../data/cases';
import { Bento, Box, Row } from '../home/Bento';
import { Odometer } from '../home/Impact';
import NextPage from '../home/NextPage';
import SignOff from '../home/SignOff';
import { SoonBadge } from '../home/Soon';
import { Doodle } from '../home/Doodle';
import { cn } from '../../lib/utils';
import DayTimeline from './DayTimeline';
import { StepKey } from './StepList';
import SystemMap from './SystemMap';
import Workflows from './Workflows';
import { Mockup } from './Mockups';

/** Sections listed in the margin contents, in page order. */
const TOC = [
  ['cx-brief', 'The brief'],
  ['cx-approach', 'How I approached it'],
  ['cx-map', 'The system map'],
  ['cx-flows', 'Workflows'],
  ['cx-day', 'A day in the system'],
  ['cx-before', 'Before → after'],
  ['cx-inside', 'What’s inside'],
  ['cx-after', 'After go-live'],
  ['cx-measure', 'Measuring it'],
] as const;

/** Margin contents (wide screens only): where you are, and a jump to anywhere. */
function Contents() {
  const [on, setOn] = useState<string>(TOC[0][0]);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const els = TOC.map(([id]) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (vis[0]) setOn(vis[0].target.id);
      },
      { rootMargin: '-20% 0px -60% 0px' },
    );
    els.forEach((el) => io.observe(el));
    const onScroll = () => setShown(window.scrollY > 520);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <nav className={cn('cx-toc', shown && 'is-shown')} aria-label="On this page">
      <p className="cx-toc-head">On this page</p>
      <ol>
        {TOC.map(([id, label]) => (
          <li key={id}>
            <a
              href={`#${id}`}
              aria-current={on === id ? 'true' : undefined}
              onClick={(e) => {
                // Hash routing: scroll without changing the page's hash.
                e.preventDefault();
                document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
            >
              {label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** One client's full case study (Nov 12), on the bento grid. Everything on it
 *  comes from the client's data file in src/data/cases. */
export default function CaseDetail({ study }: { study: CaseStudy }) {
  const c = study;
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const t = window.setTimeout(() => setReady(true), 60);
    return () => window.clearTimeout(t);
  }, []);

  let n = 0;
  const next = () => (n += 1);
  const others = CASES.filter((x) => x.slug !== c.slug);
  const autoSteps = c.workflows.reduce((a, f) => a + f.steps.filter((s) => s.by === 'system').length, 0);
  const allSteps = c.workflows.reduce((a, f) => a + f.steps.length, 0);

  return (
    <div className="bx-page cx-page">
      <Contents />
      <Bento ready={ready} delay={0.05}>
        {/* Hero */}
        <Row>
          <Box
            index={next()}
            label="Case study"
            aside={
              c.site ? (
                <a className="bx-aside-link" href={`https://${c.site}`} target="_blank" rel="noreferrer">
                  {c.site} <ArrowUpRight aria-hidden="true" />
                </a>
              ) : undefined
            }
            ready={ready}
            delay={0.2}
            className="bx-page-hero cx-hero"
          >
            <nav className="cx-crumbs" aria-label="Breadcrumb">
              <a href="#case-studies">Case studies</a>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{c.short}</span>
            </nav>
            <h1 className="bx-page-title cx-title">{c.title}</h1>
            <p className="bx-page-intro">{c.summary}</p>
            <dl className="cx-meta">
              {c.meta.map((m) => (
                <div key={m.label}>
                  <dt>{m.label}</dt>
                  <dd>
                    {m.label === 'Status' && <span className="cx-live" aria-hidden="true" />}
                    {m.value}
                  </dd>
                </div>
              ))}
            </dl>
          </Box>
        </Row>

        {/* Scale */}
        <Row cols={`repeat(${c.scale.length}, minmax(0, 1fr))`} className="cx-scale">
          {c.scale.map((s, i) => (
            <Box key={s.label} index={next()} label={s.label} ready={ready} delay={0.35 + i * 0.06}>
              <Odometer value={s.value} start={ready} delay={0.6 + i * 0.1} />
              {s.note && <span className="cx-scale-note">{s.note}</span>}
            </Box>
          ))}
        </Row>

        {/* Brief | problems */}
        <Row cols="2fr 3fr" className="cx-section">
          <Box id="cx-brief" index={next()} label="The brief" className="cx-brief">
            <h2 className="cx-h2">{c.brief.heading}</h2>
            <p className="cx-body">{c.brief.text}</p>
            <dl className="cx-facts">
              {c.brief.facts.map((f) => (
                <div key={f.label}>
                  <dt>{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
          </Box>
          <Box index={next()} label="What was hurting" aside={<span>{c.problems.length} hand-offs</span>}>
            <ol className="cx-problems">
              {c.problems.map((p) => (
                <li key={p.area}>
                  <span className="cx-tag">{p.area}</span>
                  <span>{p.text}</span>
                </li>
              ))}
            </ol>
          </Box>
        </Row>

        {/* Approach */}
        <Row>
          <Box id="cx-approach" index={next()} label="How I approached it">
            <ol className="cx-approach">
              {c.approach.map((a, i) => (
                <li key={a.title}>
                  <span className="cx-approach-no gx-tabular">{String(i + 1).padStart(2, '0')}</span>
                  <span className="cx-approach-title">{a.title}</span>
                  <span className="cx-approach-text">{a.text}</span>
                </li>
              ))}
            </ol>
          </Box>
        </Row>

        {/* Decisions */}
        <Row>
          <Box index={next()} label="Design decisions" aside={<span>The calls that shaped it</span>}>
            <ol className="cx-decisions">
              {c.decisions.map((d) => (
                <li key={d.title}>
                  <span className="cx-decision-title">{d.title}</span>
                  <span className="cx-decision-why">{d.why}</span>
                </li>
              ))}
            </ol>
          </Box>
        </Row>

        {/* System map */}
        <Row>
          <Box id="cx-map" index={next()} label="The system map" aside={<StepKey />} className="cx-map-box">
            <p className="cx-lede">{c.map.intro}</p>
            <SystemMap map={c.map} />
          </Box>
        </Row>

        {/* Workflows */}
        <Row>
          <Box
            id="cx-flows"
            index={next()}
            label="Workflows"
            aside={
              <span>
                {autoSteps} of {allSteps} steps automatic
              </span>
            }
          >
            <Workflows flows={c.workflows} />
          </Box>
          <Doodle name="green" />
        </Row>

        {/* A day in the system */}
        <Row>
          <Box id="cx-day" index={next()} label="A day in the system" aside={<span>Midnight to midnight</span>}>
            <p className="cx-lede">{c.day.intro}</p>
            <DayTimeline day={c.day} />
          </Box>
        </Row>

        {/* Before → after */}
        <Row>
          <Box id="cx-before" index={next()} label="Before → after">
            <div className="cx-ba" role="table" aria-label="Before and after">
              <div className="cx-ba-head" role="row">
                <span role="columnheader">Before</span>
                <span role="columnheader">After</span>
              </div>
              {c.beforeAfter.map((r) => (
                <div key={r.before} className="cx-ba-row" role="row">
                  <span role="cell" className="cx-ba-before">{r.before}</span>
                  <span role="cell" className="cx-ba-after">{r.after}</span>
                </div>
              ))}
            </div>
          </Box>
        </Row>

        {/* Screenshots */}
        <Row cols={`repeat(${c.shots.length}, minmax(0, 1fr))`} className="cx-shots">
          {c.shots.map((s) => (
            <Box key={s.title} index={next()} label="Inside the app" aside={s.mock && !s.src ? <span>Illustration</span> : undefined}>
              <figure className="cx-shot">
                {s.src ? (
                  <img src={s.src} alt={s.title} loading="lazy" />
                ) : s.mock ? (
                  <Mockup name={s.mock} />
                ) : (
                  <div className="cx-shot-empty">
                    <ImageIcon aria-hidden="true" />
                    <SoonBadge>Screenshot coming</SoonBadge>
                  </div>
                )}
                <figcaption>
                  <span className="cx-shot-title">{s.title}</span>
                  <span className="cx-shot-caption">{s.caption}</span>
                </figcaption>
              </figure>
            </Box>
          ))}
        </Row>

        {/* Modules | roles */}
        <Row cols="3fr 2fr" className="cx-section">
          <Box id="cx-inside" index={next()} label="What’s inside" aside={<span>{c.modules.length} modules</span>}>
            <ul className="cx-modules">
              {c.modules.map((m) => (
                <li key={m.name}>
                  <span className="cx-module-name">{m.name}</span>
                  <span className="cx-module-text">{m.text}</span>
                </li>
              ))}
            </ul>
          </Box>
          <Box index={next()} label="Who sees what" aside={<span>My · Team · All</span>}>
            <ul className="cx-roles">
              {c.roles.map((r) => (
                <li key={r.name}>
                  <span className="cx-role-name">{r.name}</span>
                  <span className="cx-role-text">{r.text}</span>
                </li>
              ))}
            </ul>
          </Box>
        </Row>

        {/* After go-live */}
        <Row>
          <Box id="cx-after" index={next()} label="After go-live" aside={<span>{c.afterLaunch.cadence}</span>}>
            <div className="cx-after-top">
              <p className="cx-lede">{c.afterLaunch.intro}</p>
              <dl className="cx-after-totals">
                <div>
                  <dd className="gx-tabular">{c.afterLaunch.totals.requests}</dd>
                  <dt>Change requests</dt>
                </div>
                <div>
                  <dd className="gx-tabular">{c.afterLaunch.totals.hours}</dd>
                  <dt>Hours, estimated</dt>
                </div>
              </dl>
            </div>
            <div className="cx-after-groups">
              {c.afterLaunch.groups.map((g) => {
                const mins = g.items.reduce((a, it) => a + (it.mins ?? 0), 0);
                const est = g.estimate ?? `${Math.round((mins / 60) * 10) / 10} h`;
                return (
                  <section key={g.name} className="cx-after-group">
                    <h3 className="cx-after-name">{g.name}</h3>
                    <p className="cx-after-note">{g.note}</p>
                    <p className="cx-after-stats gx-tabular">
                      {g.count ?? g.items.length} items · {est}
                    </p>
                    <ul>
                      {g.items.map((it) => (
                        <li key={it.text}>
                          <span>{it.text}</span>
                          {it.mins ? <span className="cx-mins gx-tabular">{it.mins}m</span> : null}
                        </li>
                      ))}
                    </ul>
                  </section>
                );
              })}
            </div>
          </Box>
        </Row>

        {/* Measuring it */}
        <Row>
          <Box id="cx-measure" index={next()} label="Measuring it" aside={<SoonBadge>Baseline started</SoonBadge>}>
            <p className="cx-lede">{c.measure.intro}</p>
            <ul className="cx-measure">
              {c.measure.items.map((m) => (
                <li key={m.metric}>
                  <span className="cx-measure-metric">{m.metric}</span>
                  <span className="cx-measure-how">{m.how}</span>
                </li>
              ))}
            </ul>
          </Box>
        </Row>

        {/* In short */}
        <Row>
          <Box index={next()} label="In short" className="bx-pull">
            <blockquote className="bx-story bx-pull-quote cx-closing">{c.closing}</blockquote>
          </Box>
        </Row>

        <Row>
          {others.length ? (
            <NextPage index={next()} href={caseHref(others[0].slug)} title={others[0].short} note={others[0].cardLine} />
          ) : (
            <NextPage index={next()} href="#case-studies" title="All case studies" note="Every client, one row each" />
          )}
        </Row>
        <Row>
          <SignOff index={next()} />
        </Row>
      </Bento>
    </div>
  );
}
