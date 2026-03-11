import { X, Minus, Plus, ShoppingBag, Sparkles } from "lucide-react";
import { useCart } from "@/lib/cart";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

const ACCENT_BORDERS = [
  "border-primary",
  "border-secondary",
  "border-tertiary",
  "border-quaternary",
  "border-quinary",
];

const CartDrawer = () => {
  const { items, removeItem, updateQuantity, totalItems, totalPrice, isOpen, setIsOpen } = useCart();
  const [isLoading, setIsLoading] = useState(false);

  const handleCheckout = async () => {
    if (items.length === 0 || isLoading) return;

    setIsLoading(true);

    try {
      // Prepare full cart snapshot (including size, colors, etc.)
      const checkoutItems = items.map((item) => ({
        id: item.product.id,
        name: item.product.name,
        price: item.product.price,
        quantity: item.quantity,
        image: item.product.image,
        category: item.product.category,
        colors: item.product.colors,
        size: item.size,
        originalPrice: item.product.originalPrice,
        badge: item.product.badge,
        rating: item.product.rating,
      }));

      const response = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/create-checkout-session`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            // Use anon key for public access (no auth required)
            "apikey": import.meta.env.VITE_SUPABASE_ANON_KEY,
          },
          body: JSON.stringify({ items: checkoutItems }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to create checkout session");
      }

      const { url } = data;

      if (!url) {
        throw new Error("No checkout URL received from server");
      }

      // Modern replacement for redirectToCheckout → direct navigation
      window.location.href = url;

    } catch (err: unknown) {
      console.error("Checkout error:", err);
      const errorMessage =
        err instanceof Error ? err.message : "Something went wrong during checkout";
      alert(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 z-50 bg-background/60 backdrop-blur-sm"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col border-l-4 border-dashed border-primary bg-background"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b-4 border-secondary p-6">
              <h2 className="font-heading text-2xl font-black uppercase tracking-tight text-shadow-single">
                <ShoppingBag className="mr-2 inline h-6 w-6 text-tertiary" />
                YOUR BAG
                <span className="ml-2 text-2xl" aria-hidden="true">🛒</span>
              </h2>
              <button
                onClick={() => setIsOpen(false)}
                className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-primary text-primary transition-all hover:scale-110 hover:bg-primary hover:text-primary-foreground"
                aria-label="Close cart"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto p-6">
              {items.length === 0 ? (
                <div className="flex flex-col items-center gap-4 pt-20 text-center">
                  <span className="animate-float text-6xl" aria-hidden="true">🧸</span>
                  <p className="font-heading text-lg font-bold uppercase text-foreground/50">
                    Your bag is empty!
                  </p>
                  <p className="text-sm text-foreground/40">Time to add some dopamine 🌈</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {items.map((item, i) => (
                    <div
                      key={`${item.product.id}-${item.size}`}
                      className={cn(
                        "flex gap-4 rounded-2xl border-2 bg-card/60 p-4",
                        ACCENT_BORDERS[i % 5]
                      )}
                    >
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="h-20 w-20 rounded-xl border-2 border-muted object-cover"
                      />
                      <div className="flex flex-1 flex-col gap-1">
                        <h4 className="font-heading text-sm font-bold uppercase">
                          {item.product.name}
                        </h4>
                        <p className="text-xs text-foreground/50">Size: {item.size}</p>
                        <p className="font-heading text-sm font-black text-secondary">
                          ${(item.product.price * item.quantity).toFixed(2)}
                        </p>
                        <div className="mt-1 flex items-center gap-2">
                          <button
                            onClick={() =>
                              updateQuantity(item.product.id, item.size, item.quantity - 1)
                            }
                            className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-muted text-foreground/60 hover:border-primary hover:text-primary"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="font-heading text-sm font-bold">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() =>
                              updateQuantity(item.product.id, item.size, item.quantity + 1)
                            }
                            className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-muted text-foreground/60 hover:border-secondary hover:text-secondary"
                            aria-label="Increase quantity"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                          <button
                            onClick={() => removeItem(item.product.id, item.size)}
                            className="ml-auto text-xs font-bold uppercase text-destructive hover:underline"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t-4 border-tertiary p-6">
                <div className="mb-4 flex items-center justify-between">
                  <span className="font-heading text-sm font-bold uppercase tracking-widest text-foreground/60">
                    Total ({totalItems} items)
                  </span>
                  <span className="font-heading text-2xl font-black text-tertiary text-shadow-single">
                    ${totalPrice.toFixed(2)}
                  </span>
                </div>

                <Button
                  variant="hero"
                  size="lg"
                  className="w-full"
                  onClick={handleCheckout}
                  disabled={isLoading || items.length === 0}
                >
                  {isLoading ? (
                    <>
                      <span className="animate-spin mr-2 h-5 w-5 border-2 border-current border-t-transparent rounded-full" />
                      Processing...
                    </>
                  ) : (
                    <>
                      <Sparkles className="mr-1 h-5 w-5" />
                      CHECKOUT
                    </>
                  )}
                </Button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartDrawer;