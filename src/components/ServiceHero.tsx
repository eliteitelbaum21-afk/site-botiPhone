import type { ReactNode } from "react";
import { ArrowLeft, Check, Phone } from "lucide-react";
import CtaButton from "./CtaButton";
import HeroEnter from "./HeroEnter";
import Reveal from "./Reveal";
import { site } from "@/lib/site";

interface ServiceHeroProps {
  /** short eyebrow, 2-3 words */
  badge: string;
  title: ReactNode;
  /** one line, up to ~18 words */
  description: string;
  /** up to 4 short check points under the CTA */
  points?: string[];
  visual?: ReactNode;
  /**
   * Render `visual` as is, without the 4:3 glass frame
   * (for scenes that bring their own SceneFrame). Default: framed.
   */
  bareVisual?: boolean;
  /** extra action next to the CTAs (e.g. "▶ תשמעו את הבוט") */
  extraAction?: ReactNode;
  source?: string;
  /** small breadcrumb trail above the eyebrow */
  breadcrumb?: ReactNode;
}

export default function ServiceHero({
  badge,
  title,
  description,
  points,
  visual,
  bareVisual = false,
  extraAction,
  source = "service-hero",
  breadcrumb,
}: ServiceHeroProps) {
  return (
    <section className="relative overflow-hidden pt-24 pb-14 lg:pt-36 lg:pb-24">
      <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(70%_60%_at_50%_30%,black,transparent)] pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] max-w-full h-[600px] bg-brand-secondary/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="container-site relative z-10">
        <div className={visual ? "grid lg:grid-cols-[1fr_1.1fr] gap-10 lg:gap-14 items-center" : "max-w-3xl mx-auto text-center"}>
          <div className="min-w-0">
            {breadcrumb}
            <HeroEnter>
              <p className="eyebrow mb-5">{badge}</p>
            </HeroEnter>
            <HeroEnter delay={0.05}>
              <h1 className="text-[2.25rem] leading-[1.08] sm:text-5xl lg:text-6xl font-black tracking-tight text-white mb-5">{title}</h1>
            </HeroEnter>
            <HeroEnter delay={0.1}>
              <p className={`text-base sm:text-lg text-white/70 leading-relaxed max-w-xl mb-8 ${visual ? "" : "mx-auto"}`}>{description}</p>
            </HeroEnter>
            <HeroEnter delay={0.15}>
              <div className={`flex flex-wrap gap-3 ${visual ? "" : "justify-center"}`}>
                <CtaButton variant="primary" intent="demo" source={source} className="w-full sm:w-auto">
                  קבעו הדגמה <ArrowLeft className="w-5 h-5" />
                </CtaButton>
                <a data-track="hero"
                  href={`tel:${site.phoneIntl}`} className="btn-ghost flex-1 sm:flex-none">
                  <Phone className="w-5 h-5 text-brand-accent" />
                  <span dir="ltr">{site.phone}</span>
                </a>
                {extraAction}
              </div>
            </HeroEnter>
            {points && points.length > 0 && (
              <HeroEnter delay={0.2}>
                <ul className={`mt-7 grid grid-cols-2 gap-x-4 gap-y-2.5 max-w-lg text-[13px] min-[380px]:text-sm sm:text-[15px] text-white/80 ${visual ? "" : "mx-auto text-right"}`}>
                  {points.map((p) => (
                    <li key={p} className="flex items-start gap-2 min-w-0 leading-snug">
                      <span className="w-5 h-5 mt-px rounded-full bg-brand-primary/20 flex items-center justify-center shrink-0">
                        <Check className="w-3.5 h-3.5 text-brand-accent" />
                      </span>
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </HeroEnter>
            )}
          </div>
          {visual && (
            <div className="w-full min-w-0">
              <Reveal y={24} delay={0.1}>
                {bareVisual ? (
                  visual
                ) : (
                  <div className="relative rounded-3xl overflow-hidden card-lux aspect-square md:aspect-[4/3] flex items-center justify-center p-6 sm:p-8">
                    <div className="absolute inset-0 bg-gradient-to-br from-brand-primary/10 to-brand-secondary/10" />
                    {visual}
                  </div>
                )}
              </Reveal>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
