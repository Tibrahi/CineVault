import { Link } from 'react-router-dom';
import { Logo } from './Logo';

const BROWSE = [
  { to: '/trending', label: 'Trending Now' },
  { to: '/popular', label: 'Popular Movies' },
  { to: '/top-rated', label: 'Top Rated' },
  { to: '/upcoming', label: 'Coming Soon' },
  { to: '/search?q=', label: 'Search Movies' },
];

const COMPANY = [
  { to: '/about', label: 'About CineVault' },
  { to: '/contact', label: 'Contact' },
  { to: '/privacy', label: 'Privacy Policy' },
  { to: '/terms', label: 'Terms of Service' },
  { to: '/cookies', label: 'Cookie Policy' },
];

function Footer() {
  const openCookieSettings = () => window.dispatchEvent(new Event('cv:open-cookie-settings'));

  return (
    <footer className="border-t border-gray-800 bg-gray-950">
      <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Logo />
              <span className="text-2xl font-bold text-white">CineVault</span>
            </div>
            <p className="text-sm leading-relaxed text-gray-400">
              Your ultimate destination for discovering and exploring movies and TV shows — live data from TMDB with
              trailers, ratings and streaming guides.
            </p>
            <button
              onClick={openCookieSettings}
              className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs font-medium text-gray-300 transition hover:border-yellow-500/50 hover:text-yellow-400"
            >
              🍪 Cookie settings
            </button>
          </div>

          <div>
            <h3 className="mb-4 text-lg font-semibold text-white">Browse</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-400 transition-colors hover:text-yellow-500">Home</Link>
              </li>
              {BROWSE.map((l) => (
                <li key={l.to + l.label}>
                  <Link to={l.to} className="text-gray-400 transition-colors hover:text-yellow-500">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-lg font-semibold text-white">Company & Legal</h3>
            <ul className="space-y-2">
              {COMPANY.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="text-gray-400 transition-colors hover:text-yellow-500">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-lg font-semibold text-white">Connect With Us</h3>
            <div className="flex space-x-3">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="rounded-lg bg-white/5 p-2 text-gray-400 transition hover:bg-yellow-500/15 hover:text-yellow-500">
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" /></svg>
              </a>
              <a href="https://x.com" target="_blank" rel="noopener noreferrer" aria-label="X" className="rounded-lg bg-white/5 p-2 text-gray-400 transition hover:bg-yellow-500/15 hover:text-yellow-500">
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M18.9 2H22l-6.77 7.74L23.2 22h-6.24l-4.89-6.4L6.47 22H3.34l7.24-8.28L1.2 2h6.4l4.42 5.85L18.9 2zm-1.1 18.1h1.72L7.7 3.8H5.86L17.8 20.1z" /></svg>
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="rounded-lg bg-white/5 p-2 text-gray-400 transition hover:bg-yellow-500/15 hover:text-yellow-500">
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.2c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.72 3.72 0 01-1.38-.9 3.72 3.72 0 01-.9-1.38c-.16-.42-.36-1.06-.41-2.23C2.21 15.58 2.2 15.2 2.2 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.21 8.8 2.2 12 2.2zm0 3.13a6.67 6.67 0 100 13.34 6.67 6.67 0 000-13.34zm0 11a4.33 4.33 0 110-8.66 4.33 4.33 0 010 8.66zm8.49-11.25a1.56 1.56 0 11-3.12 0 1.56 1.56 0 013.12 0z" /></svg>
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="rounded-lg bg-white/5 p-2 text-gray-400 transition hover:bg-yellow-500/15 hover:text-yellow-500">
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23.5 6.2a3.02 3.02 0 00-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.51A3.02 3.02 0 00.5 6.2 31.6 31.6 0 000 12a31.6 31.6 0 00.5 5.8 3.02 3.02 0 002.12 2.14c1.88.51 9.38.51 9.38.51s7.5 0 9.38-.51a3.02 3.02 0 002.12-2.14A31.6 31.6 0 0024 12a31.6 31.6 0 00-.5-5.8zM9.6 15.6V8.4L15.83 12 9.6 15.6z" /></svg>
              </a>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-gray-500">
              Movie data & artwork by TMDB. Trailers play via YouTube. This product uses the TMDB API but is not
              endorsed or certified by TMDB.
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-gray-800 pt-8 text-center text-sm text-gray-500 sm:flex-row sm:text-left">
          <p>&copy; {new Date().getFullYear()} CineVault. All rights reserved.</p>
          <div className="flex gap-4 text-xs">
            <Link to="/privacy" className="hover:text-yellow-500">Privacy</Link>
            <Link to="/terms" className="hover:text-yellow-500">Terms</Link>
            <Link to="/cookies" className="hover:text-yellow-500">Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
