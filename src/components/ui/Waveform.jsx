import { useMemo } from "react";
import { motion } from "framer-motion";

/**
 * Waveform
 * The page's signature element: an animated speech waveform.
 * Used in the hero, as a section divider, and (subtly) on card
 * hover — literalizing "speech recognition" as a recurring motif
 * instead of a generic gradient or circuit illustration.
 *
 * variant: 'hero' (tall, many bars, ambient float)
 *          'divider' (short, low-key, sits in section seams)
 *          'inline' (small, used inside cards/buttons)
 */
export default function Waveform({
  variant = "divider",
  barCount,
  color = "var(--signal)",
  className = "",
}) {
  const count = barCount || (variant === "hero" ? 64 : variant === "inline" ? 12 : 40);

  // Deterministic pseudo-random heights so SSR/CSR (and re-renders)
  // stay stable, but the pattern still reads as organic speech, not
  // a uniform sine wave.
  const heights = useMemo(() => {
    let seed = 42;
    const rand = () => {
      seed = (seed * 9301 + 49297) % 233280;
      return seed / 233280;
    };
    return Array.from({ length: count }, (_, i) => {
      const base = Math.abs(Math.sin(i * 0.45)) * 0.7 + rand() * 0.4;
      return Math.max(0.08, Math.min(1, base));
    });
  }, [count]);

  const heightFor = (variant) =>
    variant === "hero" ? 64 : variant === "inline" ? 16 : 28;
  const maxH = heightFor(variant);

  return (
    <div
      className={`waveform waveform--${variant} ${className}`}
      role="img"
      aria-label="Decorative speech waveform"
    >
      {heights.map((h, i) => (
        <motion.span
          key={i}
          className="waveform__bar"
          style={{
            background: color,
            height: `${Math.round(h * maxH)}px`,
          }}
          animate={
            variant === "hero"
              ? {
                  scaleY: [1, 0.4 + h * 0.8, 1],
                }
              : undefined
          }
          transition={
            variant === "hero"
              ? {
                  duration: 1.4 + (i % 5) * 0.18,
                  repeat: Infinity,
                  repeatType: "mirror",
                  ease: "easeInOut",
                  delay: i * 0.02,
                }
              : undefined
          }
        />
      ))}
    </div>
  );
}
