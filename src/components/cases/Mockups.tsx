import { useRef } from 'react';
import { useInView } from 'motion/react';
import { cn } from '../../lib/utils';

/** Illustrated app screens for case studies (Nov 12). Jay can't share real
 *  screenshots (client data), so these are drawn: the same screens and flows
 *  the client uses, filled with made-up sample data, in the site's own ink.
 *  Plain SVG on a 400×300 canvas, coloured with the theme variables, so they
 *  stay sharp at any size and follow light/dark. Each one plays a small
 *  "this is what the system did" moment the first time it scrolls in. */

export type MockName = 'visit' | 'quote' | 'dashboard';

const W = 400;
const H = 300;

function Frame({ children, label }: { children: React.ReactNode; label: string }) {
  const ref = useRef<SVGSVGElement>(null);
  const seen = useInView(ref, { once: true, margin: '-15% 0px' });
  return (
    <svg
      ref={ref}
      className={cn('cx-mock', seen && 'is-seen')}
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={label}
    >
      <defs>
        <pattern id="cx-dots" width="12" height="12" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r=".8" className="m-dot" />
        </pattern>
      </defs>
      <rect width={W} height={H} rx="8" className="m-stage" />
      <rect width={W} height={H} rx="8" fill="url(#cx-dots)" />
      {children}
    </svg>
  );
}

/** A note beside the screen, with a short leader line to what it explains. */
function Note({ x, y, to, text, d = 0, anchor = 'start' }: { x: number; y: number; to: [number, number]; text: string; d?: number; anchor?: 'start' | 'end' }) {
  return (
    <g className="m-note" style={{ '--d': `${d}s` } as React.CSSProperties}>
      <path d={`M${to[0]} ${to[1]} L${x + (anchor === 'end' ? 4 : -4)} ${y - 4}`} className="m-lead" />
      <circle cx={to[0]} cy={to[1]} r="2.2" className="m-auto-fill" />
      <text x={x} y={y} textAnchor={anchor} className="m-note-text">
        {text}
      </text>
    </g>
  );
}

/* ── 1. Logging a visit (phone) ────────────────────────────── */
function VisitMock() {
  const px = 128; // phone left
  const pw = 144;
  return (
    <Frame label="Illustration: a sales executive logging a visit on the phone, with visit type, outcome, follow-up date, location and photos">
      <g>
        <rect x={px} y="16" width={pw} height="300" rx="20" className="m-device" />
        <rect x={px + 6} y="22" width={pw - 12} height="290" rx="15" className="m-screen" />
        <rect x={px + 52} y="27" width="40" height="7" rx="3.5" className="m-notch" />
        <text x={px + 16} y="52" className="m-h">New visit</text>
        <text x={px + pw - 16} y="52" textAnchor="end" className="m-xs m-muted">Offline OK</text>

        <text x={px + 16} y="70" className="m-label">VISIT TYPE</text>
        <rect x={px + 16} y="75" width="64" height="15" rx="7.5" className="m-chip-on" />
        <text x={px + 48} y="85.5" textAnchor="middle" className="m-xs m-on-text">Customer</text>
        <rect x={px + 84} y="75" width="44" height="15" rx="7.5" className="m-chip" />
        <text x={px + 106} y="85.5" textAnchor="middle" className="m-xs">Prospect</text>

        <text x={px + 16} y="106" className="m-label">OUTCOME</text>
        <rect x={px + 16} y="111" width="112" height="16" rx="4" className="m-pick" />
        <path d={`M${px + 22} ${119}l2.5 2.5 4.5-5`} className="m-check" />
        <text x={px + 34} y="122" className="m-xs">New order to factory</text>
        <rect x={px + 16} y="130" width="112" height="16" rx="4" className="m-pick" />
        <path d={`M${px + 22} ${138}l2.5 2.5 4.5-5`} className="m-check" />
        <text x={px + 34} y="141" className="m-xs">New lead received</text>

        <text x={px + 16} y="162" className="m-label">FOLLOW-UP</text>
        <rect x={px + 16} y="167" width="112" height="16" rx="4" className="m-field" />
        <text x={px + 22} y="178" className="m-xs">Thu, 20 Nov 2025</text>

        <rect x={px + 16} y="190" width="112" height="16" rx="4" className="m-field" />
        <circle cx={px + 25} cy="198" r="3" className="m-pin" />
        <text x={px + 33} y="201" className="m-xs">Location captured · ±12 m</text>

        <rect x={px + 16} y="212" width="34" height="26" rx="4" className="m-photo" />
        <rect x={px + 55} y="212" width="34" height="26" rx="4" className="m-photo" />
        <rect x={px + 94} y="212" width="34" height="26" rx="4" className="m-photo m-photo--add" />
        <text x={px + 111} y="229" textAnchor="middle" className="m-xs m-muted">+</text>

        <rect x={px + 16} y="248" width="112" height="22" rx="6" className="m-btn" />
        <text x={px + 72} y="262.5" textAnchor="middle" className="m-btn-text">Save visit</text>
      </g>

      <Note x={112} y={96} to={[px + 16, 82]} anchor="end" text="Plan closes itself" d={0.2} />
      <Note x={112} y={152} to={[px + 16, 137]} anchor="end" text="Lead link pre-filled" d={0.45} />
      <Note x={290} y={112} to={[px + 128, 119]} text="Order link pre-filled" d={0.7} />
      <Note x={290} y={188} to={[px + 128, 175]} text="Next visit planned" d={0.95} />
      <Note x={112} y={212} to={[px + 16, 198]} anchor="end" text="Km for the claim" d={1.2} />
    </Frame>
  );
}

