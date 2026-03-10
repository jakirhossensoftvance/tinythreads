import { Sparkles, Star, Zap, Circle, Square, Triangle } from "lucide-react";

const shapes = [
  { Icon: Sparkles, className: "text-primary top-[8%] left-[5%] h-8 w-8 animate-float", delay: "0s" },
  { Icon: Star, className: "text-secondary top-[15%] right-[8%] h-12 w-12 animate-wiggle", delay: "0.5s" },
  { Icon: Zap, className: "text-tertiary top-[30%] left-[3%] h-10 w-10 animate-bounce-subtle", delay: "1s" },
  { Icon: Circle, className: "text-quaternary top-[50%] right-[4%] h-6 w-6 animate-float-reverse", delay: "1.5s" },
  { Icon: Square, className: "text-quinary top-[70%] left-[7%] h-8 w-8 animate-spin-slow", delay: "0.3s" },
  { Icon: Triangle, className: "text-primary top-[85%] right-[10%] h-10 w-10 animate-float", delay: "2s" },
  { Icon: Sparkles, className: "text-tertiary top-[45%] left-[92%] h-6 w-6 animate-wiggle", delay: "0.8s" },
  { Icon: Star, className: "text-secondary top-[60%] left-[2%] h-14 w-14 animate-float-reverse", delay: "1.2s" },
];

const FloatingShapes = () => (
  <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
    {shapes.map((shape, i) => (
      <shape.Icon
        key={i}
        className={`absolute ${shape.className}`}
        style={{ animationDelay: shape.delay }}
        strokeWidth={2.5}
      />
    ))}
  </div>
);

export default FloatingShapes;
