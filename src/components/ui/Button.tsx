import { ButtonHTMLAttributes, forwardRef } from "react";
import { cx } from "../../lib/format";

type Variant = "primary" | "secondary" | "ghost" | "danger";

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: "sm" | "md";
}

const variants: Record<Variant, string> = {
  primary: "bg-accent text-accent-ink hover:bg-accent/90",
  secondary: "border border-line bg-card text-ink hover:border-muted/50",
  ghost: "text-ink hover:bg-ink/5",
  danger: "bg-danger text-white hover:bg-danger/90 dark:text-paper",
};

const Button = forwardRef<HTMLButtonElement, Props>(
  (
    { variant = "primary", size = "md", className, type = "button", ...props },
    ref,
  ) => (
    <button
      ref={ref}
      type={type}
      className={cx(
        "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg font-medium transition-colors disabled:pointer-events-none disabled:opacity-50",
        size === "sm" ? "h-9 px-3 text-sm" : "h-11 px-5 text-sm",
        variants[variant],
        className,
      )}
      {...props}
    />
  ),
);

export default Button;
