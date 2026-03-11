import { useState } from "react";
import { motion } from "framer-motion";
import { Star } from "lucide-react";
import type { Product } from "@/data/products";
import PriceTag from "./PriceTag";
import SizeSelector from "./SizeSelector";
import AddToCartButton from "./AddToCartButton";
import { useCart } from "@/lib/cart";
import { cn } from "@/lib/utils";

const ACCENT_BORDERS = ["border-primary", "border-secondary", "border-tertiary", "border-quaternary", "border-quinary"];
const ACCENT_BG = ["bg-primary/20", "bg-secondary/20", "bg-tertiary/20", "bg-quaternary/20", "bg-quinary/20"];
const ACCENT_TEXT = ["text-primary", "text-secondary", "text-tertiary", "text-quaternary", "text-quinary"];
const BADGE_BG = ["bg-primary", "bg-secondary", "bg-tertiary", "bg-quaternary", "bg-quinary"];

const SHADOW_STYLES = [
  "shadow-[6px_6px_0_hsl(var(--tertiary)),12px_12px_0_hsl(var(--primary))]",
  "shadow-[6px_6px_0_hsl(var(--primary)),12px_12px_0_hsl(var(--quaternary))]",
  "shadow-[6px_6px_0_hsl(var(--quinary)),12px_12px_0_hsl(var(--secondary))]",
  "shadow-[6px_6px_0_hsl(var(--secondary)),12px_12px_0_hsl(var(--tertiary))]",
  "shadow-[6px_6px_0_hsl(var(--primary)),12px_12px_0_hsl(var(--quinary))]",
];

const ROTATIONS = ["rotate-1", "-rotate-1", "rotate-0", "rotate-1", "-rotate-1"];

interface ProductCardProps {
  product: Product;
  index: number;
}

const ProductCard = ({ product, index }: ProductCardProps) => {
  const [selectedSize, setSelectedSize] = useState<string>("");
  const { addItem } = useCart();
  const ci = index % 5;

  const handleAdd = () => {
    if (!selectedSize) return;
    addItem(product, selectedSize);
    setSelectedSize("");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className={cn(
        "group relative flex flex-col rounded-3xl border-4 bg-card/80 backdrop-blur-sm transition-all duration-300",
        ACCENT_BORDERS[ci],
        SHADOW_STYLES[ci],
        ROTATIONS[ci],
        "hover:scale-[1.03] hover:rotate-0"
      )}
    >
      {/* Badge */}
      {product.badge && (
        <span
          className={cn(
            "absolute -right-3 -top-3 z-20 rounded-full border-2 border-foreground px-3 py-1 font-heading text-xs font-black uppercase tracking-widest text-foreground animate-bounce-subtle",
            BADGE_BG[ci]
          )}
        >
          {product.badge}
        </span>
      )}

      {/* Image */}
      <div className={cn("relative overflow-hidden rounded-t-[20px] border-b-4", ACCENT_BORDERS[ci])}>
        <img
          src={product.image}
          alt={product.name}
          className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-110"
          loading="lazy"
        />
        <div className="pointer-events-none absolute inset-0 pattern-dots opacity-[0.04]" />
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col gap-3 p-5">
        {/* Color dots */}
        <div className="flex items-center gap-1.5">
          {product.colors.map((color, i) => (
            <span
              key={i}
              className="h-4 w-4 rounded-full border-2 border-foreground/30"
              style={{ backgroundColor: color }}
              aria-label={`Color option ${i + 1}`}
            />
          ))}
          <div className="ml-auto flex items-center gap-1">
            <Star className="h-3.5 w-3.5 fill-tertiary text-tertiary" />
            <span className="font-heading text-xs font-bold text-tertiary">{product.rating}</span>
          </div>
        </div>

        {/* Title */}
        <h3 className={cn("font-heading text-lg font-black uppercase tracking-tight text-shadow-single", ACCENT_TEXT[ci])}>
          {product.name}
        </h3>

        <PriceTag price={product.price} originalPrice={product.original_price} />

        {/* Sizes */}
        <SizeSelector sizes={product.sizes} selected={selectedSize} onSelect={setSelectedSize} />

        {/* Add to cart */}
        <AddToCartButton onClick={handleAdd} disabled={!selectedSize} className="mt-auto w-full" />
      </div>
    </motion.div>
  );
};

export default ProductCard;
