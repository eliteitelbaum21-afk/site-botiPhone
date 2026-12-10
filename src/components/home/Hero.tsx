import { ArrowLeft, Check, Phone } from "lucide-react";
import CtaButton from "@/components/CtaButton";
import Reveal from "@/components/Reveal";
import CallScene from "@/components/crm/CallScene";
import { demosFor } from "@/lib/demos";
import { site } from "@/lib/site";

const promises = ["שומרים על המספר הקיים", "בלי חומרה ובלי טכנאי"];

/**
 * Home hero. Desktop (RTL): text on the right, CallScene on the left.
 * Mobile: H1, one line, CTA + phone, promises, then CallScene full width.
 * (The default CallScene size is used: in `compact` the card's next-step row is clipped.)
 */
export default function Hero() {
  const hasDemo = demosFor("/").length > 0;
  return (
    <section className="relative overflow-hidden bg-brand-deep pt-24 pb-14 lg:pt-32 lg:pb-24">
      <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(70%_60%_at_50%_30%,black,transparent)] pointer-events-none" />
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] max-w-[200%] h-[700px] bg-brand-secondary/25 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 -left-40 w-[520px] h-[520px] bg-brand-primary/10 rounded-full blur-[130px] pointer-events-none" />

      <div className="container-site relative z-10 grid lg:grid-cols-[1fr_1.15fr] gap-10 lg:gap-14 items-center">
        <div className="min-w-0">
          <Reveal>
            <h1 className="text-[2.35rem] min-[400px]:text-[2.5rem] leading-[1.05] sm:text-6xl lg:text-[4.25rem] font-black tracking-tight">
              מרכזייה לעסק, CRM ועובד AI. <br />
              <span className="text-gradient whitespace-nowrap">מערכת אחת.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="mt-5 text-base sm:text-lg text-white/70 leading-relaxed max-w-md">
              עם עובד AI בתוכה שעונה לטלפון, מתעד כל שיחה ומחזיר לקוחות.
            </p>
          </Reveal>
          <Reveal delay={0.14}>
            <div className="mt-8 flex flex-wrap gap-3">
              <CtaButton variant="primary" intent="demo" source="hero" className="w-full sm:w-auto">
                קבעו הדגמה <ArrowLeft className="w-5 h-5" />
              </CtaButton>
              <a href={`tel:${site.phoneIntl}`} className="btn-ghost flex-1 sm:flex-none">
                <Phone className="w-5 h-5 text-brand-accent" />
                <span dir="ltr">{site.phone}</span>
              </a>
              {hasDemo && (
                <a href="#demo" className="btn-ghost flex-1 sm:flex-none">
                  ▶ תשמעו את הבוט
                </a>
              )}
            </div>
          </Reveal>
          <Reveal delay={0.2}>
            <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-[14px] sm:text-[15px] text-white/80">
              {promises.map((p) => (
                <li key={p} className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-brand-primary/20 flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5 text-brand-accent" />
                  </span>
                  {p}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={0.1} y={24} className="min-w-0">
          <div className="relative">
            <div className="absolute -inset-y-10 inset-x-0 bg-brand-primary/10 blur-3xl rounded-full pointer-events-none" />
            <CallScene />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
