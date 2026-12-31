import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  Bot,
  CalendarCheck,
  ClipboardList,
  Eye,
  Languages,
  Layers,
  LineChart,
  Megaphone,
  MessageCircle,
  Phone,
  PhoneCall,
  PhoneIncoming,
  PhoneOutgoing,
  StickyNote,
  Users,
  BellRing,
  Handshake,
} from "lucide-react";
import ServiceHero from "@/components/ServiceHero";
import SectionHead from "@/components/blocks/SectionHead";
import Reveal from "@/components/Reveal";
import JsonLd from "@/components/JsonLd";
import { absoluteUrl, site, withBrand } from "@/lib/site";

const TITLE = "מי אנחנו: החזון של בוטיפון";
const DESCRIPTION =
  "בוטיפון היא חברה ישראלית שבונה מערכת אחת לעסק: מרכזייה בענן, CRM ולידים, קמפיינים ו-AI שחי בתוך כל שיחה. כך עסק קטן מקבל כלים של חברה גדולה.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/about" },
  openGraph: { title: withBrand(TITLE), description: DESCRIPTION, url: absoluteUrl("/about") },
};

const aboutJsonLd = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  name: withBrand(TITLE),
  description: DESCRIPTION,
  url: absoluteUrl("/about"),
  inLanguage: "he-IL",
  mainEntity: {
    "@type": "Organization",
    name: site.name,
    alternateName: site.nameLatin,
    url: site.url,
    description: site.description,
    telephone: site.phoneIntl,
    areaServed: "IL",
  },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "דף הבית", item: site.url },
    { "@type": "ListItem", position: 2, name: "מי אנחנו", item: absoluteUrl("/about") },
  ],
};

const scattered = [
  { icon: <Phone />, label: "מרכזייה", note: "במקום אחד" },
  { icon: <Users />, label: "CRM נפרד", note: "במקום אחר" },
  { icon: <MessageCircle />, label: "וואטסאפ", note: "בטלפון של העובדים" },
  { icon: <StickyNote />, label: "פתקים", note: "על השולחן" },
];

const aiJobs = [
  { icon: <PhoneIncoming />, text: "עונה לשיחות נכנסות" },
  { icon: <PhoneOutgoing />, text: "מתקשר ללידים ומריץ קמפיינים" },
  { icon: <ClipboardList />, text: "ממלא את כרטיס הלקוח מתוך השיחה" },
  { icon: <CalendarCheck />, text: "עוקב אחרי לידים וקובע פגישות" },
  { icon: <BellRing />, text: "מזכיר לעובדים מה צריך לעשות" },
  { icon: <LineChart />, text: "מנתח שיחות ומדרג נציגים" },
];

const principles = [
  {
    icon: <Layers />,
    title: "מערכת אחת",
    text: "מרכזייה, CRM, AI וקמפיינים באותו מקום. מידע שנכנס פעם אחת זמין לכל הצוות, ואין מה לסנכרן.",
  },
  {
    icon: <Languages />,
    title: "עברית קודם",
    text: "חברה ישראלית שבונה לעסקים ישראליים. הממשק, הבוט והשיחות נבנים קודם כל בעברית.",
  },
  {
    icon: <Handshake />,
    title: "AI שעובד בשביל העסק, לא במקומו",
    text: "ה-AI לוקח את מה שנופל בין הכיסאות: מענה, תיעוד, מעקב ותזכורות. האנשים שלכם נשארים לשיחות שצריכות בן אדם.",
  },
  {
    icon: <Eye />,
    title: "שקיפות ושליטה",
    text: "כל שיחה מוקלטת ומתועדת בכרטיס הלקוח. אתם קובעים מה הבוט אומר, מתי הוא עונה ומתי הוא מעביר לנציג.",
  },
];

const modules = [
  {
    href: "/cloud-pbx",
    icon: <PhoneCall />,
    title: "מרכזייה בענן",
    text: "שלוחות, IVR, הקלטות וכלי מוקד. עובדת עם המספר הקיים של העסק, בלי חומרה.",
    cta: "למרכזייה בענן",
  },
  {
    href: "/crm",
    icon: <Users />,
    title: "CRM ולידים",
    text: "כרטיס לקוח שמתמלא מתוך השיחות, ומעקב מסודר אחרי כל ליד.",
    cta: "ל-CRM ולידים",
  },
  {
    href: "/voice-bot",
    icon: <Bot />,
    title: "בוט טלפוני AI",
    text: "עונה לשיחות בעברית, קובע פגישות ומעביר לנציג כשצריך בן אדם.",
    cta: "לבוט הטלפוני",
  },
  {
    href: "/campaigns",
    icon: <Megaphone />,
    title: "קמפיינים",
    text: "שיחות יוצאות וקמפיינים שהבוט מריץ, כשכל תוצאה נרשמת אצל הלקוח.",
    cta: "לקמפיינים",
  },
];

