import { useRef, type ReactNode, type MouseEvent } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";

interface MagneticButtonProps {
  children: ReactNode;
  onClick?: () => void;
  variant?: "primary" | "ghost";
  className?: string;
  ariaLabel?: string;
}

export default function MagneticButton({
  children,
  onClick,
  variant = "primary",
  className = "",
  ariaLabel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  const sx = useSpring(mx, { stiffness: 180, damping: 18, mass: 0.5 });
  const sy = useSpring(my, { stiffness: 180, damping: 18, mass: 0.5 });

  const labelX = useTransform(() => sx.get() * 0.45);
  const labelY = useTransform(() => sy.get() * 0.45);

  const glowBg = useTransform(() => {
    const x = sx.get() * 0.25 + 50;
    const y = sy.get() * 0.25 + 50;
    return `radial-gradient(circle at ${x}% ${y}%, rgba(212,180,131,0.35) 0%, rgba(212,180,131,0) 60%)`;
  });

  const handleMove = (e: MouseEvent<HTMLButtonElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const relX = e.clientX - rect.left - rect.width / 2;
    const relY = e.clientY - rect.top - rect.height / 2;
    mx.set(relX);
    my.set(relY);
  };

  const handleLeave = () => {
    mx.set(0);
    my.set(0);
  };

  const baseClasses =
    "relative overflow-hidden group cursor-pointer select-none transition-colors duration-500";
  const variantClasses =
    variant === "primary"
      ? "border border-sand-gold/40 hover:border-sand-gold bg-charcoal/30 backdrop-blur-sm"
      : "border border-warm-offwhite/25 hover:border-warm-offwhite";

  return (
    <motion.button
      ref={ref}
      type="button"
      aria-label={ariaLabel}
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ x: sx, y: sy }}
      whileTap={{ scale: 0.97 }}
      className={`${baseClasses} ${variantClasses} px-10 py-5 w-full sm:w-auto text-left ${className}`}
    >
      {/* Sand-gold spotlight follow */}
      <motion.span
        aria-hidden
        className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: glowBg }}
      />

      {/* Teal premium fill wipe on hover */}
      <span
        aria-hidden
        className="absolute inset-0 bg-teal-premium -translate-x-full group-hover:translate-x-0 transition-transform duration-700 ease-out"
      />

      {/* Top hairline that draws */}
      <span
        aria-hidden
        className="absolute top-0 left-0 h-[1px] w-0 group-hover:w-full bg-sand-gold transition-[width] duration-700 ease-out"
      />
      <span
        aria-hidden
        className="absolute bottom-0 right-0 h-[1px] w-0 group-hover:w-full bg-sand-gold transition-[width] duration-700 ease-out"
      />

      <motion.span
        style={{ x: labelX, y: labelY }}
        className="button-label text-xs text-warm-offwhite relative z-10 inline-flex items-center gap-3"
      >
        <span>{children}</span>
        <span className="inline-block w-5 h-[1px] bg-sand-gold/60 group-hover:bg-warm-offwhite group-hover:w-8 transition-all duration-500" />
      </motion.span>
    </motion.button>
  );
}
