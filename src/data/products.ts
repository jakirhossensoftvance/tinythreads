// Re-export types and functions from Supabase
export type { Product, Category } from '@/lib/supabase'
export { getCategories, getProducts, getProductById } from '@/lib/supabase'

// Keep static data as fallback in case Supabase is down
export const CATEGORIES_FALLBACK = [
  { name: "Tops", emoji: "👕", slug: "tops" },
  { name: "Bottoms", emoji: "👖", slug: "bottoms" },
  { name: "Dresses", emoji: "👗", slug: "dresses" },
  { name: "Outerwear", emoji: "🧥", slug: "outerwear" },
  { name: "Accessories", emoji: "🎀", slug: "accessories" },
  { name: "Shoes", emoji: "👟", slug: "shoes" },
];

export const PRODUCTS_FALLBACK: Product[] = [
  {
    id: "1",
    name: "Rainbow Splash Tee",
    price: 24.99,
    original_price: 34.99,
    image: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=400&h=500&fit=crop",
    category: "tops",
    colors: ["#FF3AF2", "#00F5D4", "#FFE600"],
    sizes: ["2T", "3T", "4T", "5", "6"],
    badge: "SALE",
    rating: 4.8,
  },
  // ... keeping only first product as example, full list available in Supabase
];
