import { useEffect, useState, type ReactNode } from 'react';
import { gallery, inspirations } from '../data/life';
import { Bento, Box, Row } from './home/Bento';
import { INSPIRATION_CARDS } from './home/Inspirations';
import PhotoWall from './home/PhotoWall';
import NextPage from './home/NextPage';
import SignOff from './home/SignOff';
import { CardDeck, DevelopingReel, SoonBadge } from './home/Soon';

// The pages behind "View all" on boxes 9–10: gallery and inspirations (case
// studies moved to src/components/cases on Nov 12). Jay has much more to show than a box holds; until it's ready each page
// says what's coming, over a large version of its box's stand-in.

type LifePageProps = {
  label: string;
  title: string;
  intro: string;
  stageLabel: string;
  stage: ReactNode;
  next: { href: string; title: string; note: string };
  /** Shows "Coming soon" by the title; off once the page has its real content. */
  soon?: boolean;
  /** Small note on the right of the stage's label row. */
  stageAside?: ReactNode;
};

function LifePage({ label, title, intro, stageLabel, stage, next, soon = true, stageAside }: LifePageProps) {
  // No intro here: the lines start drawing as soon as the page is in.
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const t = window.setTimeout(() => setReady(true), 60);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <div className="bx-page">
      <Bento ready={ready} delay={0.05}>
        <Row>
          <Box index={1} label={label} aside={soon ? <SoonBadge /> : undefined} ready={ready} delay={0.2} className="bx-page-hero">
            <h1 className="bx-page-title">{title}</h1>
            <p className="bx-page-intro">{intro}</p>
          </Box>
        </Row>
        <Row>
          <Box index={2} label={stageLabel} aside={stageAside} ready={ready} delay={0.35} className="soon-page-stage">
            {stage}
          </Box>
        </Row>
        <Row>
          <NextPage index={3} {...next} />
        </Row>
        <Row>
          <SignOff index={4} />
        </Row>
      </Bento>
    </div>
  );
}

export function GalleryPage() {
  const years = gallery.map((p) => p.date.slice(0, 4)).filter(Boolean).sort();
  return (
    <LifePage
      label="Gallery"
      title="Through my lens."
      intro="Streets, skies, food, temples and whatever made me stop walking. Every photo here is one I took myself."
      stageLabel="All photos"
      soon={!gallery.length}
      stageAside={
        gallery.length ? (
          <span>
            {gallery.length} photos{years.length ? ` · ${years[0]}–${years[years.length - 1].slice(2)}` : ''}
          </span>
        ) : undefined
      }
      stage={gallery.length ? <PhotoWall /> : <DevelopingReel height={760} />}
      next={{ href: '#home', title: 'Home', note: 'Back to the start' }}
    />
  );
}

export function InspirationsPage() {
  const credits = inspirations.filter((p) => p.photo && p.credit);
  return (
    <LifePage
      label="Inspirations"
      title="The people I learn from."
      intro="Gods, actors, anime characters, freedom fighters and builders. Each one with the one thing I take from them."
      stageLabel="All of them"
      soon={!INSPIRATION_CARDS.length}
      stageAside={INSPIRATION_CARDS.length ? <span>{INSPIRATION_CARDS.length} people</span> : undefined}
      stage={
        INSPIRATION_CARDS.length ? (
          <>
            <PeopleGrid />
            {credits.length > 0 && (
              <p className="at-credits">
                Pictures:{' '}
                {credits.map((p, i) => (
                  <span key={p.name}>
                    {i > 0 && ' · '}
                    {p.name} —{' '}
                    {p.creditUrl ? (
                      <a href={p.creditUrl} target="_blank" rel="noreferrer" className="gx-link">
                        {p.credit}
                      </a>
                    ) : (
                      p.credit
                    )}
                  </span>
                ))}
              </p>
            )}
          </>
        ) : (
          <div className="soon-page-people">
            <CardDeck height={380} />
            <div>
              <SoonBadge />
              <p className="soon-title">Every card will have</p>
              <Plan items={['A picture', 'Their name', 'Who they are', 'The one thing I take from them']} />
            </div>
          </div>
        )
      }
      next={{ href: '#home', title: 'Home', note: 'Back to the start' }}
    />
  );
}

/** Everyone on the Inspirations page, three to a row: picture (or the name
 *  in big type), name, what they are, and Jay's one line. Straight on the
 *  box — no cards. */
function PeopleGrid() {
  return (
    <ul className="ip-grid">
      {inspirations.map((p) => (
        <li key={p.name}>
          {p.photo ? (
            <img className="ip-pic" src={p.photo} alt={p.name} loading="lazy" style={p.focus ? { objectPosition: p.focus } : undefined} />
          ) : (
            <div className="ip-pic at-type" aria-hidden="true">
              <span className="at-type-big" lang={p.native ? 'ja' : undefined}>
                {p.native ?? p.name}
              </span>
            </div>
          )}
          <h3 className="ip-name">{p.name}</h3>
          <p className="ip-kind">{p.kind}</p>
          {p.line && <p className="ip-line">{p.line}</p>}
        </li>
      ))}
    </ul>
  );
}

/** A numbered list of what's coming. */
function Plan({ items }: { items: string[] }) {
  return (
    <ol className="soon-list">
      {items.map((item, i) => (
        <li key={item}>
          <span>{String(i + 1).padStart(2, '0')}</span>
          <span>{item}</span>
        </li>
      ))}
    </ol>
  );
}
