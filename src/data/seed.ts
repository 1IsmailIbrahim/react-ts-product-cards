import { Category, Product } from "../types";

const img = (id: string, w = 900) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`;

export const categories: Category[] = [
  { id: "sneakers", name: "Sneakers", imageURL: img("1542291026-7eec264c27ff", 120) },
  { id: "tshirts", name: "T-Shirts", imageURL: img("1576566588028-4147f3842f27", 120) },
  { id: "clothing", name: "Clothing", imageURL: img("1593030761757-71fae45fa0e7", 120) },
  { id: "computers", name: "Computers", imageURL: img("1593640408182-31c70c8268f5", 120) },
  { id: "furniture", name: "Furniture", imageURL: img("1555041469-a586c61ea9bc", 120) },
  { id: "cars", name: "Cars", imageURL: img("1583121274602-3e2820c69888", 120) },
  { id: "cameras", name: "Cameras", imageURL: img("1502920917128-1aa500764cbd", 120) },
  { id: "accessories", name: "Accessories", imageURL: img("1505740420928-5e560c06d30e", 120) },
];

export const palette = ["#17191e", "#f4f1ea", "#8a8f98", "#b23a2e", "#e0703a", "#e3b23c", "#4f7d4a", "#1f6f78", "#2448c8", "#1d2b53", "#7b4b94", "#c86b85"];

type Seed = Omit<Product, "id" | "createdAt">;

const items: Seed[] = [
  {
    title: "Free Run Flyknit",
    description: "A lightweight knit runner with a sock-like fit and a flexible sole for easy daily miles.",
    imageURL: img("1542291026-7eec264c27ff"),
    price: 120,
    colors: ["#b23a2e", "#17191e", "#f4f1ea"],
    categoryId: "sneakers",
  },
  {
    title: "Graphic Tee, Lucky Cat",
    description: "Heavyweight cotton tee with a screen-printed front graphic. Relaxed fit, pre-shrunk.",
    imageURL: img("1576566588028-4147f3842f27"),
    price: 28,
    colors: ["#f4f1ea", "#2448c8"],
    categoryId: "tshirts",
  },
  {
    title: "Velvet Three-Seat Sofa",
    description: "Deep-seated sofa in soft performance velvet with solid oak legs. Seats three comfortably.",
    imageURL: img("1555041469-a586c61ea9bc"),
    price: 890,
    colors: ["#1f6f78", "#8a8f98", "#e3b23c"],
    categoryId: "furniture",
  },
  {
    title: "Canon EOS Starter Kit",
    description: "24MP DSLR with an 18–55mm lens, a spare battery and a 64GB card. Ready to shoot out of the box.",
    imageURL: img("1502920917128-1aa500764cbd"),
    price: 649,
    colors: ["#17191e"],
    categoryId: "cameras",
  },
  {
    title: "Creator Desk Setup",
    description: "27-inch display, mechanical keyboard and studio speakers, configured for editing and design work.",
    imageURL: img("1552831388-6a0b3575b32a"),
    price: 1650,
    colors: ["#f4f1ea", "#17191e"],
    categoryId: "computers",
  },
  {
    title: "Mustang GT Fastback",
    description: "5.0L V8, six-speed manual, 450 horsepower. One owner, full service history.",
    imageURL: img("1494976388531-d1058494cdd8"),
    price: 42500,
    colors: ["#17191e", "#8a8f98", "#b23a2e"],
    categoryId: "cars",
  },
  {
    title: "Over-Ear Wireless Headphones",
    description: "Closed-back headphones with active noise cancelling and 30 hours of battery on a single charge.",
    imageURL: img("1505740420928-5e560c06d30e"),
    price: 199,
    colors: ["#17191e", "#f4f1ea", "#1d2b53"],
    categoryId: "accessories",
  },
  {
    title: "Smart Casual Set",
    description: "Slim chinos, an oxford shirt, a tan blazer and brogues. A complete outfit, sized together.",
    imageURL: img("1593030761757-71fae45fa0e7"),
    price: 210,
    colors: ["#1d2b53", "#e3b23c", "#f4f1ea"],
    categoryId: "clothing",
  },
  {
    title: "Air Max Classic",
    description: "Visible air cushioning, a breathable mesh upper and a rubber outsole that grips in the wet.",
    imageURL: img("1600185365483-26d7a4cc7519"),
    price: 140,
    colors: ["#e0703a", "#f4f1ea"],
    categoryId: "sneakers",
  },
  {
    title: "Tufted Accent Chair",
    description: "Button-tufted bouclé chair with turned legs. Small enough for a bedroom corner.",
    imageURL: img("1567538096630-e0c55bd6374c"),
    price: 240,
    colors: ["#f4f1ea", "#c86b85"],
    categoryId: "furniture",
  },
  {
    title: "Polaroid OneStep+",
    description: "Instant camera with Bluetooth controls, a self-timer and double exposure mode.",
    imageURL: img("1526170375885-4d8ecf77b99f"),
    price: 129,
    colors: ["#f4f1ea", "#17191e"],
    categoryId: "cameras",
  },
  {
    title: "Essential White Tee",
    description: "Everyday crew neck in combed cotton. Holds its shape after many washes.",
    imageURL: img("1521572163474-6864f9cf17ab"),
    price: 18,
    colors: ["#f4f1ea", "#17191e", "#8a8f98", "#4f7d4a", "#1d2b53"],
    categoryId: "tshirts",
  },
  {
    title: "Tower Gaming PC",
    description: "Liquid-cooled tower with a 16-core CPU, 32GB RAM and a 2TB NVMe drive. RGB can be switched off.",
    imageURL: img("1593640408182-31c70c8268f5"),
    price: 2400,
    colors: ["#f4f1ea", "#17191e"],
    categoryId: "computers",
  },
  {
    title: "Minimal Smartwatch",
    description: "Aluminium case, two-week battery and a silicone strap that swaps without tools.",
    imageURL: img("1523275335684-37898b6baf30"),
    price: 159,
    colors: ["#f4f1ea", "#17191e", "#e0703a"],
    categoryId: "accessories",
  },
  {
    title: "Camaro SS Coupe",
    description: "6.2L V8 with magnetic ride control and a ten-speed automatic. Low mileage.",
    imageURL: img("1552519507-da3b142c6e3d"),
    price: 44900,
    colors: ["#1f6f78", "#17191e"],
    categoryId: "cars",
  },
  {
    title: "Weekend Knit Bundle",
    description: "Cable-knit jumper, rib beanie and straight-leg jeans. Warm layers for cooler days.",
    imageURL: img("1556905055-8f358a7a47b2"),
    price: 85,
    colors: ["#e0703a", "#8a8f98", "#1d2b53"],
    categoryId: "clothing",
  },
];

// newest first, spaced a day apart
export const seedProducts = (): Product[] => {
  const now = Date.now();
  return items.map((p, i) => ({ ...p, id: crypto.randomUUID(), createdAt: now - i * 86_400_000 }));
};
