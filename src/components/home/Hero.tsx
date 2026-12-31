import { ArrowLeft, Check } from "lucide-react";
import CtaButton from "@/components/CtaButton";
import HeroEnter from "@/components/HeroEnter";
import UnifiedSystemScene from "@/components/home/UnifiedSystemScene";
import { demosFor } from "@/lib/demos";
import { site } from "@/lib/site";

const promises = [
  "הבוט עונה גם כשכולם עסוקים, קובע תור ופותח ליד",
  "כל שיחה מוקלטת, מתומללת ומסוכמת בכרטיס הלקוח",
  "עוברים עם המספר הקיים, בלי חומרה ובלי טכנאי",
];

/**
 * Home hero. Desktop (RTL): text on the right, UnifiedSystemScene (all tools uniting around the AI core) on the left.
 * Mobile: the animation first, then eyebrow, H1, one line, two CTAs + phone line, promises.
 * The text column uses HeroEnter (CSS only, never transparent) so the H1 is the LCP without waiting for JS.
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
          <HeroEnter>
            <p className="eyebrow mb-4">מרכזייה לעסק · CRM · בוט טלפוני AI</p>
            <h1 className="text-[2.1rem] min-[400px]:text-[2.3rem] leading-[1.08] sm:text-5xl lg:text-[3.4rem] font-black tracking-tight">
              מרכזייה ו-CRM <br className="hidden sm:block" />
              <span className="text-gradient">עם AI שחי בפנים.</span>
            </h1>
          </HeroEnter>
          <HeroEnter delay={0.08}>
            <p className="mt-5 text-base sm:text-lg text-white/70 leading-relaxed max-w-lg">
              הוא חי בטלפונים, בלידים, בשיחות הנכנסות והיוצאות ובקמפיינים. בוט טלפוני AI שעונה, ממלא את כרטיס הלקוח, חוזר ללידים וקובע פגישות.
            </p>
          </HeroEnter>
          <HeroEnter delay={0.14}>
            <div className="mt-8 flex flex-wrap gap-3">
              <CtaButton variant="primary" intent="demo" source="hero" className="w-full sm:w-auto">
                קבעו הדגמה של 15 דקות <ArrowLeft className="w-5 h-5" />
              </CtaButton>
              {hasDemo && (
                <a href="#demo" className="btn-ghost w-full sm:w-auto">
                  ▶ הקשיבו לבוט בשיחה
                </a>
              )}
            </div>
            <p className="mt-4 text-[13px] sm:text-sm text-white/60">
              רוצים לשמוע? התקשרו ל-
              <a data-track="hero"
                  href={`tel:${site.phoneIntl}`} dir="ltr" className="font-semibold text-white/85 hover:text-brand-accent transition-colors">
                {site.demoPhone || site.phone}
              </a>{" "}
              ודברו עם הבוט
            </p>
          </HeroEnter>
          <HeroEnter delay={0.2}>
            <ul className="mt-6 space-y-2.5 text-[14px] sm:text-[15px] text-white/80">
              {promises.map((p) => (
                <li key={p} className="flex items-start gap-2 leading-snug">
                  <span className="w-5 h-5 mt-px rounded-full bg-brand-primary/20 flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5 text-brand-accent" />
                  </span>
                  {p}
                </li>
              ))}
            </ul>
          </HeroEnter>
        </div>

        <div className="min-w-0 order-first lg:order-none">
          <div className="relative mx-auto max-w-[290px] sm:max-w-[360px] lg:max-w-[440px]">
            <div className="absolute inset-10 bg-brand-primary/10 blur-3xl rounded-full pointer-events-none" />
            <UnifiedSystemScene />
          </div>
        </div>
      </div>
    </section>
  );
}
