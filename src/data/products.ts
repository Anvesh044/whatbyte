import type { Product } from "@/types";

export const products: Product[] = [
  {
    id: 1,
    name: "Running Shoes",
    price: 99,
    category: "Sports",
    description:
      "Lightweight and breathable running shoes engineered for maximum performance. Features a cushioned sole for all-day comfort, a durable mesh upper for ventilation, and anti-slip rubber outsole for superior grip on any terrain.",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&auto=format&fit=crop&q=80",
    rating: 4.5,
    reviewCount: 128,
    brand: "NovaSport",
    inStock: true,
  },
  {
    id: 2,
    name: "Wireless Headphones",
    price: 89,
    category: "Electronics",
    description:
      "Premium over-ear wireless headphones delivering rich, immersive sound with active noise cancellation. Up to 30 hours of battery life, foldable design for portability, and a built-in microphone for crystal-clear calls.",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=80",
    rating: 4.3,
    reviewCount: 94,
    brand: "AudioPulse",
    inStock: true,
  },
  {
    id: 3,
    name: "Backpack",
    price: 129,
    category: "Accessories",
    description:
      "Spacious and ergonomic backpack with a padded laptop compartment (fits up to 15.6-inch laptops), multiple organizer pockets, and water-resistant fabric. Perfect for travel, school, or the daily commute.",
    image:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&auto=format&fit=crop&q=80",
    rating: 4.6,
    reviewCount: 203,
    brand: "TrailMate",
    inStock: true,
  },
  {
    id: 4,
    name: "Smartwatch",
    price: 249,
    category: "Electronics",
    description:
      "Feature-packed smartwatch with health monitoring, GPS, and a bright AMOLED display. Tracks heart rate, sleep patterns, steps, and workouts. Compatible with both iOS and Android. Water-resistant up to 50m.",
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=80",
    rating: 4.7,
    reviewCount: 315,
    brand: "ChronoFit",
    inStock: true,
  },
  {
    id: 5,
    name: "Sunglasses",
    price: 149,
    category: "Accessories",
    description:
      "Stylish UV400 polarized sunglasses with lightweight titanium frames. Provides full UVA/UVB protection, reduces glare, and suits all face shapes. Comes with a hard case and cleaning cloth.",
    image:
      "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&auto=format&fit=crop&q=80",
    rating: 4.2,
    reviewCount: 76,
    brand: "Visionnaire",
    inStock: true,
  },
  {
    id: 6,
    name: "Digital Camera",
    price: 499,
    category: "Electronics",
    description:
      "24MP mirrorless digital camera with 4K video recording, 5-axis image stabilization, and built-in Wi-Fi for instant sharing. Includes a versatile 18-55mm kit lens, perfect for beginners and enthusiasts alike.",
    image:
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600&auto=format&fit=crop&q=80",
    rating: 4.8,
    reviewCount: 182,
    brand: "LensMax",
    inStock: true,
  },
  {
    id: 7,
    name: "T-Shirt",
    price: 29,
    category: "Clothing",
    description:
      "Classic crew-neck T-shirt crafted from 100% combed organic cotton. Pre-shrunk for a consistent fit, available in multiple colours, and built to last through countless washes without losing shape or softness.",
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&auto=format&fit=crop&q=80",
    rating: 4.1,
    reviewCount: 441,
    brand: "CottonCo",
    inStock: true,
  },
  {
    id: 8,
    name: "Smartphone",
    price: 699,
    category: "Electronics",
    description:
      "Flagship 5G smartphone with a 6.7-inch OLED display, triple-lens 108MP camera system, 256GB internal storage, and all-day battery. Powered by the latest octa-core processor for lag-free multitasking.",
    image:
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&auto=format&fit=crop&q=80",
    rating: 4.6,
    reviewCount: 527,
    brand: "NexPhone",
    inStock: true,
  },
];

export const CATEGORIES = [
  "All",
  "Electronics",
  "Clothing",
  "Home",
  "Sports",
  "Accessories",
] as const;

export const MAX_PRICE = 1000;

export function getProductById(id: number): Product | undefined {
  return products.find((p) => p.id === id);
}
