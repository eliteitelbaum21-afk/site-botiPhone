import Reveal from "@/components/Reveal";

export interface RailStep {
  title: string;
  description?: string;
}

/** Numbered steps: a vertical rail on mobile, columns with a gold hairline on lg. */
export default function StepsRail({ steps, tone = "dark" }: { steps: RailStep[]; tone?: "dark" | "ivory" }) {
  const ivory = tone === "ivory";
  const cols = steps.length === 4 ? "lg:grid-cols-4" : steps.length === 5 ? "lg:grid-cols-5" : "lg:grid-cols-3";
  return (
    <ol className={`relative grid gap-0 lg:gap-8 ${cols}`}>
      <div className="hidden lg:block absolute top-[1.125rem] inset-x-[8%] hairline-gold" aria-hidden />
      {steps.map((s, i) => (
        <Reveal key={s.title} delay={i * 0.05}>
          <li className={`relative grid grid-cols-[2.25rem_1fr] gap-x-3 lg:block lg:pb-0 lg:text-center ${i < steps.length - 1 ? "pb-6" : ""}`}>
            {i < steps.length - 1 && (
              <span className={`lg:hidden absolute start-[1.1rem] top-9 bottom-0 w-px ${ivory ? "bg-[#a77b25]/30" : "bg-brand-primary/25"}`} aria-hidden />
            )}
            <span className="relative z-10 flex h-9 w-9 items-center justify-center rounded-full bg-brand-primary text-brand-navy font-black lg:mx-auto lg:mb-4">
              {i + 1}
            </span>
            <div className="min-w-0 pt-1 lg:pt-0">
              <h3 className={`text-base sm:text-lg font-bold leading-snug ${ivory ? "text-brand-dark" : "text-white"}`}>{s.title}</h3>
              {s.description && (
                <p className={`mt-1 text-sm sm:text-[15px] leading-relaxed ${ivory ? "text-brand-dark/65" : "text-white/60"}`}>{s.description}</p>
              )}
            </div>
          </li>
        </Reveal>
      ))}
    </ol>
  );
}
