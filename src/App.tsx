import { lazy, Suspense, useCallback, useEffect, useState, type ReactNode } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import Header from './components/Header';
import HomePage from './components/home/HomePage';
import BackToTop from './components/home/BackToTop';
import CommandPalette from './components/CommandPalette';
import Toast from './components/Toast';
import { caseBySlug } from './data/cases';
import { useTheme } from './hooks/useTheme';
import { useToast } from './hooks/useToast';
import { useActiveSection } from './hooks/useActiveSection';
import { arriveAt } from './lib/arrival';

/* Code that the landing doesn't need loads on its own (redesign step 8, Nov 24):
   each page when it's first opened — or a few seconds after the landing has
   settled, so clicking through still feels instant — and the intro (with gsap,
   ~80 KB) only on the visits that play it. */
const loadAbout = () => import('./components/about/AboutPage');
const loadWork = () => import('./components/WorkPage');
const loadLife = () => import('./components/LifePages');
const loadCaseIndex = () => import('./components/cases/CaseIndex');
const loadCaseDetail = () => import('./components/cases/CaseDetail');
const AboutPage = lazy(() => loadAbout().then((m) => ({ default: m.AboutPage })));
const WorkPage = lazy(() => loadWork().then((m) => ({ default: m.WorkPage })));
const GalleryPage = lazy(() => loadLife().then((m) => ({ default: m.GalleryPage })));
const InspirationsPage = lazy(() => loadLife().then((m) => ({ default: m.InspirationsPage })));
const CaseIndex = lazy(loadCaseIndex);
const CaseDetail = lazy(loadCaseDetail);
const ScriptsIntro = lazy(() => import('./components/intro/ScriptsIntro'));
const PAGES = [loadAbout, loadWork, loadLife, loadCaseIndex, loadCaseDetail];

/** A page that may still be loading: hold its place so nothing below jumps. */
const lazyPage = (el: ReactNode) => <Suspense fallback={<div style={{ minHeight: '100vh' }} />}>{el}</Suspense>;

type Page = 'home' | 'about' | 'work' | 'cases' | 'case' | 'gallery' | 'inspirations';

/** Hash of every full page other than home. */
const SUBPAGES: Record<string, Page> = {
  '#about': 'about',
  '#work-page': 'work',
  '#case-studies': 'cases',
  '#gallery-page': 'gallery',
  '#inspirations-page': 'inspirations',
};

/** A client's own case study: #case-studies/<slug>. */
const CASE_PREFIX = '#case-studies/';
const caseSlugOf = (hash: string) => (hash.startsWith(CASE_PREFIX) ? hash.slice(CASE_PREFIX.length) : '');
const isSubpage = (hash: string) => hash in SUBPAGES || Boolean(caseSlugOf(hash));

function getPage(): Page {
  const slug = caseSlugOf(window.location.hash);
  if (slug) return caseBySlug(slug) ? 'case' : 'cases';
  return SUBPAGES[window.location.hash] ?? 'home';
}

const pageEase = [0.22, 1, 0.36, 1] as const;

/** Set once the intro has played in this tab. */
const INTRO_SEEN = 'jay-intro-seen';

/** The intro plays once per visit: the first time the landing page opens in a
 *  tab, not on refreshes (Jay, Nov 24; it used to play on every load). Never
 *  when a link opens a sub-page or section, and never for people who've asked
 *  their system for reduced motion. */
function shouldPlayIntro(): boolean {
  const hash = window.location.hash;
  if (hash && hash !== '#home') return false;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  try {
    return sessionStorage.getItem(INTRO_SEEN) !== '1';
  } catch {
    return true; // storage blocked (private mode etc.): just play it
  }
}

