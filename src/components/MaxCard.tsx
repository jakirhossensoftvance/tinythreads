import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

const ACCENT_BORDERS = [
  "border-primary",
  "border-secondary",
  "border-tertiary",
  "border-quaternary",
  "border-quinary",
];
const ACCENT_SHADOW_COLORS = [
  "shadow-[8px_8px_0_hsl(var(--tertiary)),16px_16px_0_hsl(var(--primary))]",
  "shadow-[8px_8px_0_hsl(var(--primary)),16px_16px_0_hsl(var(--quaternary))]",
  "shadow-[8px_8px_0_hsl(var(--quinary)),16px_16px_0_hsl(var(--secondary))]",
  "shadow-[8px_8px_0_hsl(var(--secondary)),16px_16px_0_hsl(var(--tertiary))]",
  "shadow-[8px_8px_0_hsl(var(--primary)),16px_16px_0_hsl(var(--quinary))]",
];

interface MaxCardProps {
  index: number;
  children: ReactNode;
  className?: string;
}

const MaxCard = ({ index, children, className }: MaxCardProps) => {
  const borderStyle = index % 2 === 0 ? "border-solid" : "border-dashed";
  const rotation = index % 3 === 0 ? "rotate-1" : index % 3 === 1 ? "-rotate-1" : "rotate-0";
  const offset = index % 2 === 1 ? "md:translate-y-8" : "";

  return (
    <div
      className={cn(
        "rounded-3xl border-4 bg-card/80 backdrop-blur-sm p-8 transition-all duration-300 hover:scale-[1.02] hover:rotate-2",
        ACCENT_BORDERS[index % 5],
        ACCENT_SHADOW_COLORS[index % 5],
        borderStyle,
        rotation,
        offset,
        className
      )}
    >
      {children}
    </div>
  );
};

export default MaxCard;
