const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

export const formatPrice = (n: number) => usd.format(Number.isFinite(n) ? n : 0);

export const cx = (...classes: (string | false | null | undefined)[]) => classes.filter(Boolean).join(" ");
