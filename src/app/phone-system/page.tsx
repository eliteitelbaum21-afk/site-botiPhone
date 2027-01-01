import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  ClipboardCheck,
  FileText,
  ListTree,
  Mic,
  PhoneForwarded,
  Plug,
  Search,
  Volume2,
} from "lucide-react";
import ProductPage from "@/components/ProductPage";
import SectionHead from "@/components/blocks/SectionHead";
import Reveal from "@/components/Reveal";
import SystemConsoleScene from "@/components/scenes/SystemConsoleScene";
import StepBuilderScene from "@/components/scenes/StepBuilderScene";
import { absoluteUrl, withBrand } from "@/lib/site";

const TITLE = "מערכת טלפונית חכמה לעסק: זיהוי דיבור, API וניהול לבד";
const DESCRIPTION =
  "מערכות טלפוניות לעסקים עם הכלים המתקדמים בשוק: זיהוי דיבור בעברית ברמה גבוהה, חיבורי API וניהול מערכת טלפונית לבד, בממשק נוח.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/phone-system" },
  openGraph: { title: withBrand(TITLE), description: DESCRIPTION, url: absoluteUrl("/phone-system") },
};

const features = [
  { icon: <Mic />, title: "זיהוי דיבור", description: "בעברית, ברמה גבוהה. בוחרים את מנוע הזיהוי לכל שלב." },
  { icon: <Plug />, title: "חיבורי API", description: "שולחים ומקבלים נתונים מהתוכנה שלכם באמצע השיחה." },
  { icon: <ListTree />, title: "שלוחות ותפריטים", description: "הקשות, דיבור, או גם וגם." },
  { icon: <Volume2 />, title: "קול", description: "הקראה בקול טבעי, או הקלטות שלכם." },
  { icon: <FileText />, title: "הודעות", description: "המתקשר מדבר, ואתם מקבלים טקסט." },
  { icon: <PhoneForwarded />, title: "העברה לנציג", description: "בכל שלב שתבחרו." },
];

const uses = [
  { Icon: ClipboardCheck, title: "דיווח מכירות", text: "הסוכן מתקשר, והמכירה נרשמת בתוכנה." },
  { Icon: Search, title: "בירור נתונים", text: "המתקשר מזוהה לפי המספר ושומע את הנתונים שלו." },
  { Icon: FileText, title: "הודעות ופניות", text: "ההודעה מגיעה כטקסט, עד 5 דקות." },
];

const apiFields = [
  ["כתובת", "https://your-software.co.il/api"],
  ["שולחים", "מספר מתקשר · מה שהוא אמר"],
  ["כשחוזרת תשובה", "מקריאים אותה למתקשר"],
  ["אם יש שגיאה", "מעבירים לנציג"],
];

const faq = [
  { question: "צריך מתכנת?", answer: "לא חייבים. את השלוחות, זיהוי הדיבור וה-API מגדירים בממשק. בשביל API צריך את הפרטים מהתוכנה שאליה מתחברים." },
  { question: "לאילו תוכנות אפשר להתחבר?", answer: "לתוכנות שיש להן API. לא בטוחים? שלחו לנו את שם התוכנה ונבדוק." },
  { question: "כמה טוב זיהוי הדיבור?", answer: "ברמה גבוהה בעברית. אפשר לבחור מנוע זיהוי לכל שלב, לבקש אישור מהמתקשר ולאפשר גם הקשה." },
  { question: "מה קורה אם הקו לא הבין?", answer: "אתם קובעים כמה פעמים הוא ישאל שוב, ולאן השיחה עוברת אחר כך." },
  { question: "אתם יכולים להקים בשבילנו?", answer: "כן. אפשר להקים לבד, ואפשר שאנחנו נקים." },
  { question: "במה זה שונה מבוט AI?", answer: "כאן אתם קובעים כל משפט וכל שלב." },
];

