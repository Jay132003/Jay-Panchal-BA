import { espritStones } from './esprit-stones';
import type { CaseStudy } from './types';

export type { CaseStudy } from './types';

/** Every client case study, newest first. Add a client here and both the
 *  index page and its own page (#case-studies/<slug>) pick it up. */
export const CASES: CaseStudy[] = [espritStones];

export const caseBySlug = (slug: string) => CASES.find((c) => c.slug === slug);
export const caseHref = (slug: string) => `#case-studies/${slug}`;
