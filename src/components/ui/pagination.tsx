"use client";

export function Pagination({
  page,
  pages,
  onPage,
  label,
}: {
  page: number;
  pages: number;
  onPage: (page: number) => void;
  label: string;
}) {
  if (pages <= 1) return null;
  return (
    <nav className="mt-8 flex flex-wrap items-center justify-center gap-2" aria-label={label}>
      {Array.from({ length: pages }, (_, index) => index + 1).map((item) => (
        <button
          key={item}
          type="button"
          onClick={() => onPage(item)}
          aria-current={item === page ? "page" : undefined}
          className={`min-h-11 min-w-11 rounded-full text-sm font-semibold ${item === page ? "bg-green text-white" : "bg-white text-navy"}`}
        >
          {item}
        </button>
      ))}
    </nav>
  );
}