const iconBox =
  "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl [&_svg]:h-5 [&_svg]:w-5 [&_svg]:stroke-[1.75]";

export default function AboutPage() {
  return (
    <>
      <JsonLd data={aboutJsonLd} />
      <JsonLd data={breadcrumbJsonLd} />

      <ServiceHero
        badge="מי אנחנו · החזון שלנו"
        title={
          <>
            לכל עסק, הכלים <br className="hidden sm:block" />
            <span className="text-gradient">של חברה גדולה</span>
          </>
        }
        description="בוטיפון היא חברה ישראלית שבונה מערכת אחת לעסק: מרכזייה בענן, CRM ולידים, קמפיינים ו-AI שחי בתוך כל שיחה."
        points={["מערכת אחת לכל העסק", "עברית קודם", "עם המספר הקיים", "בלי חומרה"]}
        source="hero/about"
      />

      {/* why */}
      <section className="section-pad bg-brand-ivory text-brand-dark">
        <div className="container-site grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-16 items-center">
          <div className="min-w-0">
            <SectionHead
              eyebrow="הבעיה"
              title="למה הקמנו את בוטיפון"
              tone="ivory"
              lead="כי ראינו עסקים טובים מאבדים לקוחות, לא בגלל האנשים אלא בגלל הכלים."
            />
            <Reveal>
              <div className="-mt-4 sm:-mt-6 space-y-4 text-base sm:text-lg text-brand-dark/75 leading-relaxed max-w-xl">
                <p>
                  ברוב העסקים הקטנים והבינוניים העבודה מפוזרת: מרכזייה במקום אחד, CRM נפרד במקום אחר, וואטסאפ בטלפון של
                  העובדים ופתקים על השולחן. כל כלי עושה את שלו, אבל הם לא מדברים זה עם זה.
                </p>
                <p>
                  התוצאה מוכרת לכל בעל עסק. לקוח התקשר ואף אחד לא רשם. ליד השאיר פרטים ולא חזרו אליו. שיחה חשובה נשארה
                  בזיכרון של עובד אחד.
                </p>
                <p className="font-bold text-brand-dark">
                  הלידים הולכים לאיבוד ברווחים שבין המערכות. הקמנו את בוטיפון כדי לסגור את הרווחים האלה.
                </p>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.08} className="min-w-0">
            <div className="card-ivory p-5 sm:p-7">
              <p className="text-sm font-bold text-brand-dark/55 mb-4">ככה זה נראה בלי מערכת אחת</p>
              <ul className="grid grid-cols-2 gap-3">
                {scattered.map((s) => (
                  <li key={s.label} className="rounded-xl border border-dashed border-brand-dark/20 bg-white/60 p-4">
                    <span className={`${iconBox} bg-brand-dark/[0.06] text-brand-dark/70 mb-3`}>{s.icon}</span>
                    <div className="font-extrabold">{s.label}</div>
                    <div className="text-sm text-brand-dark/60">{s.note}</div>
                  </li>
                ))}
              </ul>
              <div className="mt-4 rounded-xl bg-brand-dark text-white px-4 py-3.5 flex items-center gap-3">
                <span className="h-2.5 w-2.5 rounded-full bg-brand-accent shrink-0" />
                <span className="font-bold leading-snug">ובאמצע, בין כולם: הליד שלא חזרו אליו.</span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* vision */}
      <section className="section-pad bg-brand-dark bg-[radial-gradient(60%_50%_at_50%_0%,rgba(59,99,167,0.22),transparent_70%)]">
        <div className="container-site">
          <SectionHead
            eyebrow="החזון"
            title={
              <>
                מערכת אינטליגנטית, <span className="text-gradient">שה-AI חי בתוכה</span>
              </>
            }
            lead="לא AI שמודבק מבחוץ על מערכת ישנה. מערכת אחת, שבה ה-AI נמצא בתוך כל שיחה, כל ליד וכל קמפיין."
          />
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {aiJobs.map((j, i) => (
              <Reveal key={j.text} delay={i * 0.04}>
                <li className="card-lux !rounded-xl h-full px-4 py-4 flex items-center gap-3 list-none">
                  <span className={`${iconBox} bg-brand-primary/15 text-brand-accent`}>{j.icon}</span>
                  <span className="font-bold text-white leading-snug">{j.text}</span>
                </li>
              </Reveal>
            ))}
          </ul>
          <Reveal>
            <p className="mt-8 text-base sm:text-lg text-white/70 leading-relaxed max-w-3xl">
              ה-AI אצלנו הוא לא עוד כלי שצריך לזכור להפעיל. הוא חלק מהעבודה השוטפת: בזמן שהצוות מטפל בלקוחות, הוא דואג
              שכל שיחה תתועד ושלידים לא יישארו בלי מעקב.
            </p>
            <p className="mt-4 text-lg sm:text-xl text-white/85 leading-relaxed max-w-3xl">
              כך עסק קטן מקבל את הכלים של חברה גדולה: מוקד, מעקב מכירות וניתוח שיחות.{" "}
              <strong className="text-white">בלי חומרה, ובלי לחבר כמה מערכות זו לזו.</strong>
            </p>
          </Reveal>
        </div>
      </section>

      {/* principles */}
      <section className="section-pad bg-brand-deep">
        <div className="container-site">
          <SectionHead eyebrow="העקרונות שלנו" title="ארבעה דברים שלא מתפשרים עליהם" />
          <div className="grid gap-4 sm:grid-cols-2">
            {principles.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.05} className="h-full">
                <div className="card-lux h-full p-6 sm:p-8">
                  <div className="flex items-center gap-3 mb-4">
                    <span className={`${iconBox} bg-brand-primary/15 text-brand-accent`}>{p.icon}</span>
                    <span className="text-sm font-black text-white/35" dir="ltr">
                      0{i + 1}
                    </span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight text-white mb-2">{p.title}</h3>
                  <p className="text-white/70 leading-relaxed">{p.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* modules */}
      <section className="section-pad bg-brand-ivory text-brand-dark">
        <div className="container-site">
          <SectionHead
            eyebrow="המערכת"
            title="מה יש במערכת"
            tone="ivory"
            lead="ארבעה חלקים שעובדים כמערכת אחת, עם אותם לקוחות ואותן שיחות."
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {modules.map((m, i) => (
              <Reveal key={m.href} delay={i * 0.05} className="h-full">
                <Link href={m.href} className="group card-ivory h-full p-6 flex flex-col hover:-translate-y-0.5 transition-transform">
                  <span className={`${iconBox} !h-12 !w-12 bg-brand-primary/15 text-[#a77b25] mb-4`}>{m.icon}</span>
                  <h3 className="text-xl font-extrabold mb-2">{m.title}</h3>
                  <p className="text-brand-dark/70 leading-relaxed flex-1">{m.text}</p>
                  <span className="mt-4 inline-flex items-center gap-2 font-bold text-[#a77b25]">
                    {m.cta} <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-brand-deep section-pad">
        <div className="absolute inset-x-0 top-0 hairline-gold" />
        <div className="absolute inset-0 bg-[radial-gradient(50%_80%_at_50%_100%,rgba(201,154,62,0.28),transparent_70%)] pointer-events-none" />
        <div className="container-site relative text-center">
          <Reveal>
            <h2 className="text-[1.75rem] leading-[1.15] sm:text-4xl lg:text-5xl font-extrabold tracking-tight max-w-3xl mx-auto">
              הדרך הכי טובה להכיר אותנו: לשמוע את המערכת עובדת
            </h2>
            <p className="mt-4 text-base sm:text-lg text-white/70 leading-relaxed max-w-xl mx-auto">
              קבעו הדגמה קצרה, או פשוט התקשרו. הבוט שלנו עונה לטלפון.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/contact" className="btn-gold">
                דברו איתנו <ArrowLeft className="w-5 h-5" />
              </Link>
              <a data-track="cta"
                  href={`tel:${site.phoneIntl}`} className="btn-ghost">
                <Phone className="w-5 h-5 text-brand-accent" />
                <span>
                  התקשרו ודברו עם הבוט: <span dir="ltr">{site.phone}</span>
                </span>
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
