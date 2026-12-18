import type { Metadata } from "next";
import RingAllScene from "@/components/scenes/RingAllScene";
import Link from "next/link";
import { ArrowLeft, Bot, ContactRound, Database, Headphones, ListTree, Mic, Network, PhoneCall, Plug, Smartphone } from "lucide-react";
import ProductPage from "@/components/ProductPage";
import Reveal from "@/components/Reveal";
import { absoluteUrl, withBrand } from "@/lib/site";

const TITLE = "מרכזייה וירטואלית לעסק: מרכזיה בענן עם המספר הקיים";
const DESCRIPTION =
  "מרכזייה וירטואלית (מרכזיה בענן) לעסק: שלוחות, מענה קולי, נציגים והקלטות. עונים מהמשרד, מהמחשב או מהנייד. בלי חומרה, עם ניוד המספר הקיים.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/cloud-pbx" },
  openGraph: { title: withBrand(TITLE), description: DESCRIPTION, url: absoluteUrl("/cloud-pbx") },
};

const features = [
  { icon: <Network />, title: "שלוחות וניתוב", description: "שלוחות אישיות, קבוצות וניתוב לפי שעות." },
  { icon: <ListTree />, title: "IVR ותפריט קולי", description: "\"לשירות הקש 1\", פתיחים מטקסט." },
  { icon: <Headphones />, title: "נציגים ותור", description: "חיוג לצוות, תור המתנה וסטטוס חי." },
  { icon: <Mic />, title: "הקלטה ותמלול", description: "כל שיחה מוקלטת, מתומללת ומסוכמת." },
  { icon: <Smartphone />, title: "עונים מכל מקום", description: "שולחני, דפדפן או נייד. אותו מספר." },
  { icon: <PhoneCall />, title: "ניוד מספר", description: "שומרים על המספר הקיים של העסק." },
];

const faq = [
  {
    question: "מה זה מרכזיה בענן?",
    answer:
      "מרכזיה בענן (מרכזייה וירטואלית) עושה את כל מה שמרכזייה רגילה עושה: שלוחות, תפריט קולי, נציגים, תורים והקלטות. ההבדל הוא שהיא רצה בשרתים מאובטחים ולא בארון במשרד, ומנהלים אותה מהדפדפן.",
  },
  {
    question: "אפשר לשמור על המספרים הקיימים של העסק?",
    answer:
      "כן. מניידים את המספרים הקיימים, גם מבזק, אל המרכזייה בענן. הלקוחות ממשיכים להתקשר לאותו מספר, והמרכזייה הישנה עובדת עד שהניוד מסתיים.",
  },
  {
    question: "מה צריך כדי להתחיל?",
    answer:
      "חיבור אינטרנט. עונים מאפליקציה בנייד, מהדפדפן או מטלפון IP שולחני. בלי ארון תקשורת ובלי טכנאי.",
  },
  {
    question: "אפשר לחבר את המרכזייה למערכת שלנו?",
    answer:
      "כן. באמצע שיחה המרכזייה יכולה לבדוק נתון בשרת שלכם, כמו סטטוס הזמנה, ולהשמיע תשובה או לנתב לפיו. יש גם API ל-CRM. את החיבור בונים יחד בהקמה.",
  },
];

export default function CloudPbxPage() {
  return (
    <ProductPage
      href="/cloud-pbx"
      name="מרכזיה בענן לעסק"
      serviceType="Cloud PBX / מרכזייה וירטואלית"
      badge="מרכזיה בענן"
      title={
        <>
          מרכזיה בענן לעסק. <span className="text-gradient">עם המספר שלכם.</span>
        </>
      }
      description="שלוחות, תפריט קולי, נציגים והקלטות. עונים מהשולחן, מהדפדפן או מהנייד."
      seoDescription={DESCRIPTION}
      points={["שומרים על המספר", "בלי חומרה ובלי טכנאי", "עונים מכל מקום", "כרטיס לקוח קופץ בשיחה"]}
      visual={<RingAllScene />}
      bareVisual
      featuresTitle="כל מה שמרכזייה לעסק צריכה"
      features={features}
      faqTitle="שאלות נפוצות על מרכזיה בענן"
      faq={faq}
      ctaTitle="רוצים מרכזייה שעובדת מכל מקום?"
      ctaSubtitle="מקימים איתכם, בודקים, ומניידים את המספר כשהכול מוכן."
    >
      {/* API (merged from the old /api-integrations page) */}
      <section id="api" className="section-pad bg-brand-dark scroll-mt-24">
        <div className="container-site grid lg:grid-cols-2 gap-10 items-center">
          <Reveal>
            <div>
              <p className="eyebrow mb-4">API וחיבורים</p>
              <h2 className="text-[1.75rem] leading-[1.15] sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
                מתחבר <span className="text-gradient">למערכות שלכם</span>
              </h2>
              <p className="mt-4 text-base sm:text-lg text-white/70 leading-relaxed max-w-xl">
                בודקים במערכת שלכם באמצע שיחה: הזמנה, יתרה, תור.
              </p>
            </div>
          </Reveal>
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            {[
              { icon: Database, title: "בדיקה באמצע שיחה", text: "המתקשר מקיש מספר, המערכת בודקת ועונה." },
              { icon: Plug, title: "API ציבורי ל-CRM", text: "לקוחות, לידים ושיחות, מכל מערכת." },
            ].map((c, i) => (
              <Reveal key={c.title} delay={i * 0.05} className="h-full">
                <div className="card-lux h-full p-4 sm:p-6">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-b from-brand-primary/25 to-brand-primary/5 ring-1 ring-inset ring-brand-primary/30 text-brand-accent mb-3">
                    <c.icon className="h-5 w-5" strokeWidth={1.75} />
                  </div>
                  <h3 className="text-[15px] sm:text-lg font-bold text-white leading-snug">{c.title}</h3>
                  <p className="mt-1.5 text-[13px] sm:text-[15px] text-white/60 leading-relaxed">{c.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* More in the same system */}
      <section className="py-14 sm:py-20 bg-brand-deep">
        <div className="container-site">
          <Reveal>
            <h2 className="text-[1.5rem] sm:text-3xl font-extrabold tracking-tight mb-6">
              ורוצים יותר? <span className="text-gradient">CRM ובוט באותה מערכת</span>
            </h2>
          </Reveal>
          <div className="grid grid-cols-2 gap-3 sm:gap-4 max-w-3xl">
            {[
              { href: "/crm", icon: ContactRound, label: "CRM שממלא את עצמו" },
              { href: "/voice-bot", icon: Bot, label: "סוכן AI שעונה בעברית" },
            ].map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="card-lux !rounded-xl p-4 flex items-center gap-3 hover:border-brand-primary/35 transition-colors"
              >
                <l.icon className="h-5 w-5 text-brand-accent shrink-0" />
                <span className="font-bold text-white text-[15px] leading-snug flex-1 min-w-0">{l.label}</span>
                <ArrowLeft className="h-4 w-4 text-brand-accent shrink-0 hidden sm:block" />
              </Link>
            ))}
          </div>
          <Link href="/blog/cloud-pbx-guide" className="mt-6 inline-flex items-center gap-2 text-brand-accent hover:text-white transition-colors font-medium">
            למדריך המלא: מרכזיה בענן לעסק <ArrowLeft className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </ProductPage>
  );
}