export default function PhoneSystemPage() {
  return (
    <ProductPage
      href="/phone-system"
      name="מערכת טלפונית חכמה"
      serviceType="Smart business phone system: Hebrew speech recognition, API, self-managed / מערכת טלפונית חכמה"
      badge="מערכת טלפונית חכמה"
      title={
        <>
          מערכות טלפוניות לעסקים, <span className="text-gradient">עם הכלים המתקדמים בשוק.</span>
        </>
      }
      description="זיהוי דיבור בעברית ברמה גבוהה, חיבורי API וממשק נוח שמגדירים בו הכול לבד."
      seoDescription={DESCRIPTION}
      points={["זיהוי דיבור בעברית", "חיבורי API", "שלוחות ותפריטים", "מגדירים לבד"]}
      visual={<SystemConsoleScene />}
      bareVisual
      featuresTitle={
        <>
          כל הכלים, <span className="text-gradient">בממשק אחד</span>
        </>
      }
      features={features}
      faqTitle="שאלות נפוצות על מערכת טלפונית חכמה"
      faq={faq}
      ctaTitle="תראו איך מגדירים שלוחה, ותחליטו."
      ctaSubtitle="נראה לכם את הממשק, את זיהוי הדיבור ואת חיבורי ה-API."
    >
      {/* manage alone */}
      <section className="py-20 sm:py-28 bg-white/[0.02]">
        <div className="container-site grid items-center gap-12 lg:grid-cols-2">
          <SectionHead
            eyebrow="מגדירים לבד"
            title={
              <>
                ניהול מערכת טלפונית <span className="text-gradient">לבד</span>
              </>
            }
            lead="נכנסים, מוסיפים שלוחה, כותבים מה המתקשר שומע ולאן ממשיכים. רוצים לשנות? משנים ושומרים. לא חייבים מתכנת."
          />
          <Reveal>
            <StepBuilderScene />
          </Reveal>
        </div>
      </section>

      {/* API alone */}
      <section className="py-20 sm:py-28">
        <div className="container-site grid items-center gap-12 lg:grid-cols-2">
          <SectionHead
            eyebrow="חיבורי API"
            title={
              <>
                גם את ה-API <span className="text-gradient">מגדירים לבד</span>
              </>
            }
            lead="מזינים את הכתובת, בוחרים אילו פרטים לשלוח, ומחליטים מה הקו אומר כשחוזרת תשובה ולאן ממשיכים אם יש שגיאה."
          />
          <Reveal>
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-6">
              <div className="mb-4 flex items-center gap-2">
                <Plug className="h-5 w-5 text-brand-accent" />
                <span className="font-bold text-white">חיבור API</span>
              </div>
              <div className="flex flex-col gap-2.5">
                {apiFields.map(([label, value]) => (
                  <div key={label} className="grid grid-cols-[110px_1fr] items-center gap-3">
                    <span className="text-sm text-gray-400">{label}</span>
                    <span
                      className="truncate rounded-lg border border-white/10 bg-black/30 px-3 py-2 text-sm text-white"
                      dir={value.startsWith("http") ? "ltr" : undefined}
                    >
                      {value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* uses */}
      <section className="py-20 sm:py-28 bg-white/[0.02]">
        <div className="container-site">
          <SectionHead center eyebrow="דוגמאות" title={<>מה עסקים <span className="text-gradient">עושים עם זה</span></>} />
          <div className="grid gap-6 md:grid-cols-3">
            {uses.map(({ Icon, title, text }) => (
              <Reveal key={title}>
                <div className="h-full rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                  <Icon className="mb-4 h-7 w-7 text-brand-accent" />
                  <h3 className="mb-2 text-xl font-bold text-white">{title}</h3>
                  <p className="text-gray-300 leading-relaxed">{text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* already have a system */}
      <section className="py-16 sm:py-20">
        <div className="container-site">
          <Reveal>
            <div className="mx-auto max-w-3xl rounded-2xl border border-brand-primary/30 bg-brand-primary/[0.06] p-6 sm:p-8 text-center">
              <h2 className="mb-3 text-2xl sm:text-3xl font-bold text-white">כבר יש לכם מערכת טלפונית?</h2>
              <p className="text-lg text-gray-300">בונים את הקו החדש ליד הקיים, מנסים אותו, ועוברים כשנוח לכם.</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-brand-dark py-8">
        <div className="container-site flex flex-col items-center gap-3 text-[15px] sm:text-base">
          {[
            { href: "/ivr", q: "צריכים רק תפריט קולי וניתוב שיחות?", a: "למערכת IVR" },
            { href: "/cloud-pbx", q: "מחפשים מרכזייה לעובדים ולנציגים?", a: "למרכזייה בענן" },
            { href: "/voice-bot", q: "רוצים שיחה חופשית עם AI במקום שלבים קבועים?", a: "למענה טלפוני AI" },
          ].map((l) => (
            <Link key={l.href} href={l.href} className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center">
              <span className="text-white/80">{l.q}</span>
              <span className="inline-flex items-center gap-1 font-bold text-brand-accent hover:text-white transition-colors">
                {l.a} <ArrowLeft className="w-4 h-4" />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </ProductPage>
  );
}
