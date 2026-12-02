import { useEffect, useState, type CSSProperties } from 'react';
import { ArrowRight } from 'lucide-react';
import { CASES, caseHref, type CaseStudy } from '../../data/cases';
import { Bento, Box, BoxLabel, Row } from '../home/Bento';
import NextPage from '../home/NextPage';
import SignOff from '../home/SignOff';
import { SoonBadge } from '../home/Soon';
import { ClientMark } from './ClientMark';

/** One client as a card (a whole grid cell): their mark, the plain story,
 *  two before → now lines, three numbers and the link. The whole card opens
 *  their case study. */
function ClientCard({ study, index }: { study: CaseStudy; index: number }) {
  const t = study.teaser;
  return (
    <a
      href={caseHref(study.slug)}
      className="bx-box cx-card"
      aria-label={`${study.client} case study`}
      style={{ '--cm': study.accent } as CSSProperties}
    >
      <div className="bx-box-in">
        <BoxLabel index={index} label="Client" aside={<span>{study.location}</span>} />
        <div className="cx-card-top">
          <ClientMark study={study} size={64} className="cx-card-mark" />
          <span className="cx-card-industry">{study.industry}</span>
        </div>
        <h2 className="cx-card-name">{study.client}</h2>
        <p className="cx-card-story">{t.story}</p>
        <ul className="cx-card-pairs">
          {t.pairs.slice(0, 2).map((p) => (
            <li key={p.before}>
              <s>{p.before}</s>
              <span>{p.now}</span>
            </li>
          ))}
        </ul>
        <dl className="cx-card-stats">
          {study.cardStats.slice(0, 3).map((s) => (
            <div key={s.label}>
              <dd className="gx-tabular">{s.value}</dd>
              <dt>{s.label}</dt>
            </div>
          ))}
        </dl>
        <span className="cx-card-cta">
          Read the case study <ArrowRight aria-hidden="true" />
        </span>
      </div>
    </a>
  );
}

/** The empty seat next to the last client, until the next case is written. */
function NextClientCard({ index }: { index: number }) {
  return (
    <Box index={index} label="Next client" aside={<SoonBadge>Being written</SoonBadge>} className="cx-card cx-card--next">
      <div className="cx-card-top">
        <span className="cx-card-ghost" aria-hidden="true">?</span>
      </div>
      <h2 className="cx-card-name">More on the way</h2>
      <p className="cx-card-story">
        Manufacturing, distribution and field teams — each one lands here as its case study is written, told the same
        way: what was hurting, what we built, and what changed for the people doing the work.
      </p>
    </Box>
  );
}

/** Case studies index (Nov 12, cards since the same day). Clients as cards,
 *  two to a row; the last row's empty seat says the next one is coming.
 *  New clients appear by adding them to `CASES` (src/data/cases). */
export default function CaseIndex() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const t = window.setTimeout(() => setReady(true), 60);
    return () => window.clearTimeout(t);
  }, []);

  const count = CASES.length;
  let box = 1;
  // Clients two to a row, plus the "next client" seat when a row is half full.
  const cells: (CaseStudy | null)[] = [...CASES];
  if (cells.length % 2) cells.push(null);
  const rows: (CaseStudy | null)[][] = [];
  for (let i = 0; i < cells.length; i += 2) rows.push(cells.slice(i, i + 2));

  return (
    <div className="bx-page">
      <Bento ready={ready} delay={0.05}>
        <Row>
          <Box
            index={box}
            label="Case studies"
            aside={<span>{count} {count === 1 ? 'client' : 'clients'}</span>}
            ready={ready}
            delay={0.2}
            className="bx-page-hero"
          >
            <h1 className="bx-page-title">Real businesses, rebuilt around how they work.</h1>
            <p className="bx-page-intro">
              Every case starts with the same question: where does work change hands? Pick a client to see what was
              slowing them down, what we built, and what their team does differently now.
            </p>
          </Box>
        </Row>

        {rows.map((pair, r) => (
          <Row key={r} cols="1fr 1fr" className="cx-cards">
            {pair.map((c, i) =>
              c ? <ClientCard key={c.slug} study={c} index={(box += 1)} /> : <NextClientCard key={`next-${i}`} index={(box += 1)} />,
            )}
          </Row>
        ))}

        <Row>
          <NextPage index={(box += 1)} href="#work-page" title="See the work" note="Roles, numbers and the tools behind them" />
        </Row>
        <Row>
          <SignOff index={(box += 1)} />
        </Row>
      </Bento>
    </div>
  );
}
