import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import MovieCard from '../components/MovieCard';
import { tmdb, img } from '../lib/tmdb';
import { useReveal } from '../hooks/useReveal';

function SkeletonRow({ title }) {
  return (
    <div className="mb-10 px-4 sm:px-6 lg:px-8">
      <div className="mb-5 h-7 w-48 animate-pulse rounded bg-white/10" />
      <div className="flex gap-4 overflow-hidden">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="w-40 flex-none sm:w-56 lg:w-64">
            <div className="skeleton aspect-[2/3] rounded-xl" />
          </div>
        ))}
      </div>
      <span className="sr-only">{title} loading</span>
    </div>
  );
}

function MovieRow({ title, movies, link }) {
  const scroller = useRef(null);
  const scrollBy = (dir) => scroller.current?.scrollBy({ left: dir * 560, behavior: 'smooth' });
  if (!movies || movies.length === 0) return null;
  return (
    <section className="reveal mb-10 px-4 sm:px-6 lg:px-8">
      <div className="mb-4 flex items-end justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white sm:text-2xl">{title}</h2>
          <div className="mt-1 h-0.5 w-12 rounded bg-gradient-to-r from-yellow-400 to-transparent" />
        </div>
        <div className="flex items-center gap-2">
          {link && <Link to={link} className="hidden text-sm font-medium text-yellow-400 hover:text-yellow-300 sm:inline">View all →</Link>}
          <button onClick={() => scrollBy(-1)} aria-label={`Scroll ${title} left`} className="rounded-full border border-white/10 bg-white/5 p-2 text-gray-300 transition hover:border-yellow-500/50 hover:text-yellow-400">←</button>
          <button onClick={() => scrollBy(1)} aria-label={`Scroll ${title} right`} className="rounded-full border border-white/10 bg-white/5 p-2 text-gray-300 transition hover:border-yellow-500/50 hover:text-yellow-400">→</button>
        </div>
      </div>
      <div className="relative">
        <div ref={scroller} className="movie-scrollbar flex gap-4 overflow-x-auto scroll-smooth pb-2">
          {movies.map((m) => <MovieCard key={m.id} movie={m} />)}
        </div>
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-gray-950 to-transparent" />
      </div>
    </section>
  );
}

