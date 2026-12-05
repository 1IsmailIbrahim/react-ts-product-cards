import { forwardRef } from "react";
import { ChevronDownIcon, MagnifyingGlassIcon, XMarkIcon } from "@heroicons/react/20/solid";
import { categories } from "../data/seed";
import { SortKey } from "../types";
import { cx } from "../lib/format";

interface Props {
  query: string;
  onQuery: (q: string) => void;
  category: string;
  onCategory: (id: string) => void;
  sort: SortKey;
  onSort: (s: SortKey) => void;
  counts: Record<string, number>;
  total: number;
  shown: number;
}

const Toolbar = forwardRef<HTMLInputElement, Props>(({ query, onQuery, category, onCategory, sort, onSort, counts, total, shown }, searchRef) => {
  const pills = [{ id: "all", name: "All", count: total }, ...categories.map((c) => ({ id: c.id, name: c.name, count: counts[c.id] ?? 0 }))];

  return (
    <div className="sticky top-16 z-20 -mx-5 border-b border-line bg-paper/90 px-5 py-3 backdrop-blur-md sm:mx-0 sm:px-0">
      <div className="flex items-center gap-2">
        <div className="relative flex-1 sm:max-w-sm">
          <MagnifyingGlassIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            ref={searchRef}
            type="search"
            value={query}
            onChange={(e) => onQuery(e.target.value)}
            placeholder="Search products"
            aria-label="Search products"
            className="h-10 w-full rounded-lg border border-line bg-field pl-9 pr-9 text-sm placeholder:text-muted/70 hover:border-muted/50 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20 [&::-webkit-search-cancel-button]:hidden"
          />
          {query ? (
            <button
              type="button"
              onClick={() => onQuery("")}
              aria-label="Clear search"
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-muted hover:text-ink"
            >
              <XMarkIcon className="h-4 w-4" />
            </button>
          ) : (
            <kbd className="pointer-events-none absolute right-3 top-1/2 hidden -translate-y-1/2 rounded border border-line px-1.5 font-mono text-[11px] leading-5 text-muted sm:block">
              /
            </kbd>
          )}
        </div>
        <p className="ml-auto hidden text-sm text-muted md:block">{shown === total ? `${total} products` : `${shown} of ${total}`}</p>
        <div className="relative">
          <select
            value={sort}
            onChange={(e) => onSort(e.target.value as SortKey)}
            aria-label="Sort products"
            className="h-10 w-[150px] cursor-pointer appearance-none rounded-lg border border-line bg-field pl-3.5 pr-10 text-sm hover:border-muted/50 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20 sm:w-auto"
          >
            <option value="newest">Newest</option>
            <option value="price-asc">Price, low to high</option>
            <option value="price-desc">Price, high to low</option>
            <option value="name">Name, A–Z</option>
          </select>
          <ChevronDownIcon className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
        </div>
      </div>

      {/* categories live in the sidebar on large screens */}
      <div className="-mx-5 mt-3 flex gap-1.5 overflow-x-auto px-5 [scrollbar-width:none] sm:mx-0 sm:px-0 lg:hidden" aria-label="Filter by category">
        {pills.map((p) => {
          const active = p.id === category;
          return (
            <button
              key={p.id}
              type="button"
              aria-pressed={active}
              onClick={() => onCategory(p.id)}
              className={cx(
                "inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full border px-3.5 text-sm transition-colors",
                active ? "border-ink bg-ink text-paper" : "border-line bg-card text-ink hover:border-muted/50",
              )}
            >
              {p.name}
              <span className={cx("font-mono text-[11px]", active ? "text-paper/60" : "text-muted")}>{p.count}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
});

export default Toolbar;
