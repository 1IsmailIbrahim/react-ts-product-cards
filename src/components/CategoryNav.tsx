import { Squares2X2Icon } from "@heroicons/react/24/outline";
import { categories } from "../data/seed";
import { cx } from "../lib/format";

interface Props {
  value: string;
  onChange: (id: string) => void;
  counts: Record<string, number>;
  total: number;
}

const CategoryNav = ({ value, onChange, counts, total }: Props) => {
  const items = [
    { id: "all", name: "All products", imageURL: "", count: total },
    ...categories.map((c) => ({ ...c, count: counts[c.id] ?? 0 })),
  ];

  return (
    <nav aria-label="Categories" className="sticky top-24">
      <p className="mb-3 px-2 text-xs font-medium uppercase tracking-wider text-muted">
        Categories
      </p>
      <ul className="space-y-0.5">
        {items.map((c) => {
          const active = c.id === value;
          return (
            <li key={c.id}>
              <button
                type="button"
                onClick={() => onChange(c.id)}
                aria-current={active ? "true" : undefined}
                className={cx(
                  "flex w-full items-center gap-3 rounded-lg p-1.5 pr-2.5 text-left text-sm transition-colors",
                  active
                    ? "bg-card font-medium shadow-card ring-1 ring-line"
                    : "text-ink/80 hover:bg-ink/5 hover:text-ink",
                )}
              >
                {c.imageURL ? (
                  <img
                    src={c.imageURL}
                    alt=""
                    className="h-7 w-7 rounded-md object-cover"
                  />
                ) : (
                  <span className="grid h-7 w-7 place-items-center rounded-md bg-accent-soft text-accent">
                    <Squares2X2Icon className="h-4 w-4" />
                  </span>
                )}
                <span className="flex-1 truncate">{c.name}</span>
                <span className="font-mono text-xs text-muted">{c.count}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

export default CategoryNav;
