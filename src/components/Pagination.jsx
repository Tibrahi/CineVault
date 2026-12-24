// Numbered pagination with a sliding window: 1 … 4 5 [6] 7 8 … 233
export default function Pagination({ page, totalPages, onChange }) {
  if (!totalPages || totalPages <= 1) return null;

  const pages = [];
  const push = (p) => { if (!pages.includes(p)) pages.push(p); };
  push(1);
  for (let p = page - 2; p <= page + 2; p++) {
    if (p > 1 && p < totalPages) push(p);
  }
  push(totalPages);

  const items = [];
  let prev = 0;
  for (const p of pages) {
    if (p - prev > 1) items.push('…');
    items.push(p);
    prev = p;
  }

  const btn =
    'min-w-10 rounded-lg px-3 py-2 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-40';

  return (
    <nav className="mt-10 flex flex-wrap items-center justify-center gap-1.5" aria-label="Pagination">
      <button
        className={`${btn} bg-white/5 text-gray-200 ring-1 ring-white/10 hover:bg-white/10 disabled:hover:bg-white/5`}
        disabled={page <= 1}
        onClick={() => onChange(1)}
        aria-label="First page"
      >
        «
      </button>
      <button
        className={`${btn} bg-white/5 text-gray-200 ring-1 ring-white/10 hover:bg-white/10 disabled:hover:bg-white/5`}
        disabled={page <= 1}
        onClick={() => onChange(page - 1)}
        aria-label="Previous page"
      >
        ‹ Prev
      </button>

      {items.map((p, i) =>
        p === '…' ? (
          <span key={`gap-${i}`} className="px-1 text-gray-600" aria-hidden>…</span>
        ) : (
          <button
            key={p}
            onClick={() => onChange(p)}
            aria-label={`Page ${p}`}
            aria-current={p === page ? 'page' : undefined}
            className={`${btn} ${p === page ? 'bg-yellow-500 text-black' : 'bg-white/5 text-gray-300 ring-1 ring-white/10 hover:bg-white/10 hover:text-white'}`}
          >
            {p}
          </button>
        )
      )}

      <button
        className={`${btn} bg-white/5 text-gray-200 ring-1 ring-white/10 hover:bg-white/10 disabled:hover:bg-white/5`}
        disabled={page >= totalPages}
        onClick={() => onChange(page + 1)}
        aria-label="Next page"
      >
        Next ›
      </button>
      <button
        className={`${btn} bg-white/5 text-gray-200 ring-1 ring-white/10 hover:bg-white/10 disabled:hover:bg-white/5`}
        disabled={page >= totalPages}
        onClick={() => onChange(totalPages)}
        aria-label="Last page"
      >
        »
      </button>
    </nav>
  );
}
