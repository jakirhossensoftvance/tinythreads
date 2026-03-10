import ProductCard from "./ProductCard";
import type { Product } from "@/data/products";

interface ProductGridProps {
  products: Product[];
  title?: string;
}

const ProductGrid = ({ products, title }: ProductGridProps) => (
  <section className="relative px-6 py-24">
    <div className="pointer-events-none absolute inset-0 pattern-checker" aria-hidden="true" />
    <div className="relative z-10 mx-auto max-w-7xl">
      {title && (
        <h2 className="mb-16 text-center font-heading text-4xl font-black uppercase tracking-tighter text-shadow-triple md:text-6xl">
          <span className="gradient-text">{title}</span>
          <span className="ml-3 inline-block animate-wiggle text-5xl" aria-hidden="true">🛍️</span>
        </h2>
      )}
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {products.map((product, i) => (
          <ProductCard key={product.id} product={product} index={i} />
        ))}
      </div>
    </div>
  </section>
);

export default ProductGrid;
