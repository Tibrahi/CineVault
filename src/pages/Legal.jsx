import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const DOCS = {
  '/privacy': {
    title: 'Privacy Policy',
    intro: 'How CineVault handles cookies, visitor counts and third-party embeds.',
    updated: 'December 2026',
    body: [
      ['What we collect', 'CineVault shows public movie data from TMDB. We store only what you choose: cookie consent preferences, an anonymous visitor ID and a visit count (when you allow analytics). We do not run accounts and do not ask for your name, email or payment details.'],
      ['How we use it', 'Necessary cookies keep the site working and remember your consent. If you accept analytics, the anonymous visitor cookie helps us count visits per device so we can see which pages are useful. Marketing cookies, when accepted, are only used to personalise rows and recommendations on your device.'],
      ['Third parties', 'Posters, backdrops and streaming availability come from TMDB; trailers play through YouTube embeds. Those services apply their own privacy policies when you click through or play a video. Social icons in the footer link to the respective platforms.'],
      ['Your choices', 'Open “Cookie settings” in the footer at any time to change or withdraw consent. Rejecting analytics deletes the visit-count cookie on your device.'],
      ['Contact', 'Questions about this policy? Visit the Contact page and send us a message.'],
    ],
  },
  '/terms': {
    title: 'Terms of Service',
    intro: 'The ground rules for using CineVault for personal movie discovery.',
    updated: 'December 2026',
    body: [
      ['What CineVault is', 'CineVault is a discovery guide: it helps you find movies and TV shows, watch trailers, and see where titles are available. We do not host films or sell streams. Availability shown comes from TMDB and third-party providers and can change.'],
      ['Acceptable use', 'Use the site for personal, non-commercial discovery. Do not scrape aggressively, attempt to bypass rate limits, or misrepresent the service. External streaming and social links are governed by their own terms.'],
      ['Content', 'Movie data, artwork and videos belong to their respective owners and are shown for identification under the TMDB terms. Trailers are embedded from YouTube and subject to YouTube’s terms.'],
      ['No warranty', 'The service is provided “as is”. We work to keep listings accurate, but showtimes, catalogues and prices can change without notice.'],
    ],
  },
  '/cookies': {
    title: 'Cookie Policy',
    intro: 'Every cookie CineVault sets, what it does, and how to control it.',
    updated: 'December 2026',
    body: [
      ['Necessary (always on)', 'cv_consent_v1 remembers your cookie choice for 12 months. cv_visitor_v1 is a random anonymous ID (up to 2 years) so repeat visits from the same device can be recognised without identifying you.'],
      ['Analytics (optional)', 'cv_visits_v1 counts visits on this device and a short recent-visit log is kept in localStorage (cv_visit_log, last 50 entries). These are only set when you accept analytics. Rejecting clears them.'],
      ['Marketing (optional)', 'When accepted, used only on-device to personalise rows. No ad profiles are built or sold.'],
      ['Managing cookies', 'Use the “Cookie settings” button in the footer to accept, reject or customise. You can also clear cookies in your browser at any time — the banner will simply ask again.'],
    ],
  },
  '/about': {
    title: 'About CineVault',
    intro: 'A fast, animated guide to movies and TV over live TMDB data.',
    updated: 'December 2026',
    body: [
      ['Our mission', 'CineVault makes movie discovery feel alive: a fast, animated guide over live TMDB data — trending rails, top-rated picks, coming-soon lists, search, trailers and streaming pointers in one dark, cinematic interface.'],
      ['Where data comes from', 'Listings, artwork, ratings and watch providers come from The Movie Database (TMDB). Trailers are official YouTube embeds. Availability varies by country.'],
      ['Principles', 'Fast by default (native fetch, lazy images, skeletons), honest about sources, and respectful of privacy — analytics only with consent.'],
    ],
  },
  '/contact': {
    title: 'Contact',
    intro: 'Corrections, broken trailers, takedowns and ideas — all welcome.',
    updated: 'December 2026',
    body: [
      ['Say hello', 'For corrections, broken trailers, takedown requests or ideas, email hello@cinevault.example. Include the movie title and CineVault link (e.g. /movie/550) so we can find it quickly.'],
      ['Response time', 'We read everything and typically reply within a few business days.'],
      ['Press & data', 'For data questions, cite TMDB as the source. For press, include “CineVault” and the page URL you are writing about.'],
    ],
  },
};

const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const TABS = [
  ['/about', 'About'],
  ['/contact', 'Contact'],
  ['/privacy', 'Privacy'],
  ['/terms', 'Terms'],
  ['/cookies', 'Cookies'],
];

