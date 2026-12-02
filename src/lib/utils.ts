import { type ClassValue, clsx } from 'clsx';

/** Joins class names. Plain clsx since Nov 24 (redesign step 8): every class
 *  here is our own (bx-*, pl-*, cx-*…), so tailwind-merge (26 KB) had nothing
 *  to merge. */
export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}
