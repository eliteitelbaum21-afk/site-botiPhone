import type { ReactNode } from "react";

interface HeroEnterProps {
  children: ReactNode;
  /** seconds; staggers the lines of a hero */
  delay?: number;
  className?: string;
}

/**
 * Entrance for above-the-fold text (H1, sub-line, CTAs).
 * CSS only and never transparent: the text is painted with the first HTML frame,
 * so LCP does not wait for JavaScript and the page reads fine without it.
 * Use `Reveal` for everything below the fold.
 */
export default function HeroEnter({ children, delay = 0, className }: HeroEnterProps) {
  return (
    <div className={className ? `hero-enter ${className}` : "hero-enter"} style={delay ? { animationDelay: `${delay}s` } : undefined}>
      {children}
    </div>
  );
}
