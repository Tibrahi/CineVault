import { useEffect, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import MovieCard from '../components/MovieCard';
import { tmdb } from '../lib/tmdb';

const CONFIG = {
  trending: { title: 'Trending Now', sub: 'What everyone is watching today.', fetch: (p) => tmdb.trending(p) },
  popular: { title: 'Popular Movies', sub: 'Crowd favourites, updated daily.', fetch: (p) => tmdb.popular(p) },
  'top-rated': { title: 'Top Rated', sub: 'The highest-rated films of all time.', fetch: (p) => tmdb.topRated(p) },
  upcoming: { title: 'Coming Soon', sub: 'Upcoming releases to watch for.', fetch: (p) => tmdb.upcoming(p) },
  'now-playing': { title: 'Now Playing', sub: 'In cinemas right now.', fetch: (p) => tmdb.nowPlaying(p) },
};

function useQuery() {
  return new URLSearchParams(useLocation().search);
}

export default function Browse() {
  const { category } = useParams();
  const query = useQuery().get('q') || '';
  const navigate = useNavigate();
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState(null);

  const isSearch = category === 'search';
  const conf = CONFIG[category];

  // Reset pagination when the browsed collection changes (render-phase
  // adjustment per React docs: store previous key, reset when it changes).
  const collectionKey = `${category}|${query}`;
  const [prevKey, setPrevKey] = useState(collectionKey);
  if (prevKey !== collectionKey) {
    setPrevKey(collectionKey);
    setMovies([]);
    setPage(1);
    setTotalPages(1);
  }

  useEffect(() => {
    let cancelled = false;
    const run = async () => {
      try {
        if (page === 1) setLoading(true); else setLoadingMore(true);
        setError(null);
        let res;
        if (isSearch) {
          if (!query.trim()) { setMovies([]); setTotalPages(1); return; }
          res = await tmdb.search(query, page);
        } else if (conf) {
          res = await conf.fetch(page);
        } else {
          throw new Error('Unknown category');
        }
        if (cancelled) return;
        setMovies((m) => (page === 1 ? (res.results || []) : [...m, ...(res.results || [])]));
        setTotalPages(res.total_pages || 1);
      } catch (e) {
        if (!cancelled) setError(e.message || 'Failed to load titles.');
      } finally {
        if (!cancelled) { setLoading(false); setLoadingMore(false); }
      }
    };
    run();
    return () => { cancelled = true; };
  }, [category, query, page, isSearch, conf]);

  const heading = isSearch ? `Results for “${query}”` : conf?.title || 'Browse';
  const sub = isSearch ? `${movies.length} titles found` : conf?.sub || '';

  return (
    <div className="mx-auto min-h-[60vh] w-full max-w-[1440px] px-4 py-8 sm:px-6 lg:px-8">
      <div className="page-enter">
        <p className="text-xs font-semibold uppercase tracking-widest text-yellow-500">CineVault · Browse</p>
        <h1 className="mt-1 text-3xl font-extrabold text-white sm:text-4xl">{heading}</h1>
        <p className="mt-1 text-sm text-gray-400">{sub}</p>
      </div>

      {!isSearch && (
        <div className="mt-5 flex flex-wrap gap-2">
          {Object.entries(CONFIG).map(([key, c]) => (
            <button
              key={key}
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
              <div key={m.id} className="reveal is-visible [&>div]:w-full">
                <MovieCard movie={m} />
              </div>
            ))}
          </div>
          {page < totalPages && (
            <div className="mt-8 text-center">
              <button
                onClick={() => setPage((p) => p + 1)}
                disabled={loadingMore}
                className="rounded-xl border border-yellow-500/40 px-6 py-2.5 font-semibold text-yellow-400 transition hover:bg-yellow-500 hover:text-black disabled:opacity-50"
              >
                {loadingMore ? 'Loading…' : `Load more (page ${page + 1} of ${totalPages})`}
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
