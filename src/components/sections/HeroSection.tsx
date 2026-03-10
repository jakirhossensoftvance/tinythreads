import { motion } from "framer-motion";
import { Rocket, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import FloatingShapes from "@/components/FloatingShapes";

const HeroSection = () => (
  <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 pt-24 pb-16">
    <div className="pointer-events-none absolute inset-0 pattern-mesh" aria-hidden="true" />
    <div className="pointer-events-none absolute inset-0 pattern-dots" aria-hidden="true" />

    <FloatingShapes />

    {/* Background mega text */}
    <span
      className="pointer-events-none absolute select-none font-display text-[10rem] leading-none tracking-tight text-primary/10 md:text-[18rem]"
      aria-hidden="true"
    >
      PLAY
    </span>

    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="relative z-10 flex flex-col items-center gap-8 text-center"
    >
      <span className="animate-bounce-subtle text-7xl" aria-hidden="true">🧸</span>

      <h1 className="font-heading text-5xl font-black uppercase leading-none tracking-tighter text-shadow-mega md:text-7xl lg:text-9xl">
        <span className="gradient-text">TINY</span>
        <br />
        <span className="text-foreground">THREADS</span>
      </h1>

      <p className="max-w-2xl text-lg font-medium leading-relaxed text-foreground/80 md:text-xl">
        The most joyful kids' clothing on planet Earth. Bold colors, wild prints,
        and unlimited fun for your little adventurers. 🌈
      </p>

      <div className="flex flex-wrap items-center justify-center gap-4">
        <Button variant="hero" size="lg" asChild>
          <a href="#shop">
            <Rocket className="mr-1" /> SHOP NOW
          </a>
        </Button>
        <Button variant="secondary" size="lg" asChild>
          <a href="#new">
            <Sparkles className="mr-1" /> NEW ARRIVALS
          </a>
        </Button>
      </div>
    </motion.div>

    {/* Decorative ring */}
    <div
      className="pointer-events-none absolute h-[500px] w-[500px] rounded-full border-4 border-dashed border-quinary/20 animate-spin-slow"
      aria-hidden="true"
    />
  </section>
);

export default HeroSection;
