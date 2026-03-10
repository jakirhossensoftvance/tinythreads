import { cn } from "@/lib/utils";
import { useState } from "react";

interface SizeSelectorProps {
  sizes: string[];
  selected?: string;
  onSelect: (size: string) => void;
  className?: string;
}

const ACCENT_BORDERS = [
  "border-primary",
  "border-secondary",
  "border-tertiary",
  "border-quaternary",
  "border-quinary",
];

const SizeSelector = ({ sizes, selected, onSelect, className }: SizeSelectorProps) => (
  <div className={cn("flex flex-wrap gap-2", className)}>
    {sizes.map((size, i) => (
      <button
        key={size}
        onClick={() => onSelect(size)}
        className={cn(
          "h-9 min-w-[2.25rem] rounded-full border-2 px-3 font-heading text-xs font-bold uppercase tracking-wider transition-all duration-200 hover:scale-110",
          selected === size
            ? `${ACCENT_BORDERS[i % 5]} bg-primary text-primary-foreground`
            : `${ACCENT_BORDERS[i % 5]} bg-muted/50 text-foreground hover:bg-muted`
        )}
      >
        {size}
      </button>
    ))}
  </div>
);

export default SizeSelector;
