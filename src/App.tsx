import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import { categories } from "./data/seed";
import { useProducts } from "./lib/useProducts";
import { formatPrice } from "./lib/format";
import { Product, ProductDraft, SortKey } from "./types";
import Header from "./components/Header";
import Toolbar from "./components/Toolbar";
import CategoryNav from "./components/CategoryNav";
import ProductCard from "./components/ProductCard";
import ProductEditor from "./components/ProductEditor";
import ConfirmDialog from "./components/ConfirmDialog";
import EmptyState from "./components/EmptyState";
import Button from "./components/ui/Button";

const categoryById = Object.fromEntries(categories.map((c) => [c.id, c]));

const sorters: Record<SortKey, (a: Product, b: Product) => number> = {
  newest: (a, b) => b.createdAt - a.createdAt,
  "price-asc": (a, b) => a.price - b.price,
  "price-desc": (a, b) => b.price - a.price,
  name: (a, b) => a.title.localeCompare(b.title),
};

const App = () => {
  const { products, add, update, remove, restore, duplicate, reset } = useProducts();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState<SortKey>("newest");
  const [editing, setEditing] = useState<Product | null>(null);
  const [editorOpen, setEditorOpen] = useState(false);
  const [deleting, setDeleting] = useState<Product | null>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  const openNew = useCallback(() => {
    setEditing(null);
    setEditorOpen(true);
  }, []);

  // N for a new product, / to search
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (t.closest("input, textarea, select, [role=dialog]") || e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === "n" || e.key === "N") {
        e.preventDefault();
        openNew();
      } else if (e.key === "/") {
        e.preventDefault();
        searchRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openNew]);

  const counts = useMemo(() => {
    const c: Record<string, number> = {};
    products.forEach((p) => (c[p.categoryId] = (c[p.categoryId] ?? 0) + 1));
    return c;
  }, [products]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products
      .filter((p) => category === "all" || p.categoryId === category)
      .filter((p) => !q || p.title.toLowerCase().includes(q) || p.description.toLowerCase().includes(q))
      .sort(sorters[sort]);
  }, [products, query, category, sort]);

  const totalValue = products.reduce((sum, p) => sum + p.price, 0);

  const save = (draft: ProductDraft) => {
    if (editing) {
      update(editing.id, draft);
      toast.success("Changes saved");
    } else {
      add(draft);
      setCategory("all");
      setQuery("");
      setSort("newest");
      toast.success("Product added");
    }
    setEditorOpen(false);
  };

  const confirmDelete = () => {
    if (!deleting) return;
    const p = deleting;
    const index = products.findIndex((x) => x.id === p.id);
    remove(p.id);
    setDeleting(null);
    toast(
      (t) => (
        <span className="flex items-center gap-4">
          <span>Product deleted</span>
          <button
            type="button"
            className="font-medium underline underline-offset-4"
            onClick={() => {
              restore(p, index);
              toast.dismiss(t.id);
            }}
          >
            Undo
          </button>
        </span>
      ),
      { duration: 6000 },
    );
  };

  const resetAll = () => {
    reset();
    setQuery("");
    setCategory("all");
    toast.success("Sample products restored");
  };

  const stats = [
    { label: "Products", value: String(products.length) },
    { label: "Categories", value: String(Object.keys(counts).length) },
    { label: "Total value", value: formatPrice(totalValue) },
  ];

  return (
    <>
      <Header onNew={openNew} />

      <main className="container pb-20">
        <section className="flex flex-col gap-6 pb-8 pt-10 sm:pt-14 md:flex-row md:items-end md:justify-between">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Product cards</h1>
            <p className="mt-2 max-w-md text-muted">Create, edit and organise the cards for your catalogue. Everything is saved in this browser.</p>
          </div>
          <dl className="grid grid-cols-3 divide-x divide-line rounded-xl border border-line bg-card md:min-w-[420px]">
            {stats.map((s) => (
              <div key={s.label} className="px-4 py-3 sm:px-5">
                <dt className="text-xs text-muted">{s.label}</dt>
                <dd className="mt-1 truncate font-mono text-lg font-medium tracking-tight">{s.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <div className="lg:grid lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-10">
          <aside className="hidden lg:block">
            <CategoryNav value={category} onChange={setCategory} counts={counts} total={products.length} />
          </aside>
          <div>
            <Toolbar
              ref={searchRef}
              query={query}
              onQuery={setQuery}
              category={category}
              onCategory={setCategory}
              sort={sort}
              onSort={setSort}
              counts={counts}
              total={products.length}
              shown={visible.length}
            />

            <div className="pt-6">
              {visible.length ? (
                <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                  {visible.map((p) => (
                    <ProductCard
                      key={p.id}
                      product={p}
                      category={categoryById[p.categoryId]}
                      onEdit={() => {
                        setEditing(p);
                        setEditorOpen(true);
                      }}
                      onDuplicate={() => {
                        duplicate(p.id);
                        toast.success("Duplicated");
                      }}
                      onDelete={() => setDeleting(p)}
                    />
                  ))}
                </div>
              ) : products.length ? (
                <EmptyState
                  title="Nothing matches"
                  text="Try a different search or category."
                  action={
                    <Button
                      variant="secondary"
                      onClick={() => {
                        setQuery("");
                        setCategory("all");
                      }}
                    >
                      Clear filters
                    </Button>
                  }
                />
              ) : (
                <EmptyState
                  title="Your shelf is empty"
                  text="Add your first product, or bring back the sample catalogue."
                  action={
                    <div className="flex gap-2">
                      <Button onClick={openNew}>New product</Button>
                      <Button variant="secondary" onClick={resetAll}>
                        Load samples
                      </Button>
                    </div>
                  }
                />
              )}
            </div>
          </div>
        </div>
      </main>

      <footer className="border-t border-line">
        <div className="container flex flex-col gap-2 py-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>Shelf keeps your products in local storage. Nothing leaves this device.</p>
          <button type="button" onClick={resetAll} className="self-start font-medium text-ink underline-offset-4 hover:underline sm:self-auto">
            Reset sample data
          </button>
        </div>
      </footer>

      <ProductEditor open={editorOpen} product={editing} onClose={() => setEditorOpen(false)} onSave={save} />
      <ConfirmDialog open={!!deleting} name={deleting?.title} onCancel={() => setDeleting(null)} onConfirm={confirmDelete} />

      <Toaster
        position="bottom-center"
        toastOptions={{
          className: "!rounded-lg !bg-ink !px-4 !py-2.5 !text-sm !text-paper !shadow-lift",
          success: { iconTheme: { primary: "rgb(var(--accent))", secondary: "rgb(var(--accent-ink))" } },
        }}
      />
    </>
  );
};

export default App;
