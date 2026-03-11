"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import ProductCard from "./ProductCard";
import { getProducts, PRODUCTS_FALLBACK, type Product } from "@/data/products";

interface ProductGridProps {
  title?: string;
  selectedCategory?: string | null;
}

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.2,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const ProductGrid = ({ title, selectedCategory }: ProductGridProps) => {
  const [products, setProducts] = useState<Product[]>(PRODUCTS_FALLBACK);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const data = await getProducts(selectedCategory || undefined);
        setProducts(data);
        setError(null);
      } catch (err) {
        console.error('Failed to fetch products, using fallback:', err);
        setError('Failed to load products');
        // Filter fallback data if category is selected
        if (selectedCategory) {
          const filtered = PRODUCTS_FALLBACK.filter(p =>
            p.category.toLowerCase() === selectedCategory.toLowerCase()
          );
          setProducts(filtered);
        } else {
          setProducts(PRODUCTS_FALLBACK);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [selectedCategory]);

  if (loading) {
    return (
      <section className="relative px-5 py-16 sm:px-6 sm:py-20 md:py-24 lg:py-28">
        <div className="pointer-events-none absolute inset-0 pattern-checker" aria-hidden="true" />
        <div className="relative z-10 mx-auto max-w-7xl">
          <h2 className="mb-12 text-center font-heading text-3xl font-black uppercase tracking-tight text-shadow-triple sm:mb-16 sm:text-4xl md:text-5xl lg:text-6xl">
            <span className="gradient-text">{title || "BEST SELLERS"}</span>
            <span className="ml-3 inline-block animate-wiggle text-4xl sm:text-5xl" aria-hidden="true">
              🛍️
            </span>
          </h2>
          <div className="flex justify-center">
            <div className="text-center text-muted-foreground">Loading products...</div>
          </div>
        </div>
      </section>
    );
  }

  if (error && products.length === 0) {
    return (
      <section className="relative px-6 py-20 text-center">
        <p className="text-xl font-medium text-muted-foreground">
          {error} 🥲
        </p>
      </section>
    );
  }

  if (products.length === 0 && selectedCategory) {
    return (
      <section className="relative px-6 py-20 text-center">
        <p className="text-xl font-medium text-muted-foreground">
          No products found in "{selectedCategory.replace("-", " ")}" yet 🥲
        </p>
      </section>
    );
  }

  const displayTitle = title ||
    (selectedCategory
      ? selectedCategory.toUpperCase().replace(/-/g, " ")
      : "BEST SELLERS");

  return (
    <section className="relative px-5 py-16 sm:px-6 sm:py-20 md:py-24 lg:py-28">
      <div className="pointer-events-none absolute inset-0 pattern-checker" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <h2 className="mb-12 text-center font-heading text-3xl font-black uppercase tracking-tight text-shadow-triple sm:mb-16 sm:text-4xl md:text-5xl lg:text-6xl">
          <span className="gradient-text">{displayTitle}</span>
          <span className="ml-3 inline-block animate-wiggle text-4xl sm:text-5xl" aria-hidden="true">
            🛍️
          </span>
        </h2>

        <motion.div
          key={selectedCategory || "all"}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:gap-8"
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, margin: "-80px" }}
        >
          {products.map((product, i) => (
            <motion.div key={product.id} variants={item}>
              <ProductCard product={product} index={i} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ProductGrid;