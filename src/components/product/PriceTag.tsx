import { cn } from "@/lib/utils";

const ACCENT_COLORS = ["bg-primary", "bg-secondary", "bg-tertiary", "bg-quaternary", "bg-quinary"];

interface PriceTagProps {
  price: number;
  originalPrice?: number | null;
  className?: string;
}

const PriceTag = ({ price, originalPrice, className }: PriceTagProps) => (
  <div className={cn("flex items-center gap-2", className)}>
    <span className="font-heading text-2xl font-black text-secondary">
      ${price.toFixed(2)}
    </span>
    {originalPrice && (
      <span className="font-body text-base text-muted-foreground line-through">
        ${originalPrice.toFixed(2)}
      </span>
    )}
  </div>
);

export default PriceTag;