/* ── 2. Quotation PDF ──────────────────────────────────────── */
const ROWS: [string, string, string, string][] = [
  ['Quartz · Calacatta 20 mm', '12', '3,200', '38,400'],
  ['Neo Marble · Statuario', '18', '2,750', '49,500'],
  ['Terrazzo · Grey Chip', '6', '2,100', '12,600'],
];

function QuoteMock() {
  const x = 96;
  const w = 178;
  return (
    <Frame label="Illustration: an approved quotation PDF with products, totals and an Approved stamp, plus its version history and the WhatsApp message it was sent in">
      <g className="m-sheet-g">
        <rect x={x + 3} y="17" width={w} height="290" rx="3" className="m-shadow" />
        <rect x={x} y="14" width={w} height="290" rx="3" className="m-sheet" />
        <rect x={x} y="14" width={w} height="5" rx="2" className="m-band" />
        <rect x={x + 14} y="30" width="18" height="18" rx="4" className="m-logo" />
        <text x={x + 38} y="38" className="m-xs m-strong">Your company</text>
        <text x={x + 38} y="47" className="m-xxs m-muted">Letterhead · GSTIN</text>
        <text x={x + w - 14} y="38" textAnchor="end" className="m-h">QUOTATION</text>
        <text x={x + w - 14} y="47" textAnchor="end" className="m-xxs m-muted">QT-2025-0142 · 16 Nov</text>

        <text x={x + 14} y="66" className="m-label">TO</text>
        <text x={x + 14} y="76" className="m-xs m-strong">Sample Interiors</text>
        <text x={x + 14} y="85" className="m-xxs m-muted">Udaipur · Delivered · 30 days</text>

        <line x1={x + 14} x2={x + w - 14} y1="96" y2="96" className="m-rule" />
        <text x={x + 14} y="105" className="m-label">PRODUCT</text>
        <text x={x + 112} y="105" textAnchor="end" className="m-label">SLABS</text>
        <text x={x + w - 14} y="105" textAnchor="end" className="m-label">AMOUNT</text>
        <line x1={x + 14} x2={x + w - 14} y1="110" y2="110" className="m-rule" />
        {ROWS.map((r, i) => (
          <g key={r[0]}>
            <text x={x + 14} y={123 + i * 15} className="m-xxs">{r[0]}</text>
            <text x={x + 112} y={123 + i * 15} textAnchor="end" className="m-xxs m-num">{r[1]}</text>
            <text x={x + w - 14} y={123 + i * 15} textAnchor="end" className="m-xxs m-num">₹{r[3]}</text>
          </g>
        ))}
        <line x1={x + 14} x2={x + w - 14} y1="161" y2="161" className="m-rule" />
        <text x={x + 90} y="174" className="m-xxs m-muted">Subtotal</text>
        <text x={x + w - 14} y="174" textAnchor="end" className="m-xxs m-num">₹1,00,500</text>
        <text x={x + 90} y="185" className="m-xxs m-muted">GST 18%</text>
        <text x={x + w - 14} y="185" textAnchor="end" className="m-xxs m-num">₹18,090</text>
        <text x={x + 90} y="200" className="m-xs m-strong">Total</text>
        <text x={x + w - 14} y="200" textAnchor="end" className="m-xs m-strong m-num">₹1,18,590</text>
        <text x={x + 14} y="214" className="m-xxs m-muted">One lakh eighteen thousand five hundred ninety</text>
        {[226, 234, 242, 250].map((y, i) => (
          <rect key={y} x={x + 14} y={y} width={[140, 120, 132, 90][i]} height="3" rx="1.5" className="m-line" />
        ))}

        <g className="m-stamp" transform={`translate(${x + 128} 252) rotate(-12)`}>
          <rect x="-34" y="-12" width="68" height="24" rx="4" />
          <text y="4" textAnchor="middle">APPROVED</text>
        </g>
      </g>

      <g className="m-note" style={{ '--d': '0.3s' } as React.CSSProperties}>
        <text x="20" y="74" className="m-label">VERSIONS</text>
        <rect x="20" y="80" width="62" height="16" rx="4" className="m-chip" />
        <text x="26" y="91" className="m-xxs">v1 · 14 Nov</text>
        <rect x="20" y="100" width="62" height="16" rx="4" className="m-chip-on" />
        <text x="26" y="111" className="m-xxs m-on-text">v2 · 16 Nov</text>
        <text x="20" y="129" className="m-xxs m-muted">Price changed →</text>
        <text x="20" y="139" className="m-xxs m-muted">re-approved</text>
      </g>

      <g className="m-note" style={{ '--d': '0.9s' } as React.CSSProperties}>
        <rect x="292" y="190" width="94" height="44" rx="9" className="m-bubble" />
        <rect x="300" y="198" width="16" height="20" rx="2" className="m-pdf" />
        <text x="308" y="211" textAnchor="middle" className="m-xxs m-on-text">PDF</text>
        <text x="321" y="206" className="m-xxs m-strong">QT-0142.pdf</text>
        <text x="321" y="216" className="m-xxs m-muted">to the executive</text>
        <text x="378" y="228" textAnchor="end" className="m-xxs m-muted">✓✓ 10:42</text>
      </g>
      <Note x={290} y={150} to={[x + w - 14, 211]} text="Totals in words, auto" d={0.6} />
    </Frame>
  );
}

