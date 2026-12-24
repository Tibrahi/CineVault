import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { fetchMovieOrTv, img } from '../lib/tmdb';
import Pagination from '../components/Pagination';

function fmtRuntime(min) {
  if (!min || min <= 0) return 'N/A';
  return `${Math.floor(min / 60)}h ${min % 60}m`;
}

export default function MovieDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [content, setContent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');
  const [playingKey, setPlayingKey] = useState(null);
  const [heroLoaded, setHeroLoaded] = useState(false);
  const [videoPage, setVideoPage] = useState(1);
  const [similarPage, setSimilarPage] = useState(1);

  useEffect(() => {
    let cancelled = false;
    const run = async () => {
      try {
        setLoading(true);
        setError(null);
        setPlayingKey(null);
        setHeroLoaded(false);
        setVideoPage(1);
        setSimilarPage(1);
        if (!id) throw new Error('No title ID provided');
        const { type, data } = await fetchMovieOrTv(id);
        if (cancelled) return;
        const isMovie = type === 'movie';
        const videos = data.videos?.results?.filter((v) => v.site === 'YouTube') || [];
        const trailer = videos.find((v) => v.type === 'Trailer') || videos[0];
        const providers = data['watch/providers']?.results?.US || {};
        setContent({
          id: data.id,
          title: isMovie ? data.title : data.name,
          overview: data.overview || 'No overview available.',
          tagline: data.tagline,
          backdrop: img(data.backdrop_path, 'original'),
          poster: img(data.poster_path, 'w500'),
          rating: typeof data.vote_average === 'number' ? data.vote_average.toFixed(1) : 'N/A',
          votes: data.vote_count,
          year: ((isMovie ? data.release_date : data.first_air_date) || '').slice(0, 4) || 'N/A',
          runtime: isMovie ? fmtRuntime(data.runtime) : `${data.number_of_seasons ?? '?'} Season${data.number_of_seasons === 1 ? '' : 's'} · ${data.number_of_episodes ?? '?'} Episodes`,
          genres: (data.genres || []).map((g) => g.name),
          director: isMovie
            ? data.credits?.crew?.find((c) => c.job === 'Director')?.name || 'N/A'
            : (data.created_by || []).map((c) => c.name).join(', ') || 'N/A',
          cast: (data.credits?.cast || []).slice(0, 8),
          providers,
          type,
          videos,
          trailerKey: trailer?.key || null,
          similar: data.similar?.results || [],
          budget: data.budget,
          revenue: data.revenue,
          status: data.status,
        });
      } catch (e) {
        if (!cancelled) setError(e.message || 'Failed to fetch title details');
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    run();
    return () => { cancelled = true; };
  }, [id]);

  const trailerUrl = useMemo(
    () => (playingKey ? `https://www.youtube.com/embed/${playingKey}?autoplay=1&rel=0` : null),
    [playingKey]
  );

  if (loading) {
    return (
      <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6">
        <div className="skeleton h-[46vh] rounded-2xl" />
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          <div className="md:col-span-2 space-y-4">
            <div className="skeleton h-8 w-2/3 rounded" />
            <div className="skeleton h-24 rounded-xl" />
            <div className="skeleton h-40 rounded-xl" />
          </div>
          <div className="skeleton aspect-[2/3] rounded-xl" />
        </div>
      </div>
    );
  }

  if (error || !content) {
    return (
      <div className="mx-auto max-w-lg py-20 text-center">
        <p className="text-5xl">🎬</p>
        <h1 className="mt-4 text-2xl font-bold text-white">Title not found</h1>
        <p className="mt-2 text-sm text-gray-400">{error || 'This title could not be loaded.'}</p>
        <div className="mt-6 flex justify-center gap-2">
          <button onClick={() => navigate(-1)} className="rounded-lg bg-yellow-500 px-5 py-2.5 font-semibold text-black hover:bg-yellow-400">Go Back</button>
          <Link to="/" className="rounded-lg border border-white/15 px-5 py-2.5 font-semibold text-white hover:bg-white/10">Home</Link>
        </div>
      </div>
    );
  }

  const tabs = [
    ['overview', 'Overview'],
    ['videos', `Videos (${content.videos.length})`],
    ['similar', `More Like This (${content.similar.length})`],
  ];

  return (
    <div className="page-enter">
      {/* Hero */}
      <section className="relative min-h-[62vh] w-full overflow-hidden">
        {content.backdrop && (
          <img
            src={content.backdrop}
            alt=""
            aria-hidden
            onLoad={() => setHeroLoaded(true)}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${heroLoaded ? 'opacity-100' : 'opacity-0'}`}
          />
        )}
        {!heroLoaded && <div className="skeleton absolute inset-0" />}
        <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/55 to-gray-950/15" />
        <div className="absolute inset-0 bg-gradient-to-r from-gray-950/85 via-gray-950/20 to-transparent" />

        <div className="absolute inset-x-0 bottom-0">
          <div className="mx-auto flex w-full max-w-6xl flex-col gap-5 px-4 pb-8 sm:px-6 md:flex-row md:items-end">
            {content.poster && (
              <img src={content.poster} alt={`${content.title} poster`} loading="eager"
                className="hero-text w-32 shrink-0 rounded-xl shadow-2xl ring-1 ring-white/20 sm:w-44" />
            )}
            <div className="min-w-0">
              <button onClick={() => navigate(-1)} className="hero-text mb-2 inline-flex items-center gap-1 text-xs font-medium text-gray-300 transition hover:text-yellow-400">
                ← Back
              </button>
              <h1 className="hero-text text-3xl font-extrabold leading-tight text-white drop-shadow sm:text-5xl">{content.title}</h1>
              {content.tagline && <p className="hero-text mt-1 text-sm italic text-gray-300 sm:text-base">“{content.tagline}”</p>}
              <div className="hero-text mt-3 flex flex-wrap items-center gap-2 text-sm text-gray-200">
                <span className="inline-flex items-center gap-1 rounded-full bg-yellow-500/15 px-2.5 py-1 font-semibold text-yellow-300 ring-1 ring-yellow-500/30">★ {content.rating}</span>
                <span>{content.year}</span><span aria-hidden>·</span><span>{content.runtime}</span><span aria-hidden>·</span>
                <span className="capitalize">{content.type}</span>
                {content.status && <span className="rounded bg-white/10 px-2 py-0.5 text-xs">{content.status}</span>}
              </div>
              <div className="hero-text mt-2 flex flex-wrap gap-1.5">
                {content.genres.map((g) => (
                  <span key={g} className="rounded-full bg-white/10 px-2.5 py-1 text-xs text-gray-200 ring-1 ring-white/10">{g}</span>
                ))}
              </div>
              <div className="hero-text mt-4 flex flex-wrap gap-2">
                {content.trailerKey && (
                  <button onClick={() => setPlayingKey(content.trailerKey)}
                    className="inline-flex items-center gap-2 rounded-xl bg-yellow-500 px-5 py-2.5 font-semibold text-black shadow-lg shadow-yellow-500/25 transition hover:-translate-y-0.5 hover:bg-yellow-400">
                    ▶ Play Trailer
                  </button>
                )}
                <button onClick={() => setActiveTab('videos')}
                  className="rounded-xl border border-white/20 bg-white/5 px-5 py-2.5 font-semibold text-white backdrop-blur transition hover:bg-white/10">
                  All videos
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Body */}
      <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-8 sm:px-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <div className="flex gap-1 border-b border-white/10" role="tablist" aria-label="Title sections">
            {tabs.map(([key, label]) => (
              <button key={key} role="tab" aria-selected={activeTab === key} onClick={() => setActiveTab(key)}
                className={`-mb-px px-4 py-2.5 text-sm font-semibold transition ${activeTab === key ? 'border-b-2 border-yellow-500 text-yellow-400' : 'text-gray-400 hover:text-white'}`}>
                {label}
              </button>
            ))}
          </div>

          {activeTab === 'overview' && (
            <div className="page-enter mt-5 space-y-6">
              <p className="leading-relaxed text-gray-200">{content.overview}</p>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-white/10 bg-white/[.03] p-4">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-gray-400">{content.type === 'movie' ? 'Director' : 'Created by'}</h3>
                  <p className="mt-1 text-sm text-white">{content.director}</p>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/[.03] p-4">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-gray-400">Top cast</h3>
                  <p className="mt-1 text-sm text-white">{content.cast.map((c) => c.name).join(', ') || 'N/A'}</p>
                </div>
              </div>

              {content.cast.length > 0 && (
                <div>
                  <h3 className="mb-2 font-bold text-white">Cast</h3>
                  <div className="flex gap-3 overflow-x-auto pb-2">
                    {content.cast.map((p) => (
                      <div key={p.id} className="w-20 flex-none text-center">
                        {p.profile_path ? (
                          <img src={img(p.profile_path, 'w185')} alt={p.name} loading="lazy" className="aspect-[3/4] w-full rounded-lg object-cover ring-1 ring-white/10" />
                        ) : (
                          <div className="flex aspect-[3/4] w-full items-center justify-center rounded-lg bg-white/5 text-xl ring-1 ring-white/10">👤</div>
                        )}
                        <p className="mt-1 truncate text-[11px] font-medium text-gray-200">{p.name}</p>
                        <p className="truncate text-[10px] text-gray-500">{p.character}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {(content.providers.flatrate?.length > 0 || content.providers.rent?.length > 0 || content.providers.buy?.length > 0) && (
                <div>
                  <h3 className="mb-2 font-bold text-white">Where to watch (US)</h3>
                  {[['Stream', content.providers.flatrate], ['Rent', content.providers.rent], ['Buy', content.providers.buy]].map(([label, arr]) => (
                    arr && arr.length > 0 && (
                      <div key={label} className="mb-2">
                        <p className="text-xs uppercase tracking-wider text-gray-500">{label}</p>
                        <div className="mt-1 flex flex-wrap gap-2">
                          {arr.map((p) => (
                            <span key={p.provider_id} className="inline-flex items-center gap-2 rounded-full bg-white/5 px-3 py-1 text-xs text-gray-200 ring-1 ring-white/10">
                              {p.logo_path && <img src={img(p.logo_path, 'w92')} alt="" className="h-5 w-5 rounded-full" />}
                              {p.provider_name}
                            </span>
                          ))}
                        </div>
                      </div>
                    )
                  ))}
                </div>
              )}

              {content.type === 'movie' && (content.budget > 0 || content.revenue > 0) && (
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-xl border border-white/10 bg-white/[.03] p-4 text-sm"><span className="text-gray-500">Budget:</span> <strong className="text-white">{content.budget ? `$${content.budget.toLocaleString()}` : 'N/A'}</strong></div>
                  <div className="rounded-xl border border-white/10 bg-white/[.03] p-4 text-sm"><span className="text-gray-500">Revenue:</span> <strong className="text-white">{content.revenue ? `$${content.revenue.toLocaleString()}` : 'N/A'}</strong></div>
                </div>
              )}
            </div>
          )}

          {activeTab === 'videos' && (
            <div className="page-enter mt-5">
              {content.videos.length === 0 ? (
                <p className="rounded-xl border border-dashed border-white/15 p-8 text-center text-sm text-gray-400">No videos available for this title yet.</p>
              ) : (
                <>
                <p className="mb-3 text-xs text-gray-500">
                  Showing {Math.min((videoPage - 1) * 6 + 1, content.videos.length)}–{Math.min(videoPage * 6, content.videos.length)} of {content.videos.length} videos
                </p>
                <div className="grid gap-4 sm:grid-cols-2">
                  {content.videos.slice((videoPage - 1) * 6, videoPage * 6).map((v) => (
                    <button key={v.key} onClick={() => setPlayingKey(v.key)} className="group overflow-hidden rounded-xl border border-white/10 bg-white/[.03] text-left transition hover:border-yellow-500/40">
                      <div className="relative aspect-video bg-black">
                        <img src={`https://i.ytimg.com/vi/${v.key}/hqdefault.jpg`} alt={v.name} loading="lazy" className="h-full w-full object-cover opacity-90 transition group-hover:opacity-100" />
                        <span className="absolute inset-0 flex items-center justify-center">
                          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-yellow-500 text-lg text-black shadow-lg transition group-hover:scale-110">▶</span>
                        </span>
                      </div>
                      <div className="p-3">
                        <p className="truncate text-sm font-semibold text-white">{v.name}</p>
                        <p className="text-xs text-gray-500">{v.type} · {v.official ? 'Official' : 'YouTube'}</p>
                      </div>
                    </button>
                  ))}
                </div>
                <Pagination page={videoPage} totalPages={Math.ceil(content.videos.length / 6)} onChange={setVideoPage} />
                </>
              )}
            </div>
          )}

          {activeTab === 'similar' && (
            <div className="page-enter mt-5">
              {content.similar.length === 0 ? (
                <p className="rounded-xl border border-dashed border-white/15 p-8 text-center text-sm text-gray-400">No similar titles found.</p>
              ) : (
                <>
                <p className="mb-3 text-xs text-gray-500">
                  Showing {Math.min((similarPage - 1) * 12 + 1, content.similar.length)}–{Math.min(similarPage * 12, content.similar.length)} of {content.similar.length} titles
                </p>
                <div className="grid grid-cols-3 gap-4 sm:grid-cols-4">
                  {content.similar.slice((similarPage - 1) * 12, similarPage * 12).map((s) => (
                    <Link key={s.id} to={`/movie/${s.id}`} className="group">
                      {s.poster_path ? (
                        <img src={img(s.poster_path, 'w342')} alt={s.title || s.name} loading="lazy" className="aspect-[2/3] w-full rounded-lg object-cover ring-1 ring-white/10 transition group-hover:ring-yellow-500/40" />
                      ) : (
                        <div className="flex aspect-[2/3] items-center justify-center rounded-lg bg-white/5 p-2 text-center text-xs text-gray-400">No image</div>
                      )}
                      <p className="mt-1 truncate text-xs font-medium text-gray-200">{s.title || s.name}</p>
                    </Link>
                  ))}
                </div>
                <Pagination page={similarPage} totalPages={Math.ceil(content.similar.length / 12)} onChange={setSimilarPage} />
                </>
              )}
            </div>
          )}
        </div>

        <aside className="space-y-4">
          <div className="rounded-2xl border border-white/10 bg-white/[.03] p-5">
            <h3 className="font-bold text-white">Details</h3>
            <dl className="mt-3 space-y-2 text-sm">
              <div className="flex justify-between gap-3"><dt className="text-gray-500">Rating</dt><dd className="font-semibold text-yellow-400">★ {content.rating} ({content.votes?.toLocaleString() ?? 0})</dd></div>
              <div className="flex justify-between gap-3"><dt className="text-gray-500">Year</dt><dd className="text-gray-200">{content.year}</dd></div>
              <div className="flex justify-between gap-3"><dt className="text-gray-500">Length</dt><dd className="text-gray-200">{content.runtime}</dd></div>
              <div className="flex justify-between gap-3"><dt className="text-gray-500">Status</dt><dd className="text-gray-200">{content.status || 'N/A'}</dd></div>
            </dl>
          </div>
          <div className="overflow-hidden rounded-2xl border border-yellow-500/20 bg-gradient-to-br from-yellow-500/15 to-transparent p-5">
            <h3 className="font-bold text-white">Enjoying CineVault?</h3>
            <p className="mt-1 text-sm text-gray-300">Browse trending and top-rated rails, or search any title.</p>
            <div className="mt-3 flex gap-2">
              <Link to="/trending" className="flex-1 rounded-lg bg-yellow-500 px-3 py-2 text-center text-sm font-bold text-black hover:bg-yellow-400">Trending</Link>
              <Link to="/search?q=" className="flex-1 rounded-lg border border-white/15 px-3 py-2 text-center text-sm font-semibold text-white hover:bg-white/10">Search</Link>
            </div>
          </div>
        </aside>
      </div>

      {trailerUrl && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-4" role="dialog" aria-modal="true" aria-label={`${content.title} trailer`} onClick={() => setPlayingKey(null)}>
          <div className="video-modal w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
            <div className="mb-2 flex items-center justify-between">
              <p className="truncate text-sm font-semibold text-white">{content.title} — Trailer</p>
              <button onClick={() => setPlayingKey(null)} aria-label="Close trailer" className="rounded-full bg-white/10 p-2 text-white transition hover:bg-white/20">✕</button>
            </div>
            <div className="aspect-video overflow-hidden rounded-xl ring-1 ring-white/15">
              <iframe key={playingKey} src={trailerUrl} title={`${content.title} trailer`} className="h-full w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