export default function App() {
  const { isDark, toggleTheme } = useTheme();
  const { message, visible, showToast } = useToast();
  const [paletteOpen, setPaletteOpen] = useState(false);
  // The first visit to the landing page opens with the "Three scripts" intro
  // (Jay's pick of three tried, Oct 17), which lands the name on the grid and
  // then lets the page in.
  const [intro, setIntro] = useState(shouldPlayIntro);
  const [sectionsReady, setSectionsReady] = useState(false);
  const [page, setPage] = useState<Page>(getPage);
  const [caseSlug, setCaseSlug] = useState(() => caseSlugOf(window.location.hash));
  // Increment to force a full remount + re-stagger every time home is entered
  const [homeKey, setHomeKey] = useState(0);
  const activeSection = useActiveSection(['work', 'skills'], homeKey);

  useEffect(() => {
    const splash = document.getElementById('splash');
    if (splash) splash.remove();
    if (intro) {
      // Marked as soon as it starts, so a refresh mid-intro goes straight in too.
      try {
        sessionStorage.setItem(INTRO_SEEN, '1');
      } catch {
        /* storage blocked: it just plays again next load */
      }
      return; // the intro calls onReveal when it's time
    }
    // A timer, not rAF: rAF is paused in background tabs, which left the page blank.
    const t = window.setTimeout(() => setSectionsReady(true), 0);
    return () => window.clearTimeout(t);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // Fetch the other pages once the landing has settled (after the intro).
  useEffect(() => {
    const t = window.setTimeout(() => PAGES.forEach((load) => void load()), 4000);
    return () => window.clearTimeout(t);
  }, []);

  const revealFromIntro = useCallback(() => setSectionsReady(true), []);
  const endIntro = useCallback(() => setIntro(false), []);

  useEffect(() => {
    const onChange = (e: HashChangeEvent) => {
      const next = getPage();
      const oldHash = new URL(e.oldURL).hash;
      const targetId = window.location.hash.replace('#', '');
      setPage(next);
      setCaseSlug(caseSlugOf(window.location.hash));
      const leftSubpage = isSubpage(oldHash);

      if (next === 'home') {
        const toSection = Boolean(targetId) && targetId !== 'home';

        if (!leftSubpage && toSection) {
          // Already on home and jumping to a section (e.g. "Work" in the
          // header): the browser has scrolled to the anchor — don't remount or
          // snap back to the top, which made the first click land at the top.
          arriveAt(targetId);
          return;
        }

        // Force every section to remount and re-animate on every home visit
        setHomeKey(k => k + 1);

        if (leftSubpage && toSection) {
          // Coming from a full sub-page (About/Work) and aiming at a specific
          // section (e.g. clicking "Skills" while on the About page) — the
          // target element doesn't exist until the page-switch animation
          // finishes and the section remounts, so poll briefly for it instead
          // of just landing at the top.
          let attempts = 0;
          const tryScroll = () => {
            if (arriveAt(targetId)) return;
            if (attempts++ < 20) window.setTimeout(tryScroll, 40);
          };
          window.setTimeout(tryScroll, 260);
        } else {
          window.scrollTo({ top: 0, behavior: 'instant' });
        }
      } else {
        // Navigating to a full sub-page (About/Work) — always start at the top.
        window.scrollTo({ top: 0, behavior: 'instant' });
      }
    };
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);

  const openPalette = useCallback(() => setPaletteOpen(true), []);
  const closePalette = useCallback(() => setPaletteOpen(false), []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setPaletteOpen(open => !open);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // reducedMotion="user": for people who've asked their system for less motion,
  // every motion/react animation drops its movement and keeps only the fade
  // (redesign step 6, Nov 24). Nobody else sees a difference.
  return (
    <MotionConfig reducedMotion="user">
      {intro && (
        // Until the intro's code arrives, its blank backdrop keeps the page covered.
        <Suspense
          fallback={
            <div className="sc" aria-hidden="true">
              <div className="sc-backdrop" />
            </div>
          }
        >
          <ScriptsIntro onReveal={revealFromIntro} onDone={endIntro} />
        </Suspense>
      )}

      <Header
        isDark={isDark}
        onToggleTheme={toggleTheme}
        onOpenPalette={openPalette}
        activeSection={activeSection}
        currentPage={page === 'case' ? 'cases' : page}
      />

      <AnimatePresence mode="wait">
        {page === 'home' ? (
          <motion.div
            key="home"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: pageEase }}
          >
            {/* A quick fade only — the real intro is the grid drawing itself in
                and the boxes rising (see HomePage / Bento). */}
            <motion.main
              className="gx-page"
              initial={{ opacity: 0 }}
              animate={{ opacity: sectionsReady ? 1 : 0 }}
              transition={{ duration: 0.4, ease: pageEase }}
            >
              <HomePage
                key={homeKey}
                onCopyEmail={() => showToast('Email copied')}
                ready={sectionsReady}
                revealDelay={homeKey === 0 ? 0.1 : 0}
                nameFromIntro={homeKey === 0 && intro}
              />
            </motion.main>
          </motion.div>
        ) : page === 'work' ? (
          <motion.div
            key="work"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: pageEase }}
          >
            {lazyPage(<WorkPage />)}
          </motion.div>
        ) : page === 'case' && caseBySlug(caseSlug) ? (
          <motion.div
            key={`case-${caseSlug}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: pageEase }}
          >
            {lazyPage(<CaseDetail study={caseBySlug(caseSlug)!} />)}
          </motion.div>
        ) : page === 'cases' || page === 'gallery' || page === 'inspirations' ? (
          <motion.div
            key={page}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: pageEase }}
          >
            {lazyPage(page === 'cases' ? <CaseIndex /> : page === 'gallery' ? <GalleryPage /> : <InspirationsPage />)}
          </motion.div>
        ) : (
          <motion.div
            key="about"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: pageEase }}
          >
            {lazyPage(<AboutPage />)}
          </motion.div>
        )}
      </AnimatePresence>

      <BackToTop />
      <CommandPalette open={paletteOpen} onClose={closePalette} />
      <Toast message={message} visible={visible} />
    </MotionConfig>
  );
}
