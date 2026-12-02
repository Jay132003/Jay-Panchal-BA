import { inspirations } from '../../data/life';
import { AnimatedTestimonials } from '../ui/animated-testimonials';
import { Box } from './Bento';
import { ViewAll } from './CaseStudy';
import { CardDeck, SoonBadge } from './Soon';

/** The people Jay learns from, as cards: picture (or the name in big type),
 *  name, what they are, and the one thing he takes from them. */
export const INSPIRATION_CARDS = inspirations.map((p) => ({
  src: p.photo,
  native: p.native,
  focus: p.focus,
  name: p.name,
  designation: p.kind,
  quote: p.line,
  featured: p.featured,
}));
/** The landing deck: the ones marked `featured`, else the first eight. */
const DECK = INSPIRATION_CARDS.some((c) => c.featured)
  ? INSPIRATION_CARDS.filter((c) => c.featured)
  : INSPIRATION_CARDS.slice(0, 8);

/** Box 10 — Inspirations (Nov 15, in place of Friends): gods, actors, anime
 *  characters, freedom fighters and builders, one card at a time. A shuffling
 *  deck of blank cards until Jay sends the names. */
export default function Inspirations({ index = 10 }: { index?: number }) {
  return (
    <Box index={index} label="Inspirations" aside={<ViewAll href="#inspirations-page" />} className="bx-inspire">
      {DECK.length ? (
        <AnimatedTestimonials testimonials={DECK} autoplay />
      ) : (
        <div className="soon-people">
          <CardDeck />
          <div>
            <SoonBadge />
            <p className="soon-title">The people I learn from.</p>
            <p className="soon-note">Gods, actors, anime, freedom fighters and builders.</p>
          </div>
        </div>
      )}
    </Box>
  );
}
