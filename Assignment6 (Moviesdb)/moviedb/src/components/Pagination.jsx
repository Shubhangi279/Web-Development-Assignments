function getPages(current, total) {
  const range = [];
  for (let i = 1; i <= total; i++) {
    if (i === 1 || i === total || (i >= current - 1 && i <= current + 1)) {
      range.push(i);
    }
  }
  const pages = [];
  let prev;
  for (const i of range) {
    if (prev && i - prev > 1) pages.push(i - prev === 2 ? prev + 1 : "…");
    pages.push(i);
    prev = i;
  }
  return pages;
}

export default function Pagination({ page, totalPages, onChange }) {
  if (totalPages <= 1) return null;

  return (
    <nav className="pagination" aria-label="Pagination">
      <button
        className="pagination__btn"
        disabled={page <= 1}
        onClick={() => onChange(page - 1)}
      >
        ‹ Prev
      </button>

      <div className="pagination__pages">
        {getPages(page, totalPages).map((p, idx) =>
          p === "…" ? (
            <span key={`dots-${idx}`} className="pagination__dots">…</span>
          ) : (
            <button
              key={p}
              className={`pagination__btn ${p === page ? "is-active" : ""}`}
              aria-current={p === page ? "page" : undefined}
              onClick={() => onChange(p)}
            >
              {p}
            </button>
          )
        )}
      </div>

      <button
        className="pagination__btn"
        disabled={page >= totalPages}
        onClick={() => onChange(page + 1)}
      >
        Next ›
      </button>
    </nav>
  );
}