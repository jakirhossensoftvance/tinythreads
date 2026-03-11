"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { useCart } from "@/lib/cart";
import { useToast } from "@/hooks/use-toast";

import HeroSection from "@/components/sections/HeroSection";
import CategoryGrid from "@/components/sections/CategoryGrid";
import ProductGrid from "@/components/product/ProductGrid";
import PromoBanner from "@/components/sections/PromoBanner";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CartDrawer from "@/components/layout/CartDrawer";
import { Button } from "@/components/ui/button";
import { Sparkles } from "lucide-react";

const Index = () => {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchParams, setSearchParams] = useSearchParams();
  const { setIsOpen } = useCart();
  const { toast } = useToast();

  useEffect(() => {
    const canceled = searchParams.get("canceled");
    if (canceled === "true") {
      // Remove the query param
      setSearchParams(new URLSearchParams());
      // Open the cart
      setIsOpen(true);
      // Show a toast message
      toast({
        title: "Payment Canceled",
        description: "Your payment was canceled. Your cart items are still saved.",
        variant: "destructive",
      });
    }
  }, [searchParams, setSearchParams, setIsOpen, toast]);

  const gridTitle = selectedCategory
    ? selectedCategory.replace(/-/g, " ").toUpperCase()
    : "BEST SELLERS";

  return (
    <div className="relative min-h-screen overflow-hidden bg-background">
      {/* Global patterns */}
      <div className="pointer-events-none fixed inset-0 pattern-dots" aria-hidden="true" />
      <div className="pointer-events-none fixed inset-0 pattern-stripes" aria-hidden="true" />

      <Navbar />
      <CartDrawer />

      <HeroSection />

      <PromoBanner />

      <CategoryGrid onCategorySelect={setSelectedCategory} />

      <div id="shop">
        <ProductGrid
          title={gridTitle}
          selectedCategory={selectedCategory}
        />
      </div>

      {/* CTA */}
      <section className="relative px-5 py-20 sm:px-6 sm:py-24 md:py-32 lg:py-40">
        <div className="pointer-events-none absolute inset-0 pattern-mesh" aria-hidden="true" />

        <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center gap-6 text-center sm:gap-8">
          <span className="animate-float text-5xl sm:text-6xl md:text-7xl" aria-hidden="true">
            ✨
          </span>

          <h2 className="font-heading text-3xl font-black uppercase leading-tight tracking-tighter text-shadow-triple sm:text-4xl md:text-5xl lg:text-6xl">
            JOIN THE <span className="gradient-text">COLOR PARTY!</span>
          </h2>

          <p className="max-w-lg text-base text-foreground/70 sm:text-lg md:text-xl">
            Sign up for 15% off your first order + early access to new drops 🎉
          </p>

          <form
            className="flex w-full max-w-md flex-col gap-4 sm:flex-row sm:gap-3"
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              type="email"
              placeholder="your@email.com"
              className="
                flex-1 rounded-full border-4 border-secondary 
                bg-muted/50 px-5 py-3.5 sm:px-6 sm:py-4
                font-heading text-sm sm:text-base font-bold 
                text-foreground placeholder:text-foreground/30
                focus:border-primary focus:outline-none focus:ring-4 focus:ring-primary/30
              "
            />
            <Button
              variant="default"
              size="default"
              className="w-full sm:w-auto px-8 py-3.5 sm:py-4 text-base"
            >
              <Sparkles className="mr-1.5 h-4 w-4 sm:h-5 sm:w-5" />
              JOIN
            </Button>
          </form>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;