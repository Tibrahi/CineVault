import { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import MovieCard from '../components/MovieCard';
import Pagination from '../components/Pagination';
import { tmdb } from '../lib/tmdb';

const CONFIG = {
  trending: { title: 'Trending Now', sub: 'What everyone is watching today.', fetch: (p) => tmdb.trending(p) },
  popular: { title: 'Popular Movies', sub: 'Crowd favourites, updated daily.', fetch: (p) => tmdb.popular(p) },
  'top-rated': { title: 'Top Rated', sub: 'The highest-rated films of all time.', fetch: (p) => tmdb.topRated(p) },
  upcoming: { title: 'Coming Soon', sub: 'Upcoming releases to watch for.', fetch: (p) => tmdb.upcoming(p) },
  'now-playing': { title: 'Now Playing', sub: 'In cinemas right now.', fetch: (p) => tmdb.nowPlaying(p) },
};

// TMDB only serves the first 500 pages of any listing.
const MAX_PAGE = 500;

function useQueryParam(name) {
  return new URLSearchParams(useLocation().search).get(name) || '';
}

export default function Browse({ category }) {
  const query = useQueryParam('q');
  const navigate = useNavigate();
  const topRef = useRef(null);
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalResults, setTotalResults] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const isSearch = category === 'search';
  const conf = CONFIG[category];

  // Reset to page 1 whenever the browsed collection changes (render-phase
  // adjustment per React docs: store previous key, reset when it changes).
  const collectionKey = `${category}|${query}`;
  const [prevKey, setPrevKey] = useState(collectionKey);
  if (prevKey !== collectionKey) {
    setPrevKey(collectionKey);
    setMovies([]);
    setPage(1);
    setTotalPages(1);
    setTotalResults(0);
  }

  useEffect(() => {
    let cancelled = false;
    const run = async () => {
      try {
        setLoading(true);
        setError(null);
        let res;
        if (isSearch) {
          if (!query.trim()) { setMovies([]); setTotalPages(1); setTotalResults(0); return; }
          res = await tmdb.search(query, page);
        } else if (conf) {
          res = await conf.fetch(page);
        } else {
          throw new Error('Unknown category');
        }
        if (cancelled) return;
        setMovies(res.results || []);
        setTotalPages(Math.min(res.total_pages || 1, MAX_PAGE));
        setTotalResults(res.total_results || 0);
      } catch (e) {
        if (!cancelled) setError(e.message || 'Failed to load titles.');
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    run();
    return () => { cancelled = true; };
  }, [category, query, page, isSearch, conf]);

  const gotoPage = (p) => {
    setPage(p);
    topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const heading = isSearch ? (query ? `Results for “${query}”` : 'Search Movies') : conf?.title || 'Browse';
  const sub = isSearch
    ? (totalResults > 0 ? `${totalResults.toLocaleString()} titles found · page ${page} of ${totalPages}` : 'Type a title above to search the vault.')
    : `${conf?.sub || ''} · page ${page} of ${totalPages}`;

  return (
    <div ref={topRef} className="mx-auto min-h-[60vh] w-full max-w-[1440px] scroll-mt-20 px-4 py-8 sm:px-6 lg:px-8">
      <div className="page-enter">
        <p className="text-xs font-semibold uppercase tracking-widest text-yellow-500">CineVault · Browse</p>
        <h1 className="mt-1 text-3xl font-extrabold text-white sm:text-4xl">{heading}</h1>
        <p className="mt-1 text-sm text-gray-400">{sub}</p>
      </div>

      {!isSearch && (
        <div className="mt-5 flex flex-wrap gap-2" role="tablist" aria-label="Filter by category">
          {Object.entries(CONFIG).map(([key, c]) => (
            <button
              key={key}
              role="tab"
              aria-selected={key === category}
              onClick={() => navigate(`/${key}`)}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${key === category ? 'bg-yellow-500 text-black' : 'bg-white/5 text-gray-300 ring-1 ring-white/10 hover:bg-white/10 hover:text-white'}`}
            >
              {c.title}
            </button>
          ))}
        </div>
      )}

      {loading ? (
        <div className="mt-8 grid grid-cols-3 gap-4 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6">
          {Array.from({ length: 12 }).map((_, i) => <div key={i} className="skeleton aspect-[2/3] rounded-xl" />)}
        </div>
      ) : error ? (
        <div className="mt-10 text-center">
          <p className="text-red-400">{error}</p>
          <button onClick={() => setPage(1)} className="mt-4 rounded-lg bg-yellow-500 px-4 py-2 font-semibold text-black hover:bg-yellow-400">Retry</button>
        </div>
      ) : movies.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-dashed border-white/15 bg-white/[.02] p-10 text-center">
          <p className="text-4xl">🍿</p>
          <p className="mt-3 font-semibold text-white">No titles found</p>
          <p className="mt-1 text-sm text-gray-400">Try a different search or category.</p>
        </div>
      ) : (
        <>
          <div className="mt-8 grid grid-cols-3 gap-4 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6">
            {movies.map((m) => (
              <div key={m.id} className="[&>div]:w-full">
                <MovieCard movie={m} />
              </div>
            ))}
          </div>
          <Pagination page={page} totalPages={totalPages} onChange={gotoPage} />
        </>
      )}
    </div>
  );
}
