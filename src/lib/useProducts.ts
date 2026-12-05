import { useCallback, useEffect, useState } from "react";
import { Product, ProductDraft } from "../types";
import { seedProducts } from "../data/seed";

const KEY = "shelf-products";

const load = (): Product[] => {
  try {
    const saved = localStorage.getItem(KEY);
    if (saved) return JSON.parse(saved);
  } catch {
    // ignore broken data and start fresh
  }
  return seedProducts();
};

const fromDraft = (d: ProductDraft) => ({
  title: d.title.trim(),
  description: d.description.trim(),
  imageURL: d.imageURL.trim(),
  price: Number(d.price),
  colors: d.colors,
  categoryId: d.categoryId,
});

export const useProducts = () => {
  const [products, setProducts] = useState<Product[]>(load);

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(products));
  }, [products]);

  const add = useCallback((d: ProductDraft) => {
    const p: Product = { ...fromDraft(d), id: crypto.randomUUID(), createdAt: Date.now() };
    setProducts((list) => [p, ...list]);
    return p;
  }, []);

  const update = useCallback((id: string, d: ProductDraft) => {
    setProducts((list) => list.map((p) => (p.id === id ? { ...p, ...fromDraft(d) } : p)));
  }, []);

  const remove = useCallback((id: string) => {
    setProducts((list) => list.filter((p) => p.id !== id));
  }, []);

  // puts a removed product back where it was
  const restore = useCallback((p: Product, index: number) => {
    setProducts((list) => {
      const next = [...list];
      next.splice(Math.min(index, next.length), 0, p);
      return next;
    });
  }, []);

  const duplicate = useCallback((id: string) => {
    setProducts((list) => {
      const i = list.findIndex((p) => p.id === id);
      if (i < 0) return list;
      const copy = { ...list[i], id: crypto.randomUUID(), title: `${list[i].title} (copy)`, createdAt: Date.now() };
      return [...list.slice(0, i + 1), copy, ...list.slice(i + 1)];
    });
  }, []);

  const reset = useCallback(() => setProducts(seedProducts()), []);

  return { products, add, update, remove, restore, duplicate, reset };
};
