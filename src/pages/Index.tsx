import { Rocket, Sparkles, Zap, Palette, Music, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import FloatingShapes from "@/components/FloatingShapes";
import MaxCard from "@/components/MaxCard";

const FEATURES = [
  { icon: Zap, emoji: "⚡", title: "INSTANT ENERGY", desc: "Pure dopamine hits delivered at lightspeed. No waiting, no loading, just vibes." },
  { icon: Palette, emoji: "🎨", title: "COLOR OVERLOAD", desc: "Every pixel screams joy. We don't do muted. We do MAXIMUM." },
  { icon: Music, emoji: "🎵", title: "HYPERPOP FEELS", desc: "The visual equivalent of your favorite hyperpop banger on repeat." },
  { icon: Heart, emoji: "💖", title: "PURE SEROTONIN", desc: "Scientifically engineered to make your brain go brrr." },
  { icon: Rocket, emoji: "🚀", title: "LAUNCH MODE", desc: "Blast off into a universe where boring doesn't exist." },
  { icon: Sparkles, emoji: "✨", title: "SPARKLE FACTOR", desc: "If it doesn't sparkle, it doesn't ship. That's the rule." },
];

const ACCENT_COLORS = [
  "text-primary",
  "text-secondary",
  "text-tertiary",
  "text-quaternary",
  "text-quinary",
];

const ACCENT_BG = [
  "bg-primary/20",
  "bg-secondary/20",
  "bg-tertiary/20",
  "bg-quaternary/20",
  "bg-quinary/20",
];

const ACCENT_BORDER = [
  "border-primary",
  "border-secondary",
  "border-tertiary",
  "border-quaternary",
  "border-quinary",
];

const Index = () => {
  return (
    <div className="relative min-h-screen overflow-hidden bg-background">
      {/* Global patterns */}
      <div className="pointer-events-none fixed inset-0 pattern-dots" aria-hidden="true" />
      <div className="pointer-events-none fixed inset-0 pattern-stripes" aria-hidden="true" />

      <FloatingShapes />

      {/* === HERO === */}
      <section className="relative flex min-h-screen flex-col items-center justify-center px-6 py-24">
        <div className="pointer-events-none absolute inset-0 pattern-mesh" aria-hidden="true" />

        {/* Background mega text */}
        <span
          className="pointer-events-none absolute select-none font-display text-[12rem] leading-none tracking-tight text-primary/10 md:text-[20rem]"
          aria-hidden="true"
        >
          WOW
        </span>

        <div className="relative z-10 flex flex-col items-center gap-8 text-center">
          <span className="animate-bounce-subtle text-7xl" aria-hidden="true">🚀</span>

          <h1 className="font-heading text-5xl font-black uppercase leading-none tracking-tighter text-shadow-mega md:text-7xl lg:text-9xl">
            <span className="gradient-text">DOPAMINE</span>
            <br />
            <span className="text-foreground">OVERLOAD</span>
          </h1>

          <p className="max-w-2xl text-lg font-medium leading-relaxed text-foreground/80 md:text-xl">
            Welcome to the most aggressively joyful design system ever created.
            Minimalism is dead. Long live the chaos.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button variant="hero" size="lg">
              <Rocket className="mr-1" /> LET'S GO
            </Button>
            <Button variant="secondary" size="lg">
              EXPLORE MORE
            </Button>
          </div>
        </div>

        {/* Decorative ring */}
        <div
          className="pointer-events-none absolute h-[500px] w-[500px] rounded-full border-4 border-dashed border-quinary/20 animate-spin-slow"
          aria-hidden="true"
        />
      </section>

      {/* === STATS === */}
      <section className="relative px-6 py-24">
        <div className="mx-auto grid max-w-5xl grid-cols-2 gap-6 md:grid-cols-4">
          {[
            { val: "∞", label: "COLORS" },
            { val: "0", label: "BORING PX" },
            { val: "100%", label: "DOPAMINE" },
            { val: "24/7", label: "VIBES" },
          ].map((stat, i) => (
            <div
              key={i}
              className={`rounded-3xl border-4 ${ACCENT_BORDER[i % 5]} ${ACCENT_BG[i % 5]} p-6 text-center transition-all duration-300 hover:scale-105`}
            >
              <div className={`font-heading text-4xl font-black ${ACCENT_COLORS[i % 5]} text-shadow-single md:text-5xl`}>
                {stat.val}
              </div>
              <div className="mt-2 font-heading text-sm font-bold uppercase tracking-widest text-foreground/70">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* === FEATURES === */}
      <section className="relative px-6 py-24">
        <div className="pointer-events-none absolute inset-0 pattern-checker" aria-hidden="true" />

        <div className="relative z-10 mx-auto max-w-7xl">
          <h2 className="mb-16 text-center font-heading text-4xl font-black uppercase tracking-tighter text-shadow-triple md:text-6xl">
            <span className="text-secondary">WHY</span>{" "}
            <span className="gradient-text">MAXIMALISM</span>
            <span className="ml-2 inline-block animate-wiggle text-5xl" aria-hidden="true">🔥</span>
          </h2>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((feat, i) => (
              <MaxCard key={i} index={i}>
                <div className="mb-4 flex items-center gap-3">
                  <div
                    className={`flex h-14 w-14 items-center justify-center rounded-full border-4 ${ACCENT_BORDER[i % 5]} ${ACCENT_BG[i % 5]}`}
                  >
                    <feat.icon className={`h-7 w-7 ${ACCENT_COLORS[i % 5]}`} strokeWidth={2.5} />
                  </div>
                  <span className="text-4xl" aria-hidden="true">{feat.emoji}</span>
                </div>
                <h3 className={`font-heading text-xl font-black uppercase tracking-tight text-shadow-single ${ACCENT_COLORS[i % 5]}`}>
                  {feat.title}
                </h3>
                <p className="mt-2 text-base leading-relaxed text-foreground/70">{feat.desc}</p>
              </MaxCard>
            ))}
          </div>
        </div>
      </section>

      {/* === CTA === */}
      <section className="relative px-6 py-32">
        <div className="pointer-events-none absolute inset-0 pattern-mesh" aria-hidden="true" />
        <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center gap-8 text-center">
          <span className="animate-float text-7xl" aria-hidden="true">✨</span>
          <h2 className="font-heading text-4xl font-black uppercase leading-tight tracking-tighter text-shadow-triple md:text-6xl">
            READY TO <span className="gradient-text">FEEL SOMETHING?</span>
          </h2>
          <p className="text-lg text-foreground/70 md:text-xl">
            Stop scrolling boring pages. Start building with maximum dopamine.
          </p>
          <Button variant="hero" size="lg">
            <Sparkles className="mr-1" /> INJECT DOPAMINE
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t-4 border-dashed border-quinary px-6 py-8 text-center">
        <p className="font-heading text-sm font-bold uppercase tracking-widest text-foreground/40">
          MADE WITH 💖 AND ZERO RESTRAINT
        </p>
      </footer>
    </div>
  );
};

export default Index;
