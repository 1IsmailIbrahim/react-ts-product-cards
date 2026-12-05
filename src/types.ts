export interface Category {
  id: string;
  name: string;
  imageURL: string;
}

export interface Product {
  id: string;
  title: string;
  description: string;
  imageURL: string;
  price: number;
  colors: string[];
  categoryId: string;
  createdAt: number;
}

// the editor works with strings so inputs stay controlled
export interface ProductDraft {
  title: string;
  description: string;
  imageURL: string;
  price: string;
  colors: string[];
  categoryId: string;
}

export type DraftErrors = Partial<Record<"title" | "description" | "imageURL" | "price", string>>;

export type SortKey = "newest" | "price-asc" | "price-desc" | "name";
