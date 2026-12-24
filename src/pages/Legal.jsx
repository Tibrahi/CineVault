import { Link, useLocation } from 'react-router-dom';

const DOCS = {
  '/privacy': {
    title: 'Privacy Policy',
    updated: 'December 2026',
    body: [
      ['What we collect', 'CineVault shows public movie data from TMDB. We store only what you choose: cookie consent preferences, an anonymous visitor ID and a visit count (when you allow analytics), and UI preferences such as your cookie choice. We do not run accounts and do not ask for your name, email or payment details.'],
      ['How we use it', 'Necessary cookies keep the site working and remember your consent. If you accept analytics, the anonymous visitor cookie helps us count visits per device so we can see which pages are useful. Marketing cookies, when accepted, are only used to personalise rows and recommendations on your device.'],
      ['Third parties', 'Posters, backdrops and streaming availability come from TMDB; trailers play through YouTube embeds. Those services apply their own privacy policies when you click through or play a video. Social icons in the footer link to the respective platforms.'],
      ['Your choices', 'Open “Cookie settings” in the footer at any time to change or withdraw consent. Rejecting analytics deletes the visit-count cookie on your device.'],
      ['Contact', 'Questions about this policy? Visit the Contact page and send us a message.'],
    ],
  },
  '/terms': {
    title: 'Terms of Service',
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
    updated: 'December 2026',
    body: [
      ['Our mission', 'CineVault makes movie discovery feel alive: a fast, animated guide over live TMDB data — trending rails, top-rated picks, coming-soon lists, search, trailers and streaming pointers in one dark, cinematic interface.'],
      ['Where data comes from', 'Listings, artwork, ratings and watch providers come from The Movie Database (TMDB). Trailers are official YouTube embeds. Availability varies by country.'],
      ['Principles', 'Fast by default (native fetch, lazy images, skeletons), honest about sources, and respectful of privacy — analytics only with consent.'],
    ],
  },
  '/contact': {
    title: 'Contact',
    updated: 'December 2026',
    body: [
      ['Say hello', 'For corrections, broken trailers, takedown requests or ideas, email hello@cinevault.example. Include the movie title and CineVault link (e.g. /movie/550) so we can find it quickly.'],
      ['Response time', 'We read everything and typically reply within a few business days.'],
      ['Press & data', 'For data questions, cite TMDB as the source. For press, include “CineVault” and the page URL you are writing about.'],
    ],
  },
};

export default function Legal() {
  const { pathname } = useLocation();
  const doc = DOCS[pathname] || DOCS['/about'];
  return (
    <div className="page-enter mx-auto w-full max-w-3xl px-4 py-10 sm:px-6">
      <p className="text-xs font-semibold uppercase tracking-widest text-yellow-500">CineVault</p>
      <h1 className="mt-1 text-3xl font-extrabold text-white sm:text-4xl">{doc.title}</h1>
      <p className="mt-1 text-xs text-gray-500">Last updated {doc.updated}</p>
      <div className="mt-6 space-y-5">
        {doc.body.map(([h, p]) => (
          <section key={h} className="rounded-2xl border border-white/10 bg-white/[.03] p-5">
            <h2 className="font-bold text-white">{h}</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-gray-300">{p}</p>
          </section>
        ))}
      </div>
      <div className="mt-8 flex flex-wrap gap-2 text-sm">
        <Link to="/privacy" className="rounded-full bg-white/5 px-4 py-1.5 text-gray-300 ring-1 ring-white/10 hover:text-yellow-400">Privacy</Link>
        <Link to="/terms" className="rounded-full bg-white/5 px-4 py-1.5 text-gray-300 ring-1 ring-white/10 hover:text-yellow-400">Terms</Link>
        <Link to="/cookies" className="rounded-full bg-white/5 px-4 py-1.5 text-gray-300 ring-1 ring-white/10 hover:text-yellow-400">Cookies</Link>
        <Link to="/" className="rounded-full bg-yellow-500 px-4 py-1.5 font-semibold text-black hover:bg-yellow-400">Back home</Link>
      </div>
    </div>
  );
}
