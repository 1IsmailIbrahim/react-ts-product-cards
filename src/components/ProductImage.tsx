import { useEffect, useState } from "react";
import { PhotoIcon } from "@heroicons/react/24/outline";
import { cx } from "../lib/format";

interface Props {
  src: string;
  alt: string;
  className?: string;
}

const ProductImage = ({ src, alt, className }: Props) => {
  const [failed, setFailed] = useState(false);
  useEffect(() => setFailed(false), [src]);

  if (!src || failed) {
    return (
      <div
        className={cx(
          "flex flex-col items-center justify-center gap-2 bg-ink/[0.04] text-muted",
          className,
        )}
      >
        <PhotoIcon className="h-7 w-7" />
        <span className="text-xs">
          {src ? "Image can't be loaded" : "No image yet"}
        </span>
      </div>
    );
  }
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className={cx("object-cover", className)}
    />
  );
};

export default ProductImage;