export default function Legal() {
  const { pathname } = useLocation();
  const doc = DOCS[pathname] || DOCS['/about'];
  const [active, setActive] = useState(null);
  const [progress, setProgress] = useState(0);

  const sections = useMemo(() => doc.body.map(([h]) => ({ heading: h, id: slug(h) })), [doc]);

  // Scroll-spy: highlight the section currently in view.
  useEffect(() => {
    const els = sections.map((s) => document.getElementById(`doc-${s.id}`)).filter(Boolean);
    if (!('IntersectionObserver' in window) || els.length === 0) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(e.target.id.replace(/^doc-/, ''));
        }
      },
      { rootMargin: '-20% 0px -65% 0px' }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname, sections]);

  // Reading progress bar.
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      setProgress(max > 0 ? Math.min(100, (h.scrollTop / max) * 100) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [pathname]);

  const jump = (e, id) => {
    e.preventDefault();
    document.getElementById(`doc-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.history.replaceState(null, '', `${pathname}#${id}`);
  };

  return (
    <div className="page-enter relative">
      {/* Reading progress */}
      <div className="fixed inset-x-0 top-16 z-40 h-0.5 bg-transparent" aria-hidden>
        <div className="h-full bg-gradient-to-r from-yellow-400 to-amber-500 transition-[width]" style={{ width: `${progress}%` }} />
      </div>

      {/* Full-length hero band */}
      <div className="border-b border-white/10 bg-gradient-to-b from-yellow-500/[.07] to-transparent">
        <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
          <p className="text-xs font-semibold uppercase tracking-widest text-yellow-500">CineVault · Company & Legal</p>
          <h1 className="mt-1 text-3xl font-extrabold text-white sm:text-5xl">{doc.title}</h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-gray-300 sm:text-base">{doc.intro}</p>
          <p className="mt-2 text-xs text-gray-500">Last updated {doc.updated}</p>
          <div className="mt-5 flex flex-wrap gap-2 text-sm">
            {TABS.map(([to, label]) => (
              <Link
                key={to}
                to={to}
                className={`rounded-full px-4 py-1.5 font-medium transition ${to === pathname ? 'bg-yellow-500 text-black' : 'bg-white/5 text-gray-300 ring-1 ring-white/10 hover:bg-white/10 hover:text-white'}`}
              >
                {label}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Full-length body: sticky contents + long-form sections */}
      <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[240px_1fr]">
        <aside className="hidden lg:block">
          <nav className="sticky top-24 space-y-1 rounded-2xl border border-white/10 bg-white/[.02] p-4" aria-label="On this page">
            <p className="px-2 pb-2 text-xs font-bold uppercase tracking-widest text-gray-500">On this page</p>
            {sections.map((s) => (
              <a
                key={s.id}
                href={`${pathname}#${s.id}`}
                onClick={(e) => jump(e, s.id)}
                aria-current={active === s.id ? 'true' : undefined}
                className={`block rounded-lg px-3 py-2 text-sm transition ${active === s.id ? 'bg-yellow-500/15 font-semibold text-yellow-300' : 'text-gray-400 hover:bg-white/5 hover:text-white'}`}
              >
                {s.heading}
              </a>
            ))}
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="mt-2 w-full rounded-lg border border-white/10 px-3 py-2 text-left text-sm text-gray-400 transition hover:bg-white/5 hover:text-white"
            >
              ↑ Back to top
            </button>
          </nav>
        </aside>

        <div className="min-w-0">
          <div className="space-y-6">
            {doc.body.map(([h, p], i) => (
              <section
                key={h}
                id={`doc-${slug(h)}`}
                className="reveal is-visible scroll-mt-24 rounded-2xl border border-white/10 bg-white/[.03] p-6 sm:p-8"
              >
                <p className="text-xs font-bold text-yellow-500/80">{String(i + 1).padStart(2, '0')}</p>
                <h2 className="mt-1 text-xl font-bold text-white sm:text-2xl">{h}</h2>
                <p className="mt-2 max-w-none text-sm leading-loose text-gray-300 sm:text-[15px]">{p}</p>
              </section>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-yellow-500/20 bg-gradient-to-br from-yellow-500/10 to-transparent p-5">
            <p className="text-sm text-gray-300">Finished reading? Keep exploring the vault.</p>
            <div className="flex gap-2 text-sm">
              <Link to="/trending" className="rounded-lg bg-yellow-500 px-4 py-2 font-semibold text-black hover:bg-yellow-400">Browse trending</Link>
              <Link to="/" className="rounded-lg border border-white/15 px-4 py-2 font-semibold text-white hover:bg-white/10">Home</Link>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile back-to-top */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Back to top"
        className="fixed bottom-5 right-5 z-40 rounded-full bg-yellow-500 p-3 text-black shadow-lg shadow-yellow-500/30 transition hover:bg-yellow-400 lg:hidden"
      >
        ↑
      </button>
    </div>
  );
}
