import HeroSection from "@/components/sections/HeroSection";
import CategoryGrid from "@/components/sections/CategoryGrid";
import ProductGrid from "@/components/product/ProductGrid";
import PromoBanner from "@/components/sections/PromoBanner";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CartDrawer from "@/components/layout/CartDrawer";
import { PRODUCTS } from "@/data/products";
import { Button } from "@/components/ui/button";
import { Sparkles } from "lucide-react";

const Index = () => {
  return (
    <div className="relative min-h-screen overflow-hidden bg-background">
      {/* Global patterns */}
      <div className="pointer-events-none fixed inset-0 pattern-dots" aria-hidden="true" />
      <div className="pointer-events-none fixed inset-0 pattern-stripes" aria-hidden="true" />

      <Navbar />
      <CartDrawer />

      <HeroSection />

      <PromoBanner />

      <CategoryGrid />

      <div id="shop">
        <ProductGrid products={PRODUCTS} title="BEST SELLERS" />
      </div>

      {/* CTA */}
      <section className="relative px-6 py-32">
        <div className="pointer-events-none absolute inset-0 pattern-mesh" aria-hidden="true" />
        <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center gap-8 text-center">
          <span className="animate-float text-7xl" aria-hidden="true">✨</span>
          <h2 className="font-heading text-4xl font-black uppercase leading-tight tracking-tighter text-shadow-triple md:text-6xl">
            JOIN THE <span className="gradient-text">COLOR PARTY!</span>
          </h2>
          <p className="text-lg text-foreground/70 md:text-xl">
            Sign up for 15% off your first order + early access to new drops 🎉
          </p>
          <div className="flex w-full max-w-md gap-3">
            <input
              type="email"
              placeholder="your@email.com"
              className="flex-1 rounded-full border-4 border-secondary bg-muted/50 px-6 py-3 font-heading text-sm font-bold text-foreground placeholder:text-foreground/30 focus:border-primary focus:outline-none focus:ring-4 focus:ring-primary/30"
            />
            <Button variant="default" size="default">
              <Sparkles className="mr-1 h-4 w-4" /> JOIN
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
