"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { getCategories, CATEGORIES_FALLBACK, type Category } from "@/data/products";
import { cn } from "@/lib/utils";

const ACCENT_BORDERS = ["border-primary", "border-secondary", "border-tertiary", "border-quaternary", "border-quinary"];
const ACCENT_BG = ["bg-primary/15", "bg-secondary/15", "bg-tertiary/15", "bg-quaternary/15", "bg-quinary/15"];
const ACCENT_TEXT = ["text-primary", "text-secondary", "text-tertiary", "text-quaternary", "text-quinary"];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.07,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.92 },
  visible: { opacity: 1, y: 0, scale: 1 },
};

interface CategoryGridProps {
  onCategorySelect?: (slug: string | null) => void;
}

const CategoryGrid = ({ onCategorySelect }: CategoryGridProps) => {
  const [activeSlug, setActiveSlug] = useState<string | null>(null);
  const [categories, setCategories] = useState<Category[]>(CATEGORIES_FALLBACK);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const data = await getCategories();
        setCategories(data);
      } catch (error) {
        console.error('Failed to fetch categories, using fallback:', error);
        // Keep fallback data
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  const handleSelect = (slug: string | null) => {
    setActiveSlug(slug);
    onCategorySelect?.(slug);
  };

  if (loading) {
    return (
      <section className="relative px-5 py-16 sm:px-6 sm:py-20 md:py-24 lg:py-28">
        <div className="pointer-events-none absolute inset-0 pattern-stripes" aria-hidden="true" />
        <div className="relative z-10 mx-auto max-w-7xl">
          <h2 className="mb-10 text-center font-heading text-3xl font-black uppercase tracking-tight text-shadow-triple sm:mb-12 sm:text-4xl md:text-5xl lg:text-6xl">
            <span className="text-quaternary">SHOP BY</span>{" "}
            <span className="gradient-text">CATEGORY</span>
            <span className="ml-2 inline-block animate-wiggle text-3xl sm:text-4xl" aria-hidden="true">
              👕
            </span>
          </h2>
          <div className="flex justify-center">
            <div className="text-center text-muted-foreground">Loading categories...</div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="relative px-5 py-16 sm:px-6 sm:py-20 md:py-24 lg:py-28">
      <div className="pointer-events-none absolute inset-0 pattern-stripes" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <h2 className="mb-10 text-center font-heading text-3xl font-black uppercase tracking-tight text-shadow-triple sm:mb-12 sm:text-4xl md:text-5xl lg:text-6xl">
          <span className="text-quaternary">SHOP BY</span>{" "}
          <span className="gradient-text">CATEGORY</span>
          <span className="ml-2 inline-block animate-wiggle text-3xl sm:text-4xl" aria-hidden="true">
            👕
          </span>
        </h2>

        <motion.div
          className="grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {/* "All" reset button */}
          <motion.button
            variants={itemVariants}
            onClick={() => handleSelect(null)}
            className={cn(
              "group flex flex-col items-center gap-3 rounded-2xl sm:rounded-3xl border-4 p-5 sm:p-6 text-center transition-all duration-300",
              activeSlug === null
                ? "scale-105 shadow-2xl ring-4 ring-primary/40 border-primary bg-gradient-to-br from-primary/20 to-transparent"
                : "hover:scale-105 hover:shadow-xl bg-muted/40 hover:bg-muted/60",
            )}
          >
            <span className="text-4xl transition-transform group-hover:scale-110 sm:text-5xl">🌐</span>
            <span className="font-heading text-xs font-bold uppercase tracking-widest sm:text-sm text-foreground">
              ALL
            </span>
          </motion.button>

          {categories.map((cat, i) => (
            <motion.button
              key={cat.slug}
              variants={itemVariants}
              onClick={() => handleSelect(cat.slug)}
              className={cn(
                "group flex flex-col items-center gap-3 rounded-2xl sm:rounded-3xl border-4 p-5 sm:p-6 text-center transition-all duration-300",
                activeSlug === cat.slug
                  ? "scale-105 shadow-2xl ring-4 ring-primary/40 border-primary bg-gradient-to-br from-primary/20 to-transparent"
                  : "hover:scale-105 hover:shadow-xl bg-muted/40 hover:bg-muted/60",
                ACCENT_BORDERS[i % ACCENT_BORDERS.length],
              )}
            >
              <span className="text-4xl transition-transform group-hover:scale-110 sm:text-5xl">
                {cat.emoji}
              </span>
              <span
                className={cn(
                  "font-heading text-xs font-bold uppercase tracking-widest sm:text-sm",
                  activeSlug === cat.slug
                    ? ACCENT_TEXT[i % ACCENT_TEXT.length]
                    : "text-foreground/70 group-hover:text-foreground",
                )}
              >
                {cat.name}
              </span>
            </motion.button>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default CategoryGrid;