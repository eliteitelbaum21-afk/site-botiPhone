import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Check, ClipboardCheck, FileText, Mic, PhoneForwarded, Plug, Search, X } from "lucide-react";
import ProductPage from "@/components/ProductPage";
import SectionHead from "@/components/blocks/SectionHead";
import Reveal from "@/components/Reveal";
import SpeechToSoftwareScene from "@/components/scenes/SpeechToSoftwareScene";
import StepBuilderScene from "@/components/scenes/StepBuilderScene";
import { absoluteUrl, withBrand } from "@/lib/site";

const TITLE = "מערכת טלפונית חכמה: זיהוי דיבור וחיבור לתוכנה";
const DESCRIPTION =
  "קו טלפון שמבין מה הלקוח אומר, מכניס את הפרטים לתוכנה שלכם ועונה לו באותה שיחה. ניהול מערכת טלפונית לבד, על המסך.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/phone-system" },
  openGraph: { title: withBrand(TITLE), description: DESCRIPTION, url: absoluteUrl("/phone-system") },
};

const features = [
  { icon: <ClipboardCheck />, title: "לקבל דיווח", description: "הסוכן מתקשר, אומר מה מכר, והמכירה נרשמת בתוכנה." },
  { icon: <Search />, title: "לענות על שאלה", description: "הקו מזהה מי מתקשר, בודק בתוכנה ומקריא לו את הנתונים שלו." },
  { icon: <FileText />, title: "לקבל הודעה ארוכה", description: "הלקוח מדבר עד 5 דקות, ואתם מקבלים טקסט." },
  { icon: <PhoneForwarded />, title: "להעביר לאדם", description: "כשצריך, השיחה עוברת לנציג." },
];

const steps = [
  { title: "בונים את הקו", description: "שלב אחרי שלב, על המסך." },
  { title: "מחברים לתוכנה", description: "דרך חיבור ה-API שלה." },
  { title: "מנסים ליד הקיים", description: "בלי לגעת במערכת שעובדת היום." },
  { title: "עוברים", description: "רק כשהקו טוב לכם." },
];

const compare = [
  ["\"לא הבנתי, נא להקיש שוב\"", "הלקוח פשוט אומר"],
  ["מישהו מאזין להודעות ומקליד", "ההודעה מגיעה כתובה, במקום הנכון"],
  ["הלקוח מחכה שיחזרו אליו עם תשובה", "הקו בודק בתוכנה ועונה מיד"],
  ["כל שינוי עובר דרך מתכנת", "משנים על המסך"],
];

const faq = [
  { question: "הלקוחות שלי רגילים להקיש. זה יבלבל אותם?", answer: "לא. בכל שלב בוחרים אם הלקוח מדבר, מקיש, או גם וגם." },
  { question: "מה קורה אם הקו לא הבין?", answer: "אתם קובעים כמה פעמים הוא ישאל שוב, ולאן השיחה עוברת אחר כך, למשל לנציג." },
  { question: "מה זה חיבור API?", answer: "דרך שבה שתי תוכנות מעבירות ביניהן מידע לבד. בזכותה הקו רושם ובודק דברים בתוכנה שלכם." },
  { question: "צריך מתכנת?", answer: "את הקו בונים בלי מתכנת. בשביל החיבור צריך את פרטי ה-API של התוכנה, ומי שמספק לכם אותה יכול לתת אותם." },
  { question: "מי מקים את הקו?", answer: "אפשר להקים לבד, ואפשר שאנחנו נקים בשבילכם." },
  { question: "איך הקו נשמע?", answer: "בקול טבעי בעברית. אפשר גם להקליט את המשפטים בקול שלכם." },
  { question: "במה זה שונה מבוט AI?", answer: "כאן אתם קובעים כל משפט וכל שלב. הקו לא ממציא תשובות." },
];

