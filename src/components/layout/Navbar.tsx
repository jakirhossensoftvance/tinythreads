import { ShoppingCart, Sparkles, Menu, X } from "lucide-react";
import { useState } from "react";
import { useCart } from "@/lib/cart";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "Shop", href: "#shop" },
  { label: "New In", href: "#new" },
  { label: "Sale", href: "#sale" },
  { label: "About", href: "#about" },
];

const Navbar = () => {
  const { totalItems, setIsOpen } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="fixed top-0 z-50 w-full border-b-4 border-dashed border-primary bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        {/* Logo */}
        <a href="/" className="flex items-center gap-2 font-display text-2xl tracking-wide text-primary transition-transform hover:scale-105 md:text-3xl">
          <Sparkles className="h-6 w-6 animate-wiggle text-tertiary" />
          TINY THREADS
          <span className="text-2xl" aria-hidden="true">🌈</span>
        </a>

        {/* Desktop links */}
        <div className="hidden items-center gap-6 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="font-heading text-sm font-bold uppercase tracking-widest text-foreground/70 transition-colors hover:text-secondary"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Cart + Mobile toggle */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsOpen(true)}
            className="relative flex h-11 w-11 items-center justify-center rounded-full border-2 border-secondary bg-muted/50 text-secondary transition-all hover:scale-110 hover:bg-secondary hover:text-secondary-foreground"
            aria-label="Open cart"
          >
            <ShoppingCart className="h-5 w-5" />
            {totalItems > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-tertiary font-heading text-[10px] font-black text-background">
                {totalItems}
              </span>
            )}
          </button>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-primary text-primary md:hidden"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="border-t-2 border-primary/30 bg-background px-6 py-4 md:hidden">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block py-3 font-heading text-base font-bold uppercase tracking-widest text-foreground/80 transition-colors hover:text-primary"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
