import type { Metadata } from "next";
import Link from "next/link";
import IvrTreeScene from "@/components/scenes/IvrTreeScene";
import { ArrowLeft, CalendarClock, FileAudio, ListTree, MessageSquareText, MoonStar, PhoneMissed } from "lucide-react";
import ProductPage from "@/components/ProductPage";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "מערכת IVR לעסק — מענה קולי ותפריט \"הקש 1\"",
  description:
    "מערכת IVR ומענה קולי לעסק: \"לשירות הקש 1\", פתיחים מטקסט, מוזיקת המתנה וניתוב שיחות לפי שעות, שבת ומה שהמתקשר אומר. מגדירים מהדפדפן.",
  alternates: { canonical: "/ivr" },
  openGraph: {
    title: "מערכת IVR לעסק — מענה קולי ותפריט \"הקש 1\" | BotiPhone",
    description: "מערכת IVR: פתיחים, \"לשירות הקש 1\", מוזיקת המתנה, ניתוב שיחות לפי שעות ותא קולי.",
    url: absoluteUrl("/ivr"),
  },
};

const features = [
  { icon: <ListTree />, title: "תפריט \"הקש 1, הקש 2\"", description: "כמה רמות שרוצים. כל מקש מוביל ליעד." },
  { icon: <FileAudio />, title: "פתיח מטקסט, בלי אולפן", description: "כותבים, והמערכת מקריאה בעברית." },
  { icon: <CalendarClock />, title: "ניתוב לפי שעה ומחייג", description: "שעות עבודה, ערב, ו-VIP ישר לנציג." },
  { icon: <MoonStar />, title: "הודעה בשבת ובחג", description: "המתקשר שומע הודעה, לא צלצול בלי סוף." },
  { icon: <PhoneMissed />, title: "תא קולי מתומלל", description: "ההודעה נשמרת, ואפשר לקרוא אותה." },
  { icon: <MessageSquareText />, title: "או בוט שמבין דיבור", description: "המתקשר אומר מה הוא צריך, והבוט מנתב." },
];

const steps = [
  { title: "כותבים את הפתיח", description: "\"שלום, הגעתם ל...\" והמערכת מקריאה." },
  { title: "מגדירים מקשים", description: "1 לשירות, 2 למכירות, 0 למזכירות." },
  { title: "מוסיפים שעות פעילות", description: "מה שומעים בערב ובשבת." },
  { title: "שומרים, וזה באוויר", description: "עובד מהשיחה הבאה." },
];

const faq = [
  {
    question: "מה זה תפריט קולי (IVR)?",
    answer:
      "תפריט קולי, או IVR, הוא המענה האוטומטי שהמתקשר שומע כשהוא מתקשר לעסק: \"לשירות הקישו 1, למכירות 2\". הוא מכוון כל שיחה למחלקה הנכונה, נותן מידע בסיסי בלי נציג, ומשמיע הודעה מתאימה מחוץ לשעות הפעילות.",
  },
  {
    question: "אפשר לשנות את ההודעות לבד?",
    answer:
      "כן. הכל מנוהל מממשק בדפדפן: כותבים טקסט חדש או מעלים הקלטה, ושומרים. השינוי עובד מהשיחה הבאה.",
  },
  {
    question: "צריך להקליט באולפן?",
    answer:
      "לא חייבים. המערכת יוצרת הקלטה מטקסט בקול טבעי בעברית. מי שרוצה קול מסוים יכול להעלות קובץ מוקלט.",
  },
  {
    question: "מה המתקשר שומע בשבת או אחרי שעות העבודה?",
    answer:
      "מה שתגדירו: הודעה ש\"המשרד סגור\" עם שעות הפעילות, אפשרות להשאיר הודעה קולית, או העברה לטלפון תורן.",
  },
  {
    question: "אפשר תפריט שמבין דיבור במקום מקשים?",
    answer:
      "כן. אפשר להוסיף שלב של בוט קולי שמבין תשובה חופשית בעברית ומנתב לפיה. מתחילים בתפריט רגיל, ומוסיפים AI רק אם רוצים.",
  },
];

export default function IvrPage() {
  return (
    <ProductPage
      href="/ivr"
      name="תפריט קולי ומענה קולי לעסק"
      serviceType="IVR / מענה קולי"
      badge="מענה קולי · IVR"
      title={
        <>
          מערכת IVR לעסק: <span className="text-gradient">כל שיחה מגיעה למקום הנכון</span>
        </>
      }
      description={'"לשירות הקש 1", פתיחים מטקסט וניתוב לפי שעה, מחייג או מה שנאמר.'}
      points={["פתיח מטקסט, בלי אולפן", "ניתוב לפי שעה ומחייג", "הודעה בשבת ובחג", "או בוט שמבין דיבור"]}
      visual={<IvrTreeScene />}
      bareVisual
      featuresTitle="כל מה שצריך ממענה קולי"
      features={features}
      stepsTitle="בונים תפריט בארבעה צעדים"
      steps={steps}
      faqTitle="שאלות נפוצות על תפריט קולי"
      faq={faq}
      ctaTitle="רוצים מענה קולי מקצועי?"
      ctaSubtitle="נבנה איתכם את התפריט, נכתוב יחד את הפתיחים ונעלה לאוויר."
    >
      <section className="bg-brand-dark py-8">
        <div className="container-site">
          <Link
            href="/voice-bot"
            className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center text-[15px] sm:text-base"
          >
            <span className="text-white/80">רוצים שהמתקשר פשוט יגיד מה הוא צריך?</span>
            <span className="inline-flex items-center gap-1 font-bold text-brand-accent hover:text-white transition-colors">
              בוט טלפוני שמבין דיבור <ArrowLeft className="w-4 h-4" />
            </span>
          </Link>
        </div>
      </section>
    </ProductPage>
  );
}
