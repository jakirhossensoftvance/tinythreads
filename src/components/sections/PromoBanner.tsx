import { motion } from "framer-motion";
import { Truck, RefreshCcw, Shield, Gift } from "lucide-react";
import { cn } from "@/lib/utils";

const PERKS = [
  { icon: Truck, label: "FREE SHIPPING", desc: "On orders $50+", emoji: "🚀" },
  { icon: RefreshCcw, label: "EASY RETURNS", desc: "30-day returns", emoji: "♻️" },
  { icon: Shield, label: "KID SAFE", desc: "Certified materials", emoji: "🛡️" },
  { icon: Gift, label: "GIFT WRAP", desc: "Free with any order", emoji: "🎁" },
];

const ACCENT_BORDERS = ["border-primary", "border-secondary", "border-tertiary", "border-quaternary"];
const ACCENT_BG = ["bg-primary/15", "bg-secondary/15", "bg-tertiary/15", "bg-quaternary/15"];
const ACCENT_TEXT = ["text-primary", "text-secondary", "text-tertiary", "text-quaternary"];

const PromoBanner = () => (
  <section className="relative px-6 py-20">
    <div className="pointer-events-none absolute inset-0 pattern-mesh" aria-hidden="true" />
    <div className="relative z-10 mx-auto grid max-w-5xl grid-cols-2 gap-5 md:grid-cols-4">
      {PERKS.map((perk, i) => (
        <motion.div
          key={perk.label}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.1 }}
          className={cn(
            "flex flex-col items-center gap-3 rounded-3xl border-4 p-6 text-center transition-all duration-300 hover:scale-105",
            ACCENT_BORDERS[i],
            ACCENT_BG[i]
          )}
        >
          <div className={cn("flex h-14 w-14 items-center justify-center rounded-full border-4", ACCENT_BORDERS[i], ACCENT_BG[i])}>
            <perk.icon className={cn("h-7 w-7", ACCENT_TEXT[i])} strokeWidth={2.5} />
          </div>
          <span className="text-2xl" aria-hidden="true">{perk.emoji}</span>
          <h3 className={cn("font-heading text-sm font-black uppercase tracking-widest", ACCENT_TEXT[i])}>
            {perk.label}
          </h3>
          <p className="text-xs text-foreground/60">{perk.desc}</p>
        </motion.div>
      ))}
    </div>
  </section>
);

export default PromoBanner;
