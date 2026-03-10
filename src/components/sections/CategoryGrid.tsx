import { motion } from "framer-motion";
import { CATEGORIES } from "@/data/products";
import { cn } from "@/lib/utils";

const ACCENT_BORDERS = ["border-primary", "border-secondary", "border-tertiary", "border-quaternary", "border-quinary"];
const ACCENT_BG = ["bg-primary/15", "bg-secondary/15", "bg-tertiary/15", "bg-quaternary/15", "bg-quinary/15"];
const ACCENT_TEXT = ["text-primary", "text-secondary", "text-tertiary", "text-quaternary", "text-quinary"];

const CategoryGrid = () => (
  <section className="relative px-6 py-24">
    <div className="pointer-events-none absolute inset-0 pattern-stripes" aria-hidden="true" />
    <div className="relative z-10 mx-auto max-w-5xl">
      <h2 className="mb-12 text-center font-heading text-4xl font-black uppercase tracking-tighter text-shadow-triple md:text-6xl">
        <span className="text-quaternary">SHOP BY</span>{" "}
        <span className="gradient-text">CATEGORY</span>
        <span className="ml-2 inline-block animate-wiggle text-4xl" aria-hidden="true">👕</span>
      </h2>

      <div className="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-6">
        {CATEGORIES.map((cat, i) => (
          <motion.a
            key={cat.slug}
            href={`#${cat.slug}`}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: i * 0.06 }}
            className={cn(
              "flex flex-col items-center gap-3 rounded-3xl border-4 p-6 text-center transition-all duration-300 hover:scale-110 hover:rotate-2",
              ACCENT_BORDERS[i % 5],
              ACCENT_BG[i % 5]
            )}
          >
            <span className="text-5xl">{cat.emoji}</span>
            <span className={cn("font-heading text-sm font-bold uppercase tracking-widest", ACCENT_TEXT[i % 5])}>
              {cat.name}
            </span>
          </motion.a>
        ))}
      </div>
    </div>
  </section>
);

export default CategoryGrid;
