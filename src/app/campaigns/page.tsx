import type { Metadata } from "next";
import DialerScene from "@/components/scenes/DialerScene";
import Link from "next/link";
import { ArrowLeft, Filter, ListChecks, MessageSquareText, PhoneOutgoing, Users } from "lucide-react";
import ServiceHero from "@/components/ServiceHero";
import DemoSection from "@/components/DemoSection";
import FaqSection from "@/components/FaqSection";
import SeoGuide from "@/components/SeoGuide";
import type { ContentBlock } from "@/lib/blog";
import VideoSection from "@/components/VideoSection";
import CtaSection from "@/components/CtaSection";
import ReadMoreRow from "@/components/ReadMoreRow";
import { productArticles } from "@/lib/products";
import Reveal from "@/components/Reveal";
import JsonLd from "@/components/JsonLd";
import SectionHead from "@/components/blocks/SectionHead";
import StepsRail from "@/components/blocks/StepsRail";
import { CampaignTypes, LiveBoardMini } from "@/components/campaigns/CampaignMinis";
import { demosFor } from "@/lib/demos";
import { absoluteUrl, site, withBrand } from "@/lib/site";

const TITLE = "חייגן אוטומטי לעסק: מערכת חיוג אוטומטי עם בוט AI שמנהל שיחה";
const DESCRIPTION =
  "חייגן אוטומטי ומערכת חיוג אוטומטי לעסק: הודעות קוליות מוקלטות או אישיות, חייגן רציף לנציגים, וקמפיין שיחות עם בוט AI שמסנן, קובע פגישות ומעביר לנציג. כל תשובה חוזרת ל-CRM.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/campaigns" },
  openGraph: { title: withBrand(TITLE), description: DESCRIPTION, url: absoluteUrl("/campaigns") },
};

const howSteps = [
  { title: "בוחרים קהל מה‑CRM" },
  { title: "בוחרים סוג ותסריט" },
  { title: "התשובות חוזרות לכרטיסים" },
];

const uses = ["לידים חדשים", "לידים ישנים", "תזכורות לתורים", "אישורי הגעה", "סקרים", "עדכונים לקהילה"];

const faq = [
  {
    question: "מה ההבדל בין חייגן אוטומטי לקמפיין עם בוט?",
    answer:
      "חייגן משמיע הודעה. בקמפיין עם בוט, הבוט גם מקשיב, מבין את התשובה ומחליט מה הלאה: מעביר לנציג, קובע פגישה או מסמן \"חזור אליי\".",
  },
  {
    question: "מה זה חייגן אוטומטי?",
    answer:
      "חייגן אוטומטי הוא מערכת שמתקשרת בשביל העסק לרשימת אנשים, משמיעה הודעה או מעבירה לנציג כשמישהו עונה. אצל בוטיפון הוא יכול גם להפעיל בוט AI שמנהל את השיחה בעצמו.",
  },
  {
    question: "מה זה חייגן רציף?",
    answer:
      "חייגן רציף מחייג לרשימה בשביל הנציגים, ומעביר לנציג רק שיחות שנענו, יחד עם כרטיס הלקוח. כך הנציג מדבר יותר ומחכה פחות.",
  },
  {
    question: "לכמה אנשים אפשר להתקשר בקמפיין?",
    answer:
      "המערכת מתקשרת להרבה אנשים במקביל, מעשרות ועד אלפים, לפי גודל הרשימה וההגדרות של הקמפיין.",
  },
  {
    question: "רואים את התוצאות בזמן אמת?",
    answer:
      "כן. לוח חי מראה כמה ענו, כמה מעוניינים וכמה ביקשו לחזור, וכל תשובה נשמרת בכרטיס עם הקלטה ותמלול.",
  },
  {
    question: "אפשר שכל אחד ישמע את השם שלו?",
    answer:
      "כן. בהודעה אישית המערכת מקריאה לכל נמען את השם והפרטים שלו מתוך הרשימה או מה-CRM, למשל מועד התור.",
  },
  {
    question: "מה קורה כשמישהו מתעניין?",
    answer:
      "השיחה עוברת לנציג פנוי עם מה שהבוט כבר בירר, או שנקבעת פגישה ביומן. בכל מקרה התשובה נשמרת בכרטיס, ונפתחת משימת \"צעד הבא\".",
  },
  {
    question: "מותר לשלוח הודעות קוליות?",
    answer:
      "הודעת פרסומת בחייגן אוטומטי מחייבת בדרך כלל הסכמה מראש לפי חוק התקשורת. תזכורות ועדכונים ללקוחות קיימים הם מקרה אחר. כדאי לבדוק עם יועץ משפטי. המידע כללי ואינו ייעוץ משפטי.",
  },
];

