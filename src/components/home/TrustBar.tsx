import { MessageCircle, Phone, ShieldCheck } from "lucide-react";
import { site } from "@/lib/site";

const chip = "inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 h-9 text-[13px] sm:text-sm text-white/80";
const iconClass = "w-4 h-4 text-brand-accent shrink-0";

export default function TrustBar() {
  return (
    <section className="bg-brand-deep py-6 sm:py-8" aria-label="פרטי התקשרות ותמיכה">
      <div className="container-site">
        <div className="hairline-gold mb-6 sm:mb-8" />
        <ul className="flex flex-wrap justify-center gap-2 sm:gap-3">
          <li>
            <a data-track="trust_bar"
                  href={`tel:${site.phoneIntl}`} className={`${chip} hover:text-white transition-colors`}>
              <Phone className={iconClass} />
              <span dir="ltr" className="font-semibold">{site.phone}</span>
            </a>
          </li>
          <li>
            <a data-track="trust_bar"
                  href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer" className={`${chip} hover:text-white transition-colors`}>
              <MessageCircle className={iconClass} />
              וואטסאפ
            </a>
          </li>
          <li className={chip}>
            <ShieldCheck className={iconClass} />
            חברה ישראלית, תמיכה בעברית
          </li>
        </ul>
      </div>
    </section>
  );
}
