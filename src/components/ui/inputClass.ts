const inputClass = (invalid?: boolean) =>
  [
    "block w-full rounded-lg border bg-field px-3.5 text-sm text-ink placeholder:text-muted/70 transition-colors",
    "focus:outline-none focus:ring-2 focus:ring-offset-0",
    invalid
      ? "border-danger focus:ring-danger/30"
      : "border-line hover:border-muted/50 focus:border-accent focus:ring-accent/20",
  ].join(" ");

export default inputClass;
