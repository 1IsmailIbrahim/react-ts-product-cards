import { FormEvent, useEffect, useState } from "react";
import { categories } from "../data/seed";
import { validateDraft } from "../lib/validation";
import { DraftErrors, Product, ProductDraft } from "../types";
import Dialog from "./ui/Dialog";
import Button from "./ui/Button";
import Field from "./ui/Field";
import inputClass from "./ui/inputClass";
import CategorySelect from "./CategorySelect";
import ColorPicker from "./ColorPicker";
import ProductCard from "./ProductCard";

interface Props {
  open: boolean;
  product: Product | null;
  onClose: () => void;
  onSave: (draft: ProductDraft) => void;
}

const empty: ProductDraft = {
  title: "",
  description: "",
  imageURL: "",
  price: "",
  colors: [],
  categoryId: categories[0].id,
};

const toDraft = (p: Product): ProductDraft => ({
  title: p.title,
  description: p.description,
  imageURL: p.imageURL,
  price: String(p.price),
  colors: p.colors,
  categoryId: p.categoryId,
});

const ProductEditor = ({ open, product, onClose, onSave }: Props) => {
  const [draft, setDraft] = useState<ProductDraft>(empty);
  const [errors, setErrors] = useState<DraftErrors>({});

  useEffect(() => {
    if (!open) return;
    setDraft(product ? toDraft(product) : empty);
    setErrors({});
  }, [open, product]);

  const set = <K extends keyof ProductDraft>(
    key: K,
    value: ProductDraft[K],
  ) => {
    setDraft((d) => ({ ...d, [key]: value }));
    if (key in errors) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const found = validateDraft(draft);
    if (Object.keys(found).length) {
      setErrors(found);
      document.getElementById(Object.keys(found)[0])?.focus();
      return;
    }
    onSave(draft);
  };

  const aria = (key: keyof DraftErrors) => ({
    "aria-invalid": !!errors[key],
    "aria-describedby": errors[key] ? `${key}-error` : undefined,
  });
  const category = categories.find((c) => c.id === draft.categoryId);

  return (
    <Dialog
      open={open}
      onClose={onClose}
      size="lg"
      title={product ? "Edit product" : "New product"}
      description={
        product
          ? "Changes are saved to this browser."
          : "Fill in the details. The preview updates as you type."
      }
    >
      <form onSubmit={submit} noValidate>
        <div className="grid md:grid-cols-[1fr_300px]">
          <div className="space-y-5 px-5 py-5 sm:px-6">
            <Field
              id="title"
              label="Title"
              error={errors.title}
              hint={`${draft.title.trim().length}/80`}
            >
              <input
                id="title"
                value={draft.title}
                onChange={(e) => set("title", e.target.value)}
                placeholder="e.g. Linen overshirt"
                className={`${inputClass(!!errors.title)} h-11`}
                {...aria("title")}
                autoFocus
              />
            </Field>

            <Field
              id="description"
              label="Description"
              error={errors.description}
            >
              <textarea
                id="description"
                rows={3}
                value={draft.description}
                onChange={(e) => set("description", e.target.value)}
                placeholder="Materials, fit, what makes it worth buying"
                className={`${inputClass(!!errors.description)} resize-none py-2.5 leading-relaxed`}
                {...aria("description")}
              />
            </Field>

            <Field id="imageURL" label="Image link" error={errors.imageURL}>
              <input
                id="imageURL"
                type="url"
                inputMode="url"
                value={draft.imageURL}
                onChange={(e) => set("imageURL", e.target.value)}
                placeholder="https://images.unsplash.com/..."
                className={`${inputClass(!!errors.imageURL)} h-11`}
                {...aria("imageURL")}
              />
            </Field>

            <div className="grid gap-5 sm:grid-cols-2">
              <Field id="price" label="Price" error={errors.price}>
                <div className="relative">
                  <span className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center text-sm text-muted">
                    $
                  </span>
                  <input
                    id="price"
                    inputMode="decimal"
                    value={draft.price}
                    onChange={(e) =>
                      set("price", e.target.value.replace(/[^\d.]/g, ""))
                    }
                    placeholder="0"
                    className={`${inputClass(!!errors.price)} h-11 pl-7 font-mono`}
                    {...aria("price")}
                  />
                </div>
              </Field>
              <CategorySelect
                value={draft.categoryId}
                onChange={(id) => set("categoryId", id)}
              />
            </div>

            <ColorPicker
              value={draft.colors}
              onChange={(c) => set("colors", c)}
            />
          </div>

          <aside className="hidden border-l border-line bg-paper/60 px-6 py-5 md:block">
            <p className="mb-3 text-xs font-medium uppercase tracking-wider text-muted">
              Preview
            </p>
            <div>
              <ProductCard
                product={{ ...draft, price: Number(draft.price) }}
                category={category}
              />
            </div>
          </aside>
        </div>

        <div className="flex flex-col-reverse gap-2 border-t border-line px-5 py-4 sm:flex-row sm:justify-end sm:px-6">
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit">
            {product ? "Save changes" : "Add product"}
          </Button>
        </div>
      </form>
    </Dialog>
  );
};

export default ProductEditor;
