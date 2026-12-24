const API_URL = 'https://api.themoviedb.org/3';
const API_KEY = import.meta.env.VITE_TMDB_API_KEY || 'caf89c72858b353b35d1805bcbf97a0d';
const IMG = 'https://image.tmdb.org/t/p';

async function get(path, params = {}) {
  const url = new URL(`${API_URL}${path}`);
  url.searchParams.set('api_key', API_KEY);
  url.searchParams.set('language', 'en-US');
  for (const [k, v] of Object.entries(params)) {
    if (v !== undefined && v !== null && v !== '') url.searchParams.set(k, String(v));
  }
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), 15000);
  try {
    const res = await fetch(url.toString(), { signal: ctrl.signal });
    if (!res.ok) {
      const text = await res.text().catch(() => '');
      throw new Error(`TMDB ${res.status}: ${text.slice(0, 120) || res.statusText}`);
    }
    return await res.json();
  } finally {
    clearTimeout(t);
  }
}

export const img = (path, size = 'w500') => (path ? `${IMG}/${size}${path}` : null);

export const tmdb = {
  trending: (page = 1) => get('/trending/movie/day', { page }),
  popular: (page = 1) => get('/movie/popular', { page }),
  topRated: (page = 1) => get('/movie/top_rated', { page }),
  upcoming: (page = 1) => get('/movie/upcoming', { page }),
  nowPlaying: (page = 1) => get('/movie/now_playing', { page }),
  search: (query, page = 1) => get('/search/movie', { query, page, include_adult: 'false' }),
  movie: (id) =>
    get(`/movie/${id}`, { append_to_response: 'videos,credits,watch/providers,similar,recommendations' }),
  tv: (id) =>
    get(`/tv/${id}`, { append_to_response: 'videos,credits,watch/providers,similar,recommendations' }),
  videos: (id) => get(`/movie/${id}/videos`),
};

export async function fetchMovieOrTv(id) {
  // Try movie first, fall back to TV — mirrors previous behaviour without axios
  try {
    const data = await tmdb.movie(id);
    return { type: 'movie', data };
  } catch {
    const data = await tmdb.tv(id);
    return { type: 'tv', data };
  }
}
