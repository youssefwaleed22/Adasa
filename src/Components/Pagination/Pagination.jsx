export default function Pagination({ currentPage, numberOfPages, onPageChange }) {
  if (numberOfPages <= 1) return null;

  return (
    <nav
      className="mt-10 flex items-center justify-center gap-2"
      dir="rtl"
      aria-label="تصفح الصفحات"
    >
      <button
        type="button"
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="rounded-lg border border-white/10 px-4 py-2 text-sm text-[#9ca3af] transition-colors hover:bg-white/5 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
      >
        السابق
      </button>

      {Array.from({ length: numberOfPages }, (_, i) => i + 1).map((page) => (
        <button
          key={page}
          type="button"
          onClick={() => onPageChange(page)}
          className={`flex h-10 w-10 items-center justify-center rounded-lg text-sm font-medium transition-colors ${
            page === currentPage
              ? "bg-[#F26522] text-white"
              : "border border-white/10 text-[#9ca3af] hover:bg-white/5 hover:text-white"
          }`}
          aria-current={page === currentPage ? "page" : undefined}
        >
          {page}
        </button>
      ))}

      <button
        type="button"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === numberOfPages}
        className="rounded-lg border border-white/10 px-4 py-2 text-sm text-[#9ca3af] transition-colors hover:bg-white/5 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
      >
        التالي
      </button>
    </nav>
  );
}