/* ── 3. Manager dashboard ──────────────────────────────────── */
const ZONES: [string, number, number][] = [
  ['North', 24, 0.86],
  ['West', 31, 0.94],
  ['Central', 18, 0.78],
  ['South', 22, 0.9],
  ['East', 12, 0.71],
];
const WEEKS = [0.72, 0.81, 0.79, 0.88, 0.91];

function DashboardMock() {
  const max = Math.max(...ZONES.map((z) => z[1]));
  return (
    <Frame label="Illustration: a manager dashboard with visits planned vs done, orders approved, pending quotations, orders by zone and a weekly plan-vs-done trend">
      <rect x="16" y="14" width="368" height="272" rx="8" className="m-window" />
      <circle cx="28" cy="25" r="2.6" className="m-traffic" />
      <circle cx="37" cy="25" r="2.6" className="m-traffic" />
      <circle cx="46" cy="25" r="2.6" className="m-traffic" />
      <line x1="16" x2="384" y1="35" y2="35" className="m-rule" />
      <text x="30" y="56" className="m-h">Orders &amp; visits by zone</text>
      <text x="370" y="56" textAnchor="end" className="m-xxs m-muted">Nov 2025 · My team</text>

      {[
        ['Visits planned → done', '412 → 368', '89%'],
        ['Orders approved', '57', '+12'],
        ['Quotes waiting', '9', '2 today'],
      ].map(([k, v, s], i) => (
        <g key={k} transform={`translate(${30 + i * 115} 68)`}>
          <rect width="105" height="50" rx="6" className="m-tile" />
          <text x="9" y="15" className="m-label">{k.toUpperCase()}</text>
          <text x="9" y="36" className="m-big m-num">{v}</text>
          <text x="96" y="36" textAnchor="end" className="m-xxs m-auto-text">{s}</text>
        </g>
      ))}

      <text x="30" y="138" className="m-label">ORDERS BY ZONE</text>
      {ZONES.map(([z, n, done], i) => {
        const y = 147 + i * 22;
        const w = (n / max) * 130;
        return (
          <g key={z}>
            <text x="30" y={y + 10} className="m-xxs">{z}</text>
            <rect x="72" y={y + 2} width="130" height="10" rx="3" className="m-track" />
            <rect x="72" y={y + 2} width={w} height="10" rx="3" className="m-bar" style={{ '--i': i } as React.CSSProperties} />
            <text x="208" y={y + 10} className="m-xxs m-num">{n}</text>
            <text x="230" y={y + 10} className="m-xxs m-muted m-num">{Math.round(done * 100)}%</text>
          </g>
        );
      })}

      <text x="262" y="138" className="m-label">PLAN VS DONE, WEEKLY</text>
      <line x1="262" x2="370" y1="250" y2="250" className="m-rule" />
      <line x1="262" x2="370" y1="160" y2="160" className="m-grid" />
      <polyline
        className="m-trend"
        pathLength={1}
        points={WEEKS.map((v, i) => `${266 + i * 25},${250 - (v - 0.6) * 300}`).join(' ')}
      />
      {WEEKS.map((v, i) => (
        <circle key={i} cx={266 + i * 25} cy={250 - (v - 0.6) * 300} r="2.4" className="m-auto-fill" />
      ))}
      {['W1', 'W2', 'W3', 'W4', 'W5'].map((w, i) => (
        <text key={w} x={266 + i * 25} y="262" textAnchor="middle" className="m-xxs m-muted">{w}</text>
      ))}
      <text x="370" y="274" textAnchor="end" className="m-xxs m-muted">Admin view mirrors this, all zones</text>
    </Frame>
  );
}

export function Mockup({ name }: { name: MockName }) {
  if (name === 'visit') return <VisitMock />;
  if (name === 'quote') return <QuoteMock />;
  return <DashboardMock />;
}
