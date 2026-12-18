import type { Metadata } from "next";
import PlaybackScene from "@/components/scenes/PlaybackScene";
import Link from "next/link";
import { ArrowLeft, Download, FileText, Lock, Mic, Scale, Search, Sparkles } from "lucide-react";
import ProductPage from "@/components/ProductPage";
import Reveal from "@/components/Reveal";
import { absoluteUrl, withBrand } from "@/lib/site";

const TITLE = "הקלטת שיחות לעסק, תמלול וסיכום שיחות אוטומטי";
const DESCRIPTION =
  "הקלטת שיחות לעסק בענן, תמלול שיחות בעברית וסיכום שיחה אוטומטי ב-AI, ישר בכרטיס הלקוח. מוצאים כל שיחה בשניות, בלי להאזין שעות להקלטות.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/call-recording" },
  openGraph: { title: withBrand(TITLE), description: DESCRIPTION, url: absoluteUrl("/call-recording") },
};

const features = [
  { icon: <Mic />, title: "כל צד בערוץ נפרד", description: "הלקוח והנציג מוקלטים בנפרד. נשמר בענן." },
  { icon: <FileText />, title: "תמלול בעברית כמו צ'אט", description: "קוראים בחצי דקה מה הלקוח ביקש." },
  { icon: <Sparkles />, title: "סיכום AI לכל שיחה", description: "על מה דיברו, מה סוכם ומה הלאה." },
  { icon: <Download />, title: "שומעים, מורידים, שולחים", description: "מהדפדפן, למחשב או במייל למנהל." },
  { icon: <Search />, title: "שולפים מהכרטיס בשנייה", description: "כל השיחות של הלקוח במקום אחד." },
  { icon: <Lock />, title: "גישה לפי הרשאות", description: "רק מי שמורשה שומע הקלטות." },
];

const steps = [
  { title: "הלקוח מתקשר", description: "השיחה מוקלטת, כל צד בערוץ משלו." },
  { title: "השיחה מתומללת", description: "תמלול בעברית, מחולק לדוברים." },
  { title: "סיכום בכרטיס", description: "הסיכום והמשימה הבאה נשמרים אצל הלקוח." },
];

const faq = [
  {
    question: "מותר להקליט שיחות עם לקוחות?",
    answer:
      "מקובל להודיע ללקוח בתחילת השיחה שהיא מוקלטת, למשל בפתיח של התפריט הקולי. כדאי לבדוק עם יועץ משפטי מה נדרש בתחום שלכם. המידע כללי ואינו ייעוץ משפטי.",
  },
  {
    question: "כמה זמן נשמרות ההקלטות?",
    answer: "ההקלטות נשמרות בענן ונגישות מהיסטוריית השיחות ומכרטיס הלקוח. את מדיניות השמירה מתאימים לכל עסק בהקמה.",
  },
  {
    question: "אפשר להקליט רק חלק מהנציגים?",
    answer: "כן. ההקלטה מופעלת בהגדרות של כל נציג, כך שבוחרים בדיוק את מי מקליטים.",
  },
  {
    question: "התמלול מבין עברית?",
    answer: "כן. השיחה מתומללת בעברית ומחולקת לדוברים, כך שקוראים אותה כמו צ'אט בין הלקוח לנציג.",
  },
];

export default function CallRecordingPage() {
  return (
    <ProductPage
      href="/call-recording"
      name="הקלטת שיחות ותמלול"
      serviceType="Call Recording / הקלטת שיחות"
      badge="הקלטה ותמלול"
      title={
        <>
          הקלטת שיחות <span className="text-gradient">ותמלול לעסק</span>
        </>
      }
      description="כל שיחה מוקלטת, מתומללת כמו צ'אט ומסוכמת. ונשמרת בכרטיס הלקוח."
      seoDescription={DESCRIPTION}
      points={["כל צד בערוץ נפרד", "תמלול בעברית כמו צ'אט", "סיכום AI לכל שיחה", "שולפים מהכרטיס בשנייה"]}
      visual={<PlaybackScene />}
      bareVisual
      featuresTitle="מהקלטה לתובנה, בלי להאזין"
      features={features}
      stepsTitle="מה קורה אחרי כל שיחה"
      steps={steps}
      faqTitle="שאלות נפוצות על הקלטת שיחות"
      faq={faq}
      ctaTitle="רוצים לדעת מה נאמר בכל שיחה?"
      ctaSubtitle="נפעיל הקלטה ותמלול, ותראו סיכום AI על שיחות של העסק שלכם."
    >
      <section id="law" className="bg-brand-deep py-16 sm:py-20 scroll-mt-24">
        <div className="container-site max-w-4xl">
          <Reveal>
            <div className="card-lux !border-brand-primary/30 p-6 sm:p-9">
              <div className="flex items-start gap-4">
                <span className="hidden sm:flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-primary/15 text-brand-accent">
                  <Scale className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white mb-3">חוק הקלטת השיחות בדרך</h2>
                  <p className="text-base sm:text-lg text-white/75 leading-relaxed">
                    החוק צפוי להיכנס לתוקף במרץ 2027 ויחול על סוגי עסקאות מסוימים. חל עליכם? אצלנו כל שיחה מוקלטת ונשמרת בענן ממילא.
                  </p>
                  <Link
                    href="/blog/call-recording-business"
                    className="mt-5 inline-flex items-center gap-2 font-bold text-brand-accent hover:text-white transition-colors"
                  >
                    מה זה אומר לעסק שלכם <ArrowLeft className="h-4 w-4" />
                  </Link>
                  <p className="mt-4 text-[12px] text-white/50">המידע כללי ואינו ייעוץ משפטי.</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </ProductPage>
  );
}
