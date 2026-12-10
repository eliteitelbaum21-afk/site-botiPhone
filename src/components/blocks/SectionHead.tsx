import type { ReactNode } from "react";
import Reveal from "@/components/Reveal";

/** Eyebrow + H2 (+ one lead line). Start-aligned by default, centred for chapter openers. */
export default function SectionHead({
  eyebrow,
  title,
  lead,
  center = false,
  tone = "dark",
  id,
}: {
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  center?: boolean;
  tone?: "dark" | "ivory";
  id?: string;
}) {
  const ivory = tone === "ivory";
  return (
    <Reveal>
      <div className={`mb-10 sm:mb-14 ${center ? "text-center mx-auto" : ""} max-w-3xl`}>
        {eyebrow && <p className={`eyebrow mb-4 ${ivory ? "!text-[#a77b25]" : ""}`}>{eyebrow}</p>}
        <h2
          id={id}
          className={`text-[1.75rem] leading-[1.15] sm:text-4xl lg:text-5xl font-extrabold tracking-tight ${ivory ? "text-brand-dark" : "text-white"}`}
        >
          {title}
        </h2>
        {lead && (
          <p className={`mt-4 text-base sm:text-lg leading-relaxed max-w-xl ${center ? "mx-auto" : ""} ${ivory ? "text-brand-dark/65" : "text-white/70"}`}>
            {lead}
          </p>
        )}
      </div>
    </Reveal>
  );
}
