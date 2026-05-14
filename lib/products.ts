// lib/products.ts
export interface Product {
  id: string;
  slug: string;
  name: string;
  weight: string;
  price: number; // Rs. per unit
  originalPrice?: number;
  description: string;
  badge?: string;
  emoji: string;
  features: string[];
}

export const PRODUCTS: Product[] = [
  {
    id: "tea-250g",
    slug: "cafeistan-tea-250g",
    name: "Cafeistan Tea",
    weight: "250g",
    price: 399,
    originalPrice: 450,
    description:
      "A perfect starter pack — same premium single-origin leaves in a compact size. Great for gifting or trying before committing to the larger packs.",
    badge: "Starter Pack",
    emoji: "🌱",
    features: ["Single origin", "Light roast", "Perfect for gifts"],
  },
  {
    id: "tea-500g",
    slug: "cafeistan-tea-500g",
    name: "Cafeistan Tea",
    weight: "500g",
    price: 799,
    originalPrice: 900,
    description:
      "Premium single-origin tea leaves hand-picked from high-altitude gardens. Rich in antioxidants with a smooth, full-bodied aroma.",
    badge: "Best Seller",
    emoji: "🍃",
    features: ["Mountain grown", "Rich aroma", "Antioxidant rich"],
  },
  {
    id: "tea-1kg",
    slug: "cafeistan-tea-1kg",
    name: "Cafeistan Tea",
    weight: "1kg",
    price: 1599,
    originalPrice: 1800,
    description:
      "Our family-size pack delivers uncompromising premium quality tea — ideal for households that savour multiple cups every day.",
    badge: "Best Value",
    emoji: "🫖",
    features: ["Family size", "Save 15%", "Daily sipping"],
  },
];