const guide: ContentBlock[] = [
  { type: "h3", text: "מה חייגן אוטומטי עושה" },
  {
    type: "p",
    text: "חייגן אוטומטי הוא מערכת שמתקשרת בשביל העסק לרשימה של אנשים, בלי שמישהו יחייג ידנית מספר אחרי מספר. אצל בוטיפון יש כמה סוגי חיוג, וכל אחד מתאים למטרה אחרת:",
  },
  {
    type: "ul",
    items: [
      "**הודעה קולית מוקלטת.** כולם שומעים אותה הודעה: עדכון, הזמנה לאירוע, הודעה לקהילה.",
      "**הודעה אישית.** המערכת מקריאה לכל נמען את השם והפרטים שלו, למשל \"שלום דוד, מזכירים לך שהתור שלך מחר בעשר\".",
      "**חייגן רציף לנציגים.** המערכת מחייגת, ורק כשמישהו עונה השיחה עוברת לנציג, יחד עם כרטיס הלקוח. הנציג לא מבזבז זמן על צלצולים ומשיבונים.",
      "**קמפיין עם בוט AI.** הבוט מתקשר, מנהל שיחה אמיתית, שואל, מבין את התשובה ומחליט מה הלאה: מעביר לנציג, קובע פגישה או מסמן \"לא מעוניין\".",
    ],
  },
  { type: "h3", text: "מערכת חיוג אוטומטי עם AI" },
  {
    type: "p",
    text: "חייגן רגיל משמיע הודעה ומקווה שמישהו יקיש 1. כשה-AI מנהל את השיחה, כל שיחה הופכת לתוצאה: הבוט מבין גם תשובות חופשיות כמו \"תתקשרו אליי בשבוע הבא\" או \"זה לא רלוונטי לי כרגע\", ושומר אותן בכרטיס. מי שמעוניין מקבל שיחה מנציג או פגישה ביומן מיד, ומי שביקש לחזור מקבל תזכורת בזמן.",
  },
  { type: "h3", text: "כל תשובה חוזרת ל-CRM" },
  {
    type: "p",
    text: "הקהל לקמפיין נבחר מתוך [ה-CRM](/crm): לידים חדשים, לידים ישנים, לקוחות עם תור מחר או כל סינון אחר. בזמן הקמפיין רואים בלוח חי כמה ענו, כמה מעוניינים וכמה ביקשו לחזור. בסוף, כל תשובה, הקלטה ותמלול נשמרים בכרטיס של כל אחד, עם משימת \"צעד הבא\".",
  },
  { type: "h3", text: "למה עסקים משתמשים בחייגן אוטומטי" },
  {
    type: "ul",
    items: [
      "**לידים ישנים.** רשימה של מאות אנשים שהשאירו פרטים ואף אחד לא חזר אליהם. הבוט מתקשר לכולם ומחזיר את מי שעדיין מעוניין. ראו גם [ניהול לידים](/leads).",
      "**תזכורות ואישורי הגעה.** שיחה אישית לפני כל תור, עם אפשרות לאשר, לבטל או להזיז. ראו גם [זימון תורים](/appointments).",
      "**סקרים ומשובים.** כמה שאלות קצרות אחרי שירות, והתשובות נאספות לבד.",
      "**עדכונים לקהילה ולמוסדות.** הודעה קולית לכל החברים, ההורים או התורמים, בבת אחת.",
      "**מכירות.** חייגן רציף שמגדיל את מספר השיחות שכל נציג מנהל ביום.",
    ],
  },
  { type: "h3", text: "חייגן אוטומטי מול חיוג ידני" },
  {
    type: "table",
    head: ["", "חיוג ידני", "חייגן אוטומטי של בוטיפון"],
    rows: [
      ["כמה שיחות במקביל", "אחת לכל נציג", "מאות ואלפים במקביל"],
      ["משיבונים ולא עונים", "הנציג מחכה", "המערכת מסננת ומנסה שוב"],
      ["תיעוד", "ידני", "תשובה, הקלטה ותמלול בכרטיס"],
      ["מי שמעוניין", "תלוי בנציג", "עובר לנציג או נקבעת פגישה מיד"],
      ["דוחות", "אקסל", "לוח חי ודוח בסוף הקמפיין"],
    ],
  },
  { type: "h3", text: "מה צריך לבדוק לפני קמפיין" },
  {
    type: "ol",
    items: [
      "**הסכמה.** הודעה שיווקית בחייגן מחייבת בדרך כלל הסכמה מראש של הנמען לפי חוק התקשורת. תזכורות ועדכונים ללקוחות קיימים הם מקרה אחר. כדאי לבדוק עם יועץ משפטי.",
      "**רשימה נקייה.** מספרים מעודכנים, בלי כפילויות, ומי שביקש להסיר את עצמו מוסר.",
      "**תסריט קצר.** הודעה ברורה בכמה שניות, עם דרך פשוטה להגיב.",
      "**שעות מתאימות.** לא מוקדם מדי, לא מאוחר מדי, ולא בשבת ובחג.",
    ],
  },
];

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "חייגן אוטומטי וקמפיין שיחות",
  serviceType: "Automated Outbound Call Campaigns",
  provider: { "@type": "Organization", name: site.name, url: site.url },
  areaServed: "IL",
  description: DESCRIPTION,
  url: absoluteUrl("/campaigns"),
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "דף הבית", item: site.url },
    { "@type": "ListItem", position: 2, name: "קמפיינים וחייגן", item: absoluteUrl("/campaigns") },
  ],
};

