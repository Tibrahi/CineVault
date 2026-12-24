import { useEffect } from 'react';

// Full cinematic trailer player: near-fullscreen, backdrop blur, title bar.
export default function TrailerModal({ title, videoKey, onClose }) {
  // Only lock page scroll while the player is actually open. The host page
  // keeps this component mounted (rendering null) when closed, so an
  // unconditional lock would freeze scrolling on the whole detail page.
  useEffect(() => {
    if (!videoKey) return;
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose, videoKey]);

  if (!videoKey) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/95 p-3 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`${title} trailer`}
      onClick={onClose}
    >
      <div className="video-modal w-full max-w-6xl" onClick={(e) => e.stopPropagation()}>
        <div className="mb-3 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="truncate text-base font-bold text-white sm:text-lg">{title}</p>
            <p className="text-xs uppercase tracking-widest text-yellow-500">Official trailer · HD</p>
          </div>
          <button
            onClick={onClose}
            aria-label="Close trailer"
            className="shrink-0 rounded-full bg-white/10 p-2.5 text-white transition hover:rotate-90 hover:bg-yellow-500 hover:text-black"
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div className="overflow-hidden rounded-2xl bg-black shadow-2xl shadow-yellow-500/10 ring-1 ring-white/15">
          <div className="aspect-video w-full">
            <iframe
              key={videoKey}
              src={`https://www.youtube.com/embed/${videoKey}?autoplay=1&rel=0`}
              title={`${title} trailer`}
              className="h-full w-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
              allowFullScreen
            />
          </div>
        </div>
        <p className="mt-2 text-center text-xs text-gray-500">Press Esc or click outside to close · Fullscreen available in player controls</p>
      </div>
    </div>
  );
}
