import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CookieConsent from './components/CookieConsent';
import Home from './pages/Home';
import MovieDetail from './pages/MovieDetail';
import Browse from './pages/Browse';
import Legal from './pages/Legal';
import { trackVisit } from './lib/cookies';

function ScrollToTop() {
  const { pathname, search } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
  }, [pathname, search]);
  return null;
}

function VisitTracker() {
  const { pathname } = useLocation();
  useEffect(() => {
    try { trackVisit(); } catch { /* ignore */ }
  }, [pathname]);
  return null;
}

function NotFound() {
  return (
    <div className="mx-auto max-w-lg py-20 text-center page-enter">
      <p className="text-5xl">🛸</p>
      <h1 className="mt-4 text-3xl font-extrabold text-white">Lost in the vault?</h1>
      <p className="mt-2 text-sm text-gray-400">That page doesn&apos;t exist, but thousands of movies do.</p>
      <div className="mt-6 flex justify-center gap-2">
        <a href="/" className="rounded-lg bg-yellow-500 px-5 py-2.5 font-semibold text-black hover:bg-yellow-400">Back home</a>
        <a href="/trending" className="rounded-lg border border-white/15 px-5 py-2.5 font-semibold text-white hover:bg-white/10">Trending</a>
      </div>
    </div>
  );
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <VisitTracker />
      <div className="flex min-h-screen flex-col bg-gradient-to-b from-gray-950 via-gray-950 to-black text-white">
        <Navbar />
        <main className="w-full flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/movie/:id" element={<MovieDetail />} />
            {/* Every header/footer nav link renders a filtered listing page */}
            <Route path="/trending" element={<Browse key="trending" category="trending" />} />
            <Route path="/popular" element={<Browse key="popular" category="popular" />} />
            <Route path="/top-rated" element={<Browse key="top-rated" category="top-rated" />} />
            <Route path="/upcoming" element={<Browse key="upcoming" category="upcoming" />} />
            <Route path="/now-playing" element={<Browse key="now-playing" category="now-playing" />} />
            <Route path="/search" element={<Browse key="search" category="search" />} />
            <Route path="/privacy" element={<Legal />} />
            <Route path="/terms" element={<Legal />} />
            <Route path="/cookies" element={<Legal />} />
            <Route path="/about" element={<Legal />} />
            <Route path="/contact" element={<Legal />} />
            {/* Deep legacy links fall back to their listing page */}
            <Route path="/trending/*" element={<Navigate to="/trending" replace />} />
            <Route path="/popular/*" element={<Navigate to="/popular" replace />} />
            <Route path="/top-rated/*" element={<Navigate to="/top-rated" replace />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
        <CookieConsent />
      </div>
    </Router>
  );
}

export default App;