function Hero({ movies }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = movies.length;

  useEffect(() => {
    if (paused || count <= 1) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % count), 6000);
    return () => clearInterval(t);
  }, [paused, count]);

  const go = useCallback((d) => setIndex((i) => (i + d + count) % count), [count]);
  const movie = movies[index];
  const backdrop = useMemo(() => img(movie?.backdrop_path, 'original') || img(movie?.poster_path, 'original'), [movie]);

  if (!movie) return null;
  return (
    <section
      className="hero-zoom relative h-[72vh] min-h-[480px] w-full overflow-hidden sm:h-[82vh]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label="Trending highlights"
    >
      {backdrop ? (
        <img key={movie.id} src={backdrop} alt="" aria-hidden className="hero-img absolute inset-0 h-full w-full object-cover" />
      ) : (
        <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-black" />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/45 to-gray-950/10" />
      <div className="absolute inset-0 bg-gradient-to-r from-gray-950/80 via-transparent to-transparent" />

      <div className="absolute inset-x-0 bottom-0 p-6 md:p-12">
        <div className="mx-auto max-w-[1440px]">
          <p className="hero-text mb-3 inline-flex items-center gap-2 rounded-full bg-yellow-500/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-yellow-300 ring-1 ring-yellow-500/30" style={{ animationDelay: '.05s' }}>
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-yellow-400" /> #{index + 1} Trending today
          </p>
          <h1 key={`t-${movie.id}`} className="hero-text max-w-3xl text-4xl font-extrabold leading-tight text-white drop-shadow-lg md:text-6xl" style={{ animationDelay: '.12s' }}>
            {movie.title || movie.name}
          </h1>
          <div className="hero-text mt-3 flex flex-wrap items-center gap-3 text-sm text-gray-300" style={{ animationDelay: '.2s' }}>
            <span className="inline-flex items-center gap-1 font-semibold text-yellow-400">★ {movie.vote_average?.toFixed(1) ?? 'N/A'}</span>
            <span>{(movie.release_date || movie.first_air_date || '').slice(0, 4)}</span>
            <span className="rounded bg-white/10 px-2 py-0.5 text-xs">HD</span>
          </div>
          <p key={`o-${movie.id}`} className="hero-text mt-4 line-clamp-3 max-w-2xl text-sm leading-relaxed text-gray-300 md:text-lg" style={{ animationDelay: '.28s' }}>
            {movie.overview}
          </p>
          <div className="hero-text mt-6 flex flex-wrap gap-3" style={{ animationDelay: '.36s' }}>
            <Link to={`/movie/${movie.id}`} className="inline-flex items-center gap-2 rounded-xl bg-yellow-500 px-6 py-3 font-semibold text-black shadow-lg shadow-yellow-500/25 transition hover:-translate-y-0.5 hover:bg-yellow-400">
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20"><path d="M10 0a10 10 0 100 20 10 10 0 000-20zm-2 14.5v-9l6 4.5-6 4.5z" /></svg>
              Watch Now
            </Link>
            <Link to="/trending" className="inline-flex items-center rounded-xl border border-white/20 bg-white/5 px-6 py-3 font-semibold text-white backdrop-blur transition hover:bg-white/10">
              Browse all
            </Link>
          </div>
          <div className="mt-6 flex items-center gap-2">
            {movies.slice(0, 6).map((m, i) => (
              <button
                key={m.id}
                onClick={() => setIndex(i)}
                aria-label={`Show ${m.title || m.name}`}
                className={`h-1.5 rounded-full transition-all duration-300 ${i === index ? 'w-8 bg-yellow-400' : 'w-3 bg-white/30 hover:bg-white/60'}`}
              />
            ))}
            <div className="ml-3 hidden gap-1 sm:flex">
              <button onClick={() => go(-1)} aria-label="Previous highlight" className="rounded-full bg-white/10 px-2.5 py-1 text-white backdrop-blur transition hover:bg-white/20">‹</button>
              <button onClick={() => go(1)} aria-label="Next highlight" className="rounded-full bg-white/10 px-2.5 py-1 text-white backdrop-blur transition hover:bg-white/20">›</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Home() {
  const [data, setData] = useState({ trending: [], popular: [], topRated: [], upcoming: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const containerRef = useReveal([loading]);

  const load = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const [trending, popular, topRated, upcoming] = await Promise.all([
        tmdb.trending(), tmdb.popular(), tmdb.topRated(), tmdb.upcoming(),
      ]);
      setData({
        trending: trending.results || [],
        popular: popular.results || [],
        topRated: topRated.results || [],
        upcoming: upcoming.results || [],
      });
    } catch (err) {
      setError(err.message || 'Failed to fetch movies. Please try again later.');
    } finally {
      setLoading(false);
    }
  }, []);

  // Kick off the initial fetch on mount; load() writes the async result into state.
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => { load(); }, [load]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-950">
        <div className="flex h-[60vh] items-center justify-center gap-3">
          <div className="h-12 w-12 animate-spin rounded-full border-t-2 border-b-2 border-yellow-500" role="status" aria-label="Loading" />
          <p className="text-sm text-gray-400">Loading the vault…</p>
        </div>
        <SkeletonRow title="Trending" />
        <SkeletonRow title="Popular" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="mx-auto max-w-lg py-20 text-center">
        <p className="text-5xl">📡</p>
        <h1 className="mt-4 text-2xl font-bold text-white">Couldn&apos;t reach the movie vault</h1>
        <p className="mt-2 text-sm text-gray-400">{error}</p>
        <button onClick={load} className="mt-6 rounded-lg bg-yellow-500 px-5 py-2.5 font-semibold text-black transition hover:bg-yellow-400">
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div ref={containerRef} className="min-h-screen bg-gray-950">
      <Hero movies={data.trending.slice(0, 6)} />

      <div className="reveal mx-auto mt-8 grid max-w-[1440px] grid-cols-2 gap-3 px-4 sm:grid-cols-4 sm:px-6 lg:px-8">
        {[
          { n: data.trending.length * 3, l: 'Titles indexed' },
          { n: data.popular.length, l: 'Popular this week' },
          { n: data.topRated.length, l: 'Top rated picks' },
          { n: data.upcoming.length, l: 'Coming soon' },
        ].map((s) => (
          <div key={s.l} className="rounded-xl border border-white/10 bg-white/[.03] p-4 text-center backdrop-blur transition hover:border-yellow-500/30">
            <p className="text-2xl font-extrabold text-yellow-400">{s.n}+</p>
            <p className="mt-1 text-xs uppercase tracking-wider text-gray-400">{s.l}</p>
          </div>
        ))}
      </div>

      <div className="mx-auto max-w-[1440px] py-8">
        <MovieRow title="Trending Now" movies={data.trending} link="/trending" />
        <MovieRow title="Popular Movies" movies={data.popular} link="/popular" />
        <MovieRow title="Top Rated" movies={data.topRated} link="/top-rated" />
        <MovieRow title="Coming Soon" movies={data.upcoming} link="/upcoming" />
      </div>
    </div>
  );
}

export default Home;
