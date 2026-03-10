export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  colors: string[];
  sizes: string[];
  badge?: string;
  rating: number;
}

export const CATEGORIES = [
  { name: "Tops", emoji: "👕", slug: "tops" },
  { name: "Bottoms", emoji: "👖", slug: "bottoms" },
  { name: "Dresses", emoji: "👗", slug: "dresses" },
  { name: "Outerwear", emoji: "🧥", slug: "outerwear" },
  { name: "Accessories", emoji: "🎀", slug: "accessories" },
  { name: "Shoes", emoji: "👟", slug: "shoes" },
];

export const PRODUCTS: Product[] = [
  {
    id: "1",
    name: "Rainbow Splash Tee",
    price: 24.99,
    originalPrice: 34.99,
    image: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=400&h=500&fit=crop",
    category: "tops",
    colors: ["#FF3AF2", "#00F5D4", "#FFE600"],
    sizes: ["2T", "3T", "4T", "5", "6"],
    badge: "SALE",
    rating: 4.8,
  },
  {
    id: "2",
    name: "Cosmic Explorer Hoodie",
    price: 39.99,
    image: "https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?w=400&h=500&fit=crop",
    category: "outerwear",
    colors: ["#7B2FFF", "#FF6B35"],
    sizes: ["3T", "4T", "5", "6", "7"],
    badge: "NEW",
    rating: 4.9,
  },
  {
    id: "3",
    name: "Sparkle Star Dress",
    price: 32.99,
    image: "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?w=400&h=500&fit=crop",
    category: "dresses",
    colors: ["#FF3AF2", "#FFE600", "#00F5D4"],
    sizes: ["2T", "3T", "4T", "5"],
    rating: 4.7,
  },
  {
    id: "4",
    name: "Dino Adventure Joggers",
    price: 28.99,
    image: "https://images.unsplash.com/photo-1471286174890-9c112ffca5b4?w=400&h=500&fit=crop",
    category: "bottoms",
    colors: ["#00F5D4", "#7B2FFF"],
    sizes: ["2T", "3T", "4T", "5", "6"],
    rating: 4.6,
  },
  {
    id: "5",
    name: "Candy Cloud Sneakers",
    price: 44.99,
    originalPrice: 54.99,
    image: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=400&h=500&fit=crop",
    category: "shoes",
    colors: ["#FF3AF2", "#FFE600", "#FF6B35"],
    sizes: ["8", "9", "10", "11", "12"],
    badge: "SALE",
    rating: 4.9,
  },
  {
    id: "6",
    name: "Magic Unicorn Headband",
    price: 12.99,
    image: "https://images.unsplash.com/photo-1596870230751-ebdfce98ec42?w=400&h=500&fit=crop",
    category: "accessories",
    colors: ["#FF3AF2", "#7B2FFF", "#00F5D4"],
    sizes: ["One Size"],
    badge: "HOT",
    rating: 5.0,
  },
  {
    id: "7",
    name: "Galaxy Print Leggings",
    price: 22.99,
    image: "https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?w=400&h=500&fit=crop",
    category: "bottoms",
    colors: ["#7B2FFF", "#FF3AF2"],
    sizes: ["2T", "3T", "4T", "5", "6"],
    rating: 4.5,
  },
  {
    id: "8",
    name: "Neon Party Jacket",
    price: 49.99,
    image: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=400&h=500&fit=crop",
    category: "outerwear",
    colors: ["#FFE600", "#FF6B35", "#FF3AF2"],
    sizes: ["4T", "5", "6", "7"],
    badge: "NEW",
    rating: 4.8,
  },
];
