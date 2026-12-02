import { lazy, Suspense } from 'react';
import ProfileHeader from './ProfileHeader';
import { Connect, QuickFacts } from './Overview';
import About from './About';
import Impact from './Impact';
import LiveWiringRow from './LiveWiring';
import Skills from './Skills';
import SignOff from './SignOff';
import CaseStudies from './CaseStudy';
import Gallery from './Gallery';
// Inspirations (box 10) is hidden for now (Nov 24) — re-import './Inspirations' to bring it back.
import { Bento, Row } from './Bento';
import { Doodle } from './Doodle';

// On rotation (box 10) is the heaviest box — the turntable, its audio engine and
// every song list (~75 KB) — and sits well below the first screen, so it loads
// on its own while the visitor reads the top (redesign step 8, Nov 24).
const Playlists = lazy(() => import('./Playlists'));

type HomePageProps = {
  onCopyEmail: () => void;
  /** true once the preloader has lifted — gates the hero cascade. */
  ready: boolean;
  /** Seconds to hold the hero cascade (lets the curtain clear first). */
  revealDelay: number;
  /** The landing intro brings the name in itself (see ScriptsIntro). */
  nameFromIntro?: boolean;
};

/** Landing page: one bento grid of ruled boxes. Rows 1–3 fill the first
 *  screen; the rest reveal on scroll. Below the fold: Experience | Stack,
 *  Skills, Case studies, Gallery | Inspirations, On rotation, Sign-off. Nov 15,
 *  "one glance": every box is one big thing, at most one short line, and a
 *  door to its page. The Gallery row keeps its Nov 1 shape (Jay's call);
 *  Inspirations took the Friends box the same day. Margin notes: three only. */
export default function HomePage({ onCopyEmail, ready, revealDelay, nameFromIntro }: HomePageProps) {
  // Content follows the lines drawing in, row by row.
  const d = revealDelay + 0.35;

  return (
    <div className="bx-page">
      <Bento ready={ready} delay={revealDelay}>
        <div className="bx-hero">
          <ProfileHeader ready={ready} delay={d} nameFromIntro={nameFromIntro} />
          <Row cols="2fr 3fr" className="bx-hero-row">
            <QuickFacts onCopyEmail={onCopyEmail} ready={ready} delay={d + 0.3} />
            <About ready={ready} delay={d + 0.38} />
            {ready && <Doodle name="me" delay={d + 1.2} />}
          </Row>
          <Row cols="13fr 7fr" className="bx-hero-row bx-hero-row--tall">
            <Impact ready={ready} delay={d + 0.46} />
            <Connect ready={ready} delay={d + 0.54} />
          </Row>
        </div>

        {ready && (
          <>
            <LiveWiringRow />
            <Row>
              <Skills />
            </Row>
            <Row>
              <CaseStudies />
            </Row>
            <Row cols="1fr 1fr">
              <Gallery />
              <Suspense fallback={<section className="bx-box bx-rotation" aria-label="On rotation" />}>
                <Playlists />
              </Suspense>
            </Row>
            <Row>
              <SignOff index={11} closing />
            </Row>
          </>
        )}
      </Bento>
    </div>
  );
}
