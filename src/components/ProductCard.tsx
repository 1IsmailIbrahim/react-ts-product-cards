import {
  DocumentDuplicateIcon,
  PencilSquareIcon,
  TrashIcon,
} from "@heroicons/react/24/outline";
import { Category, Product } from "../types";
import { formatPrice } from "../lib/format";
import ProductImage from "./ProductImage";
import Swatches from "./Swatches";
import IconButton from "./ui/IconButton";

interface Props {
  product: Pick<
    Product,
    "title" | "description" | "imageURL" | "price" | "colors"
  >;
  category?: Category;
  onEdit?: () => void;
  onDuplicate?: () => void;
  onDelete?: () => void;
}

const ProductCard = ({
  product,
  category,
  onEdit,
  onDuplicate,
  onDelete,
}: Props) => {
  const { title, description, imageURL, price, colors } = product;
  const actions = onEdit || onDuplicate || onDelete;

  return (
    <article className="group flex h-full flex-col rounded-xl border border-line bg-card p-2 shadow-card transition duration-200 hover:-translate-y-0.5 hover:shadow-lift">
      <div className="relative overflow-hidden rounded-lg">
        <ProductImage
          src={imageURL}
          alt={title}
          className="aspect-[4/3] w-full transition duration-500 group-hover:scale-[1.03]"
        />
        {category && (
          <span className="absolute left-2 top-2 inline-flex items-center gap-1.5 rounded-full bg-card/95 py-1 pl-1 pr-2.5 text-xs font-medium shadow-sm backdrop-blur">
            <img
              src={category.imageURL}
              alt=""
              className="h-5 w-5 rounded-full object-cover"
            />
            {category.name}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col px-2 pb-1 pt-3">
        <h3 className="line-clamp-1 font-semibold">
          {title || "Untitled product"}
        </h3>
        <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-muted">
          {description || "A short description will show here."}
        </p>

        <div className="mt-auto flex items-end justify-between gap-3 pt-4">
          <div>
            <Swatches colors={colors} />
            <p className="mt-2 font-mono text-lg font-medium tracking-tight">
              {formatPrice(price)}
            </p>
          </div>
          {actions && (
            <div className="-mr-1 flex">
              {onEdit && (
                <IconButton label="Edit" onClick={onEdit}>
                  <PencilSquareIcon className="h-[18px] w-[18px]" />
                </IconButton>
              )}
              {onDuplicate && (
                <IconButton label="Duplicate" onClick={onDuplicate}>
                  <DocumentDuplicateIcon className="h-[18px] w-[18px]" />
                </IconButton>
              )}
              {onDelete && (
                <IconButton label="Delete" tone="danger" onClick={onDelete}>
                  <TrashIcon className="h-[18px] w-[18px]" />
                </IconButton>
              )}
            </div>
          )}
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
