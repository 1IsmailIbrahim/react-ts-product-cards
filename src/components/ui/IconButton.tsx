import { ButtonHTMLAttributes } from "react";
import { cx } from "../../lib/format";

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  tone?: "default" | "danger";
}

const IconButton = ({
  label,
  tone = "default",
  className,
  children,
  ...props
}: Props) => (
  <button
    type="button"
    aria-label={label}
    title={label}
    className={cx(
      "inline-flex h-9 w-9 items-center justify-center rounded-lg text-muted transition-colors",
      tone === "danger"
        ? "hover:bg-danger/10 hover:text-danger"
        : "hover:bg-ink/5 hover:text-ink",
      className,
    )}
    {...props}
  >
    {children}
  </button>
);

export default IconButton;
