import Icon from "./Icons";

export default function Pagination({ page, totalPages, onPageChange }) {
  const currentPage = page + 1;
  const canGoBack = page > 0;
  const canGoForward = totalPages == null || page + 1 < totalPages;

  return (
    <nav className="mt-8 flex items-center justify-between border-t border-slate-100 pt-5" aria-label="Question pages">
      <button
        className="button-secondary"
        disabled={!canGoBack}
        onClick={() => onPageChange(page - 1)}
        type="button"
      >
        <span className="rotate-180"><Icon name="arrow" size={16} /></span>
        Previous
      </button>
      <span className="text-sm font-medium text-muted" aria-live="polite">
        Page <strong className="text-ink">{currentPage}</strong>
        {totalPages ? ` of ${totalPages}` : ""}
      </span>
      <button
        className="button-secondary"
        disabled={!canGoForward}
        onClick={() => onPageChange(page + 1)}
        type="button"
      >
        Next <Icon name="arrow" size={16} />
      </button>
    </nav>
  );
}
