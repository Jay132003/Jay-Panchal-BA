/** The shape of one client case study (Nov 12). Each client is one data file
 *  in this folder; the index and detail pages only read from here. To add a
 *  client: copy `esprit-stones.ts`, fill it from their Neome ent export, and
 *  add it to `CASES` in `index.ts`. */

export type Stat = { value: string; label: string; note?: string };

/** Who does a step: a person on the team, or the system on its own. */
export type Actor = 'person' | 'system';

export type Step = { text: string; by: Actor };

/** A stop on the system map. `col` is its column on the main line (0-based). */
export type MapNode = {
  id: string;
  label: string;
  /** One short line under the label. */
  sub: string;
  col: number;
  /** What sets it off. */
  trigger: string;
  /** What happens, in order. */
  happens: Step[];
  /** Who hears about it. */
  told: string;
  /** The manual work this stop removed. */
  removed: string[];
};

/** A link drawn above the main line, e.g. a visit's follow-up looping back. */
export type MapLoop = { from: string; to: string; label: string };

export type Workflow = {
  id: string;
  name: string;
  /** Plain-words trigger, e.g. "A sales executive saves a visit". */
  trigger: string;
  steps: Step[];
  /** "It used to be…" — the manual work this flow replaced. */
  replaced: string[];
};

export type DayEvent = {
  /** "HH:MM", 24-hour. */
  time: string;
  title: string;
  text: string;
  kind: 'location' | 'attendance' | 'reminder';
};

export type Decision = { title: string; why: string };

export type ChangeGroup = {
  name: string;
  /** Who raised them / what they are. */
  note: string;
  items: { text: string; mins?: number }[];
  /** Overrides the summed estimate, e.g. "1 working day". */
  estimate?: string;
  /** Real number of requests when `items` condenses them. */
  count?: number;
};

export type CaseStudy = {
  slug: string;
  client: string;
  /** Short name for breadcrumbs and cards. */
  short: string;
  site?: string;
  industry: string;
  location: string;
  /** Monogram shown where a logo would go (ClientMark.tsx). */
  mark: string;
  /** The mark's colour, and the texture drawn behind the letters. */
  accent: string;
  pattern?: 'veins' | 'dots' | 'grid';

  /** The short, plain-words version: the landing box and the client card.
   *  Written for someone who has never heard of a workflow. */
  teaser: {
    story: string;
    pairs: { before: string; now: string }[];
    stat: { value: string; label: string };
    tags: string[];
  };
  meta: { label: string; value: string }[];

  /** Big line at the top of the page. */
  title: string;
  summary: string;
  /** The one line on the index row. */
  cardLine: string;
  cardStats: Stat[];
  /** The scale strip under the hero. */
  scale: Stat[];

  brief: { heading: string; text: string; facts: { label: string; value: string }[] };
  problems: { area: string; text: string }[];
  approach: { title: string; text: string }[];
  decisions: Decision[];

  map: { intro: string; nodes: MapNode[]; loops: MapLoop[] };
  workflows: Workflow[];
  day: { intro: string; events: DayEvent[] };
  beforeAfter: { before: string; after: string }[];
  modules: { name: string; text: string }[];
  roles: { name: string; text: string }[];
  /** The app, shown. Real client screenshots can't be shared, so `mock`
   *  names a drawn illustration with sample data (Mockups.tsx); `src` is for a
   *  real image if one is ever allowed. */
  shots: { title: string; caption: string; mock?: 'visit' | 'quote' | 'dashboard'; src?: string }[];
  afterLaunch: {
    intro: string;
    groups: ChangeGroup[];
    cadence: string;
    /** Straight from the change-request sheet (some items are condensed above). */
    totals: { requests: number; hours: string };
  };
  measure: { intro: string; items: { metric: string; how: string }[] };
  closing: string;
};
