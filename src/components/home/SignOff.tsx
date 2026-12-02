import { IconBrandLinkedin, IconFileCv, IconMail, IconPhone } from '@tabler/icons-react';
import { profile } from '../../data/portfolio';
import { useEffect, useState } from 'react';
import type { DailyQuote } from '../../data/quotes';
import { BoxLabel, Reveal } from './Bento';
import SignedOff from './SignedOff';

const LINKS = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/jjp01/', Icon: IconBrandLinkedin },
  { label: 'Email', href: `mailto:${profile.email}`, Icon: IconMail },
  { label: 'Phone', href: `tel:${profile.phone}`, Icon: IconPhone },
  { label: 'Resume', href: profile.resumePath, Icon: IconFileCv },
] as const;

/** Last row of every page: the quote of the day, contact links and Jay's signature.
 *  Replaces the old footer (on Work and About too since Oct 18). On the landing
 *  it is the closing box (Nov 1): quote and signature only. Its contact icons
 *  were cut on Nov 24 (redesign step 4c, "say it once") because the Connect box
 *  on the first screen has all four; the activity squares went in step 4a. */
export default function SignOff({ index = 11, closing = false }: { index?: number; closing?: boolean }) {
  // The quote list is ~35 KB and only one is shown a day, so it loads on its
  // own just after the page (redesign step 8, Nov 24) — long before anyone
  // scrolls down to this box.
  const [quote, setQuote] = useState<DailyQuote | null>(null);
  useEffect(() => {
    let live = true;
    import('../../data/quotes').then((m) => live && setQuote(m.getDailyQuote()));
    return () => {
      live = false;
    };
  }, []);

  return (
    <footer className={closing ? 'bx-box bx-signoff bx-signoff--closing' : 'bx-box bx-signoff'} aria-label="Sign-off">
      <Reveal className="bx-box-in">
        <BoxLabel index={index} label="Sign-off" />
        {quote && (
          <blockquote className="bx-quote">
            <p>“{quote.text}”</p>
            <cite>— {quote.author}{quote.source ? `, ${quote.source}` : ''}</cite>
          </blockquote>
        )}

        <div className="bx-signoff-foot">
          {!closing && (
            <div className="gx-footer-links">
              {LINKS.map(({ label, href, Icon }) => {
                const external = href.startsWith('http') || href.endsWith('.pdf');
                return (
                  <a
                    key={label}
                    href={href}
                    target={external ? '_blank' : undefined}
                    rel={external ? 'noreferrer' : undefined}
                    aria-label={label}
                    title={label}
                  >
                    <Icon size={17} stroke={1.6} />
                  </a>
                );
              })}
            </div>
          )}
          <SignedOff name={profile.name} />
        </div>
      </Reveal>
    </footer>
  );
}
