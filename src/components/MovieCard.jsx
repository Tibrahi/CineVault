import { useState } from 'react';
import { Link } from 'react-router-dom';
import { img } from '../lib/tmdb';

function MovieCard({ movie }) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const title = movie.title || movie.name || 'Untitled';
  const year = (movie.release_date || movie.first_air_date || '').slice(0, 4) || 'N/A';
  const poster = img(movie.poster_path, 'w500');

  return (
    <div className="movie-card group w-40 flex-none sm:w-56 lg:w-64">
      <Link to={`/movie/${movie.id}`} aria-label={`View details for ${title}`}>
        <div className="relative aspect-[2/3] overflow-hidden rounded-xl bg-gray-800 shadow-lg ring-1 ring-white/10 transition-all duration-300 group-hover:-translate-y-1.5 group-hover:shadow-2xl group-hover:shadow-yellow-500/10 group-hover:ring-yellow-500/30">
          {!loaded && !failed && (
            <div className="skeleton absolute inset-0" aria-hidden />
          )}
          {poster && !failed ? (
            <img
              src={poster}
              alt={title}
              loading="lazy"
              onLoad={() => setLoaded(true)}
              onError={() => setFailed(true)}
              className={`h-full w-full object-cover transition-all duration-500 group-hover:scale-105 ${loaded ? 'opacity-100' : 'opacity-0'}`}
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-gray-800 to-gray-900 p-4 text-center">
              <span className="text-3xl">🎬</span>
              <span className="line-clamp-3 text-sm font-medium text-gray-300">{title}</span>
            </div>
          )}

          <div className="absolute left-2 top-2 flex items-center gap-1 rounded-full bg-black/70 px-2 py-1 text-xs font-semibold text-yellow-400 backdrop-blur">
            <svg className="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
            {typeof movie.vote_average === 'number' ? movie.vote_average.toFixed(1) : 'N/A'}
          </div>

          <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/95 via-black/40 to-transparent p-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100">
            <h3 className="line-clamp-2 text-sm font-semibold text-white sm:text-base">{title}</h3>
            <p className="mt-0.5 text-xs text-gray-300">{year}</p>
            <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-gray-300">{movie.overview || 'No overview available.'}</p>
            <span className="mt-2 inline-flex items-center text-xs font-semibold text-yellow-400">
              View Details
              <svg className="ml-1 h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
            </span>
          </div>
        </div>
      </Link>
      <div className="mt-2 px-0.5 sm:hidden">
        <p className="truncate text-xs font-medium text-gray-200">{title}</p>
        <p className="text-[11px] text-gray-500">{year}</p>
      </div>
    </div>
  );
}

export default MovieCard;
