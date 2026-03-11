import { Sparkles, Heart, Instagram, Twitter } from "lucide-react";

const Footer = () => (
  <footer className="relative border-t-4 border-dashed border-quinary bg-background">
    <div className="pointer-events-none absolute inset-0 pattern-dots opacity-[0.04]" aria-hidden="true" />
    <div className="relative z-10 mx-auto max-w-7xl px-6 py-16">
      <div className="grid gap-12 md:grid-cols-4">
        {/* Brand */}
        <div className="md:col-span-2">
          <a href="/" className="mb-4 flex items-center gap-2 font-display text-3xl tracking-wide text-primary">
            <Sparkles className="h-7 w-7 text-tertiary" />
            TINY THREADS
            <span aria-hidden="true">🌈</span>
          </a>
          <p className="max-w-sm text-base text-foreground/60">
            The most joyful children's clothing brand in the universe. Bold colors, wild prints, and unlimited fun for little adventurers.
          </p>
        </div>

        {/* Links */}
        <div>
          <h4 className="mb-4 font-heading text-sm font-bold uppercase tracking-widest text-secondary">Shop</h4>
          <ul className="space-y-2 text-sm text-foreground/60">
            {["New Arrivals", "Best Sellers", "Sale", "Gift Cards"].map((l) => (
              <li key={l}>
                <a href="#" className="transition-colors hover:text-primary">{l}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-4 font-heading text-sm font-bold uppercase tracking-widest text-quaternary">Help</h4>
          <ul className="space-y-2 text-sm text-foreground/60">
            {["Size Guide", "Shipping", "Returns", "Contact Us"].map((l) => (
              <li key={l}>
                <a href="#" className="transition-colors hover:text-primary">{l}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-12 flex flex-col items-center gap-4 border-t-2 border-dashed border-muted pt-8 md:flex-row md:justify-between">
        <p className="font-heading text-xs font-bold uppercase tracking-widest text-foreground/30">
          MADE WITH <Heart className="inline h-3 w-3 fill-primary text-primary" /> BY{" "}
          <a
            href="https://github.com/jakir-hossen-4928"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:text-secondary transition-colors"
          >
            JAKIR HOSSEN
          </a>{" "}
          © 2026
        </p>
        <div className="flex gap-3">
          <a href="#" className="text-foreground/40 transition-colors hover:text-secondary" aria-label="Instagram">
            <Instagram className="h-5 w-5" />
          </a>
          <a href="#" className="text-foreground/40 transition-colors hover:text-primary" aria-label="Twitter">
            <Twitter className="h-5 w-5" />
          </a>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