export default function PhoneSystemPage() {
  return (
    <ProductPage
      href="/phone-system"
      name="מערכת טלפונית חכמה"
      serviceType="Smart phone system with Hebrew speech recognition and API / מערכת טלפונית חכמה"
      badge="מערכת טלפונית חכמה"
      title={
        <>
          הלקוח מדבר. <span className="text-gradient">התוכנה שלכם מתעדכנת.</span>
        </>
      }
      description="מערכת טלפונית חכמה שמבינה דיבור בעברית, מכניסה את הפרטים לתוכנה של העסק ועונה ללקוח באותה שיחה."
      seoDescription={DESCRIPTION}
      points={["זיהוי דיבור בעברית", "מחובר לתוכנה שלכם", "דיבור או הקשות", "משנים לבד, על המסך"]}
      visual={<SpeechToSoftwareScene />}
      bareVisual
      featuresTitle="מה הקו יכול לעשות אצלכם"
      features={features}
      stepsTitle="כבר יש לכם מערכת טלפונית? עוברים בלי סיכון"
      steps={steps}
      faqTitle="שאלות נפוצות על מערכת טלפונית חכמה"
      faq={faq}
      ctaTitle="אל תאמינו לנו. תחייגו ותדברו."
      ctaSubtitle="נראה לכם איך הקו מבין דיבור ומעדכן את התוכנה שלכם."
    >
      {/* today vs botiPhone */}
      <section className="py-20 sm:py-28">
        <div className="container-site">
          <SectionHead center eyebrow="היום מול בוטיפון" title={<>ככה זה היום, <span className="text-gradient">וככה זה עם בוטיפון</span></>} />
          <Reveal>
            <div className="mx-auto max-w-3xl overflow-hidden rounded-2xl border border-white/10">
              <div className="grid grid-cols-2 bg-white/[0.04] text-sm font-bold">
                <div className="flex items-center gap-2 p-4 text-gray-300"><X className="h-4 w-4 text-red-300" /> היום</div>
                <div className="flex items-center gap-2 p-4 text-white"><Check className="h-4 w-4 text-emerald-300" /> עם בוטיפון</div>
              </div>
              {compare.map(([a, b]) => (
                <div key={a} className="grid grid-cols-2 border-t border-white/10 text-[15px]">
                  <div className="p-4 text-gray-400">{a}</div>
                  <div className="bg-brand-primary/[0.05] p-4 text-white">{b}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* build on screen */}
      <section className="py-20 sm:py-28 bg-white/[0.02]">
        <div className="container-site grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHead
              eyebrow="בונים לבד"
              title={<>ניהול מערכת טלפונית <span className="text-gradient">לבד, על המסך</span></>}
              lead="מגדירים שלב אחרי שלב: מה הלקוח שומע, מה הוא עונה ולאן ממשיכים. רוצים לשנות משפט? משנים ושומרים."
            />
          </div>
          <Reveal>
            <StepBuilderScene />
          </Reveal>
        </div>
      </section>

      {/* connects to what you have */}
      <section className="py-20 sm:py-28">
        <div className="container-site grid gap-6 md:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-2xl border border-white/10 bg-white/[0.03] p-6">
              <Plug className="mb-4 h-7 w-7 text-brand-accent" />
              <h2 className="mb-2 text-xl font-bold text-white">מתחבר למה שכבר יש לכם</h2>
              <p className="text-gray-300 leading-relaxed">ממשיכים לעבוד עם אותה תוכנה. אם יש לה חיבור API, הקו מדבר איתה. לא בטוחים? שלחו לנו את שם התוכנה ונבדוק.</p>
            </div>
          </Reveal>
          <Reveal>
            <div className="h-full rounded-2xl border border-white/10 bg-white/[0.03] p-6">
              <Mic className="mb-4 h-7 w-7 text-brand-accent" />
              <h2 className="mb-2 text-xl font-bold text-white">זיהוי דיבור בעברית</h2>
              <p className="text-gray-300 leading-relaxed">הלקוח אומר מה הוא צריך במילים שלו, והקו מבין. מי שמעדיף להקיש, מקיש. בונים את הקו החדש ליד הקיים, מנסים אותו, ורק כשהוא טוב לכם עוברים.</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-brand-dark py-8">
        <div className="container-site">
          <Link href="/ivr" className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center text-[15px] sm:text-base">
            <span className="text-white/80">צריכים רק תפריט קולי וניתוב שיחות?</span>
            <span className="inline-flex items-center gap-1 font-bold text-brand-accent hover:text-white transition-colors">
              למערכת IVR <ArrowLeft className="w-4 h-4" />
            </span>
          </Link>
        </div>
      </section>
    </ProductPage>
  );
}