export default function CampaignsPage() {
  const hasDemo = demosFor("/campaigns").length > 0;
  return (
    <>
      <JsonLd data={serviceJsonLd} />
      <JsonLd data={breadcrumbJsonLd} />

      {/* 1. Hero */}
      <ServiceHero
        badge="קמפיינים"
        title={
          <>
            חייגן אוטומטי <span className="text-gradient">שמדבר עם אלפים במקביל</span>
          </>
        }
        description="בוחרים קהל ותסריט. הבוט מחייג, מדבר, מסנן ומחזיר תשובות לכרטיסים."
        visual={<DialerScene />}
        bareVisual
        source="hero/campaigns"
        extraAction={
          hasDemo ? (
            <a href="#demo" className="btn-ghost">
              ▶ תשמעו קמפיין
            </a>
          ) : undefined
        }
      />

      {/* 2. Four campaign types */}
      <section className="section-pad bg-brand-dark bg-[radial-gradient(60%_50%_at_50%_0%,rgba(59,99,167,0.22),transparent_70%)]">
        <div className="container-site">
          <SectionHead eyebrow="סוגי קמפיינים" title={<>ארבע דרכים <span className="text-gradient">לצאת לקמפיין</span></>} />
          <CampaignTypes />
        </div>
      </section>

      {/* 3. How it works */}
      <section className="section-pad bg-brand-ivory text-brand-dark">
        <div className="container-site grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          <div>
            <SectionHead title="איך זה עובד" tone="ivory" />
            <StepsRail steps={howSteps} tone="ivory" />
          </div>
          <Reveal>
            <div className="card-ivory p-4 sm:p-6" aria-label="הדגמה: תצוגת לקוחות ב-CRM">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-bold">לקוחות · מחפשים דירה בבית שמש</span>
                <span className="text-[11px] text-brand-dark/50">הדגמה</span>
              </div>
              <div className="flex gap-2 mb-3">
                <span className="inline-flex items-center gap-1 rounded-full bg-brand-dark/5 px-2.5 py-1 text-[12px]">
                  <Filter className="h-3 w-3" /> עיר: בית שמש
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-brand-dark/5 px-2.5 py-1 text-[12px]">חדרים: 4</span>
              </div>
              <div className="space-y-1.5 mb-4">
                {["משה כהן", "דוד לוי", "רחל אברהם"].map((n) => (
                  <div key={n} className="flex items-center justify-between rounded-lg border border-brand-dark/10 px-3 py-2 text-[13px]">
                    <span className="font-semibold">{n}</span>
                    <span className="text-brand-dark/50">ליד</span>
                  </div>
                ))}
                <div className="h-2" />
              </div>
              <div className="flex items-center justify-center gap-2 rounded-xl bg-brand-dark text-white py-3 text-[13px] sm:text-sm font-bold">
                <PhoneOutgoing className="h-4 w-4 text-brand-accent shrink-0" /> הבוט יתקשר לכל 412 שבתצוגה
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. What it's good for + 5. Live board */}
      <section className="section-pad bg-brand-dark">
        <div className="container-site grid lg:grid-cols-2 gap-12 lg:gap-14 items-start">
          <div>
            <SectionHead title="למה זה טוב" />
            <ul className="flex flex-wrap gap-2.5">
              {uses.map((u) => (
                <li key={u} className="rounded-full border border-brand-primary/30 bg-brand-primary/10 px-4 py-2 text-[15px] font-semibold text-white">
                  {u}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <SectionHead title={<>רואים הכול <span className="text-gradient">בזמן אמת</span></>} lead="כל תשובה, הקלטה ותמלול נשמרים בכרטיס." />
            <LiveBoardMini />
          </div>
        </div>
      </section>

      {/* 6. Demo (hidden until a recording exists) */}
      <DemoSection page="/campaigns" id="demo" title="תשמעו את הבוט מתקשר" more={["realestate-viewing"]} />
      <VideoSection page="/campaigns" />

      <SeoGuide
        eyebrow="המדריך המלא"
        title={
          <>
            חייגן אוטומטי לעסק: <span className="text-gradient">סוגי חיוג, AI ומה לבדוק לפני קמפיין</span>
          </>
        }
        intro="כל מה שכדאי לדעת על מערכת חיוג אוטומטי, בקריאה קצרה אחת."
        answer={{
          label: "מה זה חייגן אוטומטי?",
          text: "**חייגן אוטומטי** הוא מערכת חיוג שמתקשרת בשביל העסק לרשימה של אנשים: משמיעה הודעה קולית, מקריאה הודעה אישית, מעבירה לנציג רק שיחות שנענו, או מפעילה בוט AI שמנהל את השיחה, מסנן, קובע פגישות ומחזיר כל תשובה לכרטיס ב-CRM.",
        }}
        blocks={guide}
      />

      {/* 7. FAQ */}
      <FaqSection items={faq} title="שאלות נפוצות על חייגן אוטומטי" />

      <section className="bg-brand-deep pb-14">
        <div className="container-site grid grid-cols-2 gap-3 md:grid-cols-3">
          {[
            { href: "/voice-bot", icon: MessageSquareText, label: "בוט טלפוני AI" },
            { href: "/crm", icon: Users, label: "CRM ולידים" },
            { href: "/call-center", icon: ListChecks, label: "מוקד ונציגים" },
          ].map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="card-lux !rounded-xl px-4 py-3.5 flex items-center gap-3 hover:border-brand-primary/35 transition-colors last:col-span-2 md:last:col-span-1"
            >
              <l.icon className="h-5 w-5 text-brand-accent shrink-0" />
              <span className="font-bold text-white text-[15px] flex-1 min-w-0 leading-snug">{l.label}</span>
              <ArrowLeft className="h-4 w-4 text-brand-accent shrink-0" />
            </Link>
          ))}
        </div>
      </section>

      <ReadMoreRow slugs={productArticles["/campaigns"]} />

      {/* 8. CTA */}
      <CtaSection title="יש לכם רשימה שמחכה לשיחה?" subtitle="ספרו לנו למי צריך להתקשר, ונבנה איתכם את הקמפיין הראשון." />
    </>
  );
}
