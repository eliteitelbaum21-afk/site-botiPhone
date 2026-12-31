import { ArrowLeft, Phone } from "lucide-react";
import CtaButton from "./CtaButton";
import Reveal from "./Reveal";
import { site } from "@/lib/site";

interface CtaSectionProps {
  title?: string;
  subtitle?: string;
}

/** Closing band: deep navy with a gold spotlight, gold primary + phone. */
export default function CtaSection({
  title = "הטלפון, הלקוחות והבוט. מערכת אחת.",
  subtitle = "15 דקות של הדגמה, ותראו איך זה עובד אצלכם.",
}: CtaSectionProps) {
  return (
    <section className="relative overflow-hidden bg-brand-deep section-pad">
      <div className="absolute inset-x-0 top-0 hairline-gold" />
      <div className="absolute inset-0 bg-[radial-gradient(50%_80%_at_50%_100%,rgba(201,154,62,0.28),transparent_70%)] pointer-events-none" />
      <div className="container-site relative text-center">
        <Reveal>
          <h2 className="text-[1.75rem] leading-[1.15] sm:text-4xl lg:text-5xl font-extrabold tracking-tight max-w-3xl mx-auto">
            {title}
          </h2>
          <p className="mt-4 text-base sm:text-lg text-white/70 leading-relaxed max-w-xl mx-auto">{subtitle}</p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
            <CtaButton variant="primary" intent="demo" source="cta-section">
              קבעו הדגמה <ArrowLeft className="w-5 h-5" />
            </CtaButton>
            <a data-track="cta"
                  href={`tel:${site.phoneIntl}`} className="btn-ghost">
              <Phone className="w-5 h-5 text-brand-accent" />
              <span dir="ltr">{site.phone}</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
