import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap font-heading font-bold uppercase tracking-widest ring-offset-background transition-all duration-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary focus-visible:ring-offset-4 focus-visible:ring-offset-quinary disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-5 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "rounded-full border-4 border-tertiary bg-gradient-to-r from-primary via-quinary to-secondary text-foreground glow-accent hover:scale-110 hover:shadow-[0_0_30px_rgba(255,58,242,0.7),0_0_60px_rgba(0,245,212,0.4)] active:scale-95",
        destructive:
          "rounded-full border-4 border-quaternary bg-destructive text-destructive-foreground hover:scale-105 active:scale-95",
        outline:
          "rounded-full border-4 border-primary bg-muted/50 text-foreground shadow-multi hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-multi-lg active:translate-x-0 active:translate-y-0 active:shadow-none",
        secondary:
          "rounded-full border-4 border-dashed border-secondary text-secondary hover:border-solid hover:bg-secondary hover:text-secondary-foreground hover:scale-105 active:scale-95",
        ghost:
          "rounded-full text-foreground hover:bg-muted/40 hover:scale-105",
        link: "text-primary underline-offset-4 hover:underline",
        hero:
          "rounded-full border-4 border-tertiary bg-gradient-to-r from-primary via-quinary to-secondary text-foreground text-lg glow-accent-lg hover:scale-110 hover:shadow-[0_0_50px_rgba(255,58,242,0.8),0_0_100px_rgba(0,245,212,0.5)] active:scale-95",
      },
      size: {
        default: "h-14 px-10 text-base",
        sm: "h-10 px-6 text-sm",
        lg: "h-16 px-12 text-lg",
        icon: "h-14 w-14",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />;
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
