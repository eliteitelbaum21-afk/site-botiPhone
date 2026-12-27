import Link from "next/link";
import { LogIn, Mail, MapPin, Phone } from "lucide-react";
import { site } from "@/lib/site";
import { industries, products } from "@/lib/products";

const serviceLinks = [
  ...products.map((p) => ({ href: p.href, label: p.label })),
  { href: "/examples", label: "דוגמאות לפי סוג עסק" },
];

const knowledgeLinks = [
  { href: "/blog", label: "כל המאמרים" },
  { href: "/blog/cloud-pbx-guide", label: "מה זה מרכזיה בענן" },
  { href: "/blog/phone-bot-for-business", label: "IVR או בוט קולי?" },
  { href: "/blog/how-to-choose-hebrew-voice-bot", label: "איך בוחרים בוט טלפוני" },
  { href: "/blog/ivr-business-guide", label: "נוסחים למענה קולי" },
  { href: "/blog/auto-dialer", label: "מה זה חייגן אוטומטי" },
];

export default function Footer() {
  return (
    <footer className="bg-brand-deep py-12 border-t border-white/5 text-[15px]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 mb-8">
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brand/botiphone-logo-white.svg" alt="botiPhone" width={183} height={32} className="h-8 w-auto" />
            </Link>
            <p className="text-white/70 max-w-sm leading-relaxed font-semibold">הטלפון, הלקוחות והבוט. מערכת אחת.</p>
            <Link href="/about" className="mt-4 inline-block text-brand-accent hover:text-white transition-colors font-medium">
              מי אנחנו: החזון שלנו ←
            </Link>
          </div>

          <nav aria-label="שירותים">
            <h2 className="text-white font-bold mb-4 text-base">המערכת</h2>
            <ul className="space-y-2 text-white/60">
              {serviceLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-brand-accent transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="פתרונות לפי ענף">
            <h2 className="text-white font-bold mb-4 text-base">פתרונות לפי ענף</h2>
            <ul className="space-y-2 text-white/60">
              {industries.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-brand-accent transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="מרכז ידע">
            <h2 className="text-white font-bold mb-4 text-base">מרכז ידע</h2>
            <ul className="space-y-2 text-white/60">
              {knowledgeLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-brand-accent transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-white font-bold mb-4 text-base">יצירת קשר</h2>
            <ul className="space-y-3 text-white/60">
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="flex items-center gap-2 hover:text-brand-accent transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  {site.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${site.phoneIntl}`}
                  className="flex items-center gap-2 hover:text-brand-accent transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  <span dir="ltr">{site.phone}</span>
                </a>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                {site.address}
              </li>
              <li>
                <a
                  href={site.appUrl}
                  className="flex items-center gap-2 hover:text-brand-accent transition-colors font-medium"
                >
                  <LogIn className="w-4 h-4" />
                  כניסה למערכת
                </a>
              </li>
              <li>
                <Link href="/contact" className="text-brand-accent hover:text-white transition-colors font-medium">
                  לעמוד צור קשר ←
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-white/50 gap-4">
          <p>
            © {new Date().getFullYear()} {site.legalName}. כל הזכויות שמורות.
          </p>
          <div className="flex items-center gap-4">
            <Link href="/privacy" className="hover:text-brand-accent transition-colors">מדיניות פרטיות</Link>
            <Link href="/data-deletion" className="hover:text-brand-accent transition-colors">מחיקת מידע</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
