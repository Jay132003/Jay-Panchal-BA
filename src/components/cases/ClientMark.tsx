import type { CaseStudy } from '../../data/cases/types';
import { cn } from '../../lib/utils';

/** A drawn stand-in for a client's logo (Nov 12): their initials on a tile
 *  in the client's colour, over a texture that hints at what they do —
 *  veins for stone, dots, or a grid. Used wherever a real logo can't be. */
export function ClientMark({ study, size = 56, className }: { study: CaseStudy; size?: number; className?: string }) {
  const { mark, accent, pattern = 'grid' } = study;
  const id = `cm-${study.slug}`;
  return (
    <svg
      className={cn('cx-cmark', className)}
      width={size}
      height={size}
      viewBox="0 0 64 64"
      aria-hidden="true"
      style={{ '--cm': accent } as React.CSSProperties}
    >
      <defs>
        <linearGradient id={`${id}-g`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={accent} stopOpacity=".95" />
          <stop offset="1" stopColor={accent} stopOpacity=".65" />
        </linearGradient>
        <clipPath id={`${id}-c`}>
          <rect width="64" height="64" rx="15" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id}-c)`}>
        <rect width="64" height="64" fill={`url(#${id}-g)`} />
        {pattern === 'veins' && (
          <g className="cx-cmark-tex">
            <path d="M-4 18C10 14 18 26 30 22S52 6 70 12" />
            <path d="M-4 44C8 38 22 50 36 42S56 30 70 36" />
            <path d="M14 70C18 56 30 54 34 40" />
            <path d="M44 -4C40 8 50 14 46 26" />
          </g>
        )}
        {pattern === 'dots' && (
          <g className="cx-cmark-dots">
            {Array.from({ length: 36 }, (_, i) => (
              <circle key={i} cx={6 + (i % 6) * 10.4} cy={6 + Math.floor(i / 6) * 10.4} r="1.2" />
            ))}
          </g>
        )}
        {pattern === 'grid' && (
          <g className="cx-cmark-tex">
            {[16, 32, 48].map((v) => (
              <path key={v} d={`M${v} 0V64M0 ${v}H64`} />
            ))}
          </g>
        )}
        <rect width="64" height="32" fill="#fff" opacity=".1" />
      </g>
      <text x="32" y="39.5" textAnchor="middle" className="cx-cmark-text">
        {mark}
      </text>
    </svg>
  );
}
