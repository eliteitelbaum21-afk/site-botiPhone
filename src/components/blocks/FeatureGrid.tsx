import type { ReactNode } from "react";
import Reveal from "@/components/Reveal";

export interface GridItem {
  icon: ReactNode;
  title: string;
  description?: string;
}

/** lg column count that leaves no orphan row (mobile is always 2 columns). */
function lgCols(n: number): string {
  if (n % 3 === 0) return "lg:grid-cols-3";
  if (n % 4 === 0) return "lg:grid-cols-4";
  return "lg:grid-cols-2";
}

/**
 * Compact feature tiles. Mobile: 2 columns, icon + title only (the line stays in the DOM).
 * tone="ivory" renders white cards on the ivory section.
 */
export default function FeatureGrid({ items, tone = "dark" }: { items: GridItem[]; tone?: "dark" | "ivory" }) {
  const ivory = tone === "ivory";
  return (
    <div className={`grid grid-cols-2 gap-3 sm:gap-4 ${lgCols(items.length)}`}>
      {items.map((f, i) => (
        <Reveal key={f.title} delay={i * 0.04} className="h-full">
          <div
            className={`h-full p-4 sm:p-6 transition-colors ${
              ivory ? "card-ivory hover:border-[#a77b25]/40" : "card-lux hover:border-brand-primary/35"
            }`}
          >
            <div
              className={`flex h-10 w-10 items-center justify-center rounded-xl mb-3 sm:mb-4 [&_svg]:h-5 [&_svg]:w-5 [&_svg]:stroke-[1.75] ${
                ivory
                  ? "bg-brand-dark text-brand-accent"
                  : "bg-gradient-to-b from-brand-primary/25 to-brand-primary/5 ring-1 ring-inset ring-brand-primary/30 text-brand-accent"
              }`}
            >
              {f.icon}
            </div>
            <h3 className={`text-[15px] sm:text-lg font-bold leading-snug ${ivory ? "text-brand-dark" : "text-white"}`}>{f.title}</h3>
            {f.description && (
              <p className={`hidden sm:block mt-1.5 text-[15px] leading-relaxed ${ivory ? "text-brand-dark/65" : "text-white/60"}`}>
                {f.description}
              </p>
            )}
          </div>
        </Reveal>
      ))}
    </div>
  );
}
