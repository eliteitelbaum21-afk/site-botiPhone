import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, BarChart3, Brain, ClipboardList, ListChecks, PhoneCall, Sparkles, Star, UserRound, X, Check } from "lucide-react";
import ProductPage from "@/components/ProductPage";
import SectionHead from "@/components/blocks/SectionHead";
import Reveal from "@/components/Reveal";
import CallSummaryScene from "@/components/scenes/CallSummaryScene";
import SummaryTypesScene from "@/components/scenes/SummaryTypesScene";
import { absoluteUrl, withBrand } from "@/lib/site";

const TITLE = "סיכומי שיחות אוטומטיים: AI שמכיר את הלקוח, מסכם כל שיחה ופותח משימות";
const DESCRIPTION =
  "סיכומי שיחות אוטומטיים לעסק: אחרי כל שיחה מקבלים סיכום, מה סוכם ומה הצעד הבא, ומשימה שנפתחת לבד. ה-AI מכיר כל לקוח מכל השיחות הקודמות, וכל צוות מגדיר מה הסיכום שלו בודק.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/call-summaries" },
  openGraph: { title: withBrand(TITLE), description: DESCRIPTION, url: absoluteUrl("/call-summaries") },
};

const features = [
  { icon: <Sparkles />, title: "סיכום לכל שיחה", description: "מה הלקוח רצה, מה סוכם ומה הצעד הבא." },
  { icon: <Brain />, title: "מכיר את הלקוח", description: "כל שיחה מסוכמת לפי כל מה שכבר ידוע עליו." },
  { icon: <UserRound />, title: "סיכום לקוח", description: "תמונה אחת מכל השיחות, שמתעדכנת לבד." },
  { icon: <ListChecks />, title: "משימות המשך", description: "\"לחזור ביום ראשון\" נפתח לבד ביומן." },
  { icon: <ClipboardList />, title: "כרטיס שממלא את עצמו", description: "תקציב, עיר ומועד נכנסים ל-CRM." },
  { icon: <Star />, title: "ציון לשיחה", description: "כמה טוב דיברו, ומה לשפר." },
];

const steps = [
  { title: "מדברים עם הלקוח", description: "בטלפון, כמו תמיד." },
  { title: "השיחה מסתיימת", description: "אף אחד לא צריך להקליד." },
  { title: "הסיכום מוכן", description: "בכרטיס הלקוח, עם הצעד הבא." },
  { title: "המשימה ביומן", description: "ושום לקוח לא נשכח." },
];

const faq = [
  {
    question: "מה זה סיכומי שיחות אוטומטיים?",
    answer:
      "אחרי כל שיחת טלפון של העסק, AI כותב סיכום קצר: מה הלקוח רצה, מה סוכם ומה הצעד הבא. הסיכום נשמר בכרטיס הלקוח, בלי שאף אחד מקליד.",
  },
  {
    question: "במה זה שונה מסיכום שיחה רגיל?",
    answer:
      "ה-AI של בוטיפון מכיר את הלקוח מכל השיחות הקודמות, ולכן הסיכום מבין את ההקשר. בנוסף נבנה סיכום לקוח שמחבר את כל השיחות לתמונה אחת.",
  },
  {
    question: "אפשר להגדיר מה הסיכום יבדוק?",
    answer:
      "כן. כל צוות מגדיר סיכום משלו: לאנשי מכירות למשל \"האם הוצג היתרון המרכזי\", לנציגי שירות \"האם הבעיה נפתרה\", ולמנהל \"האם יש סיכון לאבד את הלקוח\".",
  },
  {
    question: "הסיכום עובד בעברית?",
    answer: "כן. הסיכומים נכתבים בעברית, גם כשבשיחה יש מילים באנגלית.",
  },
  {
    question: "צריך לסכם כל שיחה?",
    answer: "לא. בוחרים אילו שיחות מסוכמות ובאיזה סוג סיכום, למשל רק שיחות של צוות המכירות.",
  },
  {
    question: "צריך להקליט את השיחות?",
    answer: "כן, הסיכום נכתב מתוך ההקלטה. פרטים על הקלטה ועל מה שכדאי לדעת לפניה בדף [הקלטת שיחות](/call-recording).",
  },
];

const niches = [
  { who: "משרד תיווך", text: "מחפש 4 חדרים במרכז, עד 2.4 מיליון. נשלחו 3 נכסים. סיור ביום ראשון." },
  { who: "רואה חשבון", text: "שאל על החזר מס לשנת 2025. צריך לשלוח טופס 106. לחזור אחרי שיתקבל." },
  { who: "מוקד שירות", text: "תקלה בשלוחה 12 נפתרה בשיחה. הלקוח מרוצה. לא נדרש המשך." },
  { who: "קליניקה", text: "ביקשה להזיז תור לשבוע הבא. הוצעו שני מועדים. ממתינה לאישור בוואטסאפ." },
];

export default function CallSummariesPage() {
  return (
    <ProductPage
      href="/call-summaries"
      name="סיכומי שיחות אוטומטיים"
      serviceType="Automatic call summaries / סיכומי שיחות אוטומטיים"
      badge="סיכומי שיחות"
      title={
        <>
          סיכומי שיחות אוטומטיים. <span className="text-gradient">AI שמכיר כל לקוח.</span>
        </>
      }
      description="אחרי כל שיחה: סיכום, מה סוכם, הצעד הבא ומשימה שנפתחת לבד. וה-AI זוכר כל לקוח מכל השיחות שלו."
      seoDescription={DESCRIPTION}
      points={["סיכום לכל שיחה, לבד", "מכיר את הלקוח", "סיכום לפי הצוות", "משימות המשך"]}
      visual={<CallSummaryScene />}
      bareVisual
      featuresTitle="מה מקבלים אחרי כל שיחה"
      features={features}
      stepsTitle="מהשיחה לסיכום, בלי להקליד"
      steps={steps}
      faqTitle="שאלות נפוצות על סיכומי שיחות"
      faq={faq}
      ctaTitle="רוצים לראות סיכום של שיחה שלכם?"
      ctaSubtitle="15 דקות הדגמה, ותראו איך שיחה הופכת לסיכום ומשימה."
    >
      {/* AI that knows the customer */}
      <section className="py-20 sm:py-28">
        <div className="container-site grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHead
              eyebrow="מה שאין לאחרים"
              title={
                <>
                  AI שלומד אותך <span className="text-gradient">ולומד כל לקוח</span>
                </>
              }
              lead="רוב המערכות מסכמות כל שיחה כאילו היא הראשונה. אצלנו ה-AI מכיר את העסק שלך ואת ההיסטוריה של כל לקוח, ולכן הסיכום מבין מה השתנה, מה חשוב ומה הצעד הנכון."
            />
            <Reveal>
              <ul className="space-y-3 text-gray-300">
                <li className="flex gap-3"><Check className="mt-1 h-5 w-5 shrink-0 text-brand-accent" />כל שיחה מסוכמת לפי מה שכבר ידוע על הלקוח.</li>
                <li className="flex gap-3"><Check className="mt-1 h-5 w-5 shrink-0 text-brand-accent" />סיכום לקוח אחד שמחבר את כל השיחות, ומתעדכן אחרי כל שיחה.</li>
                <li className="flex gap-3"><Check className="mt-1 h-5 w-5 shrink-0 text-brand-accent" />עובד חדש מבין לקוח תוך חצי דקה, בלי להאזין לשום הקלטה.</li>
              </ul>
            </Reveal>
          </div>
          <Reveal>
            <div className="rounded-[1.75rem] border border-white/10 bg-gradient-to-b from-[#0f2747] to-brand-deep p-5">
              <div className="mb-3 flex flex-wrap gap-2">
                {["שיחה 1 · התעניין", "שיחה 2 · ביקש הצעה", "שיחה 3 · השווה מחירים"].map((c) => (
                  <span key={c} className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-gray-300">
                    <PhoneCall className="h-3.5 w-3.5 text-brand-accent" /> {c}
                  </span>
                ))}
              </div>
              <div className="rounded-2xl border border-brand-primary/50 bg-brand-primary/[0.08] p-4">
                <div className="mb-2 flex items-center gap-2 text-sm font-bold text-white">
                  <UserRound className="h-4 w-4 text-brand-accent" /> סיכום לקוח · דנה לוי
                </div>
                <p className="text-sm leading-relaxed text-gray-300">
                  בעלת קליניקה, צריכה מרכזייה ל-4 עובדות. קיבלה הצעה והשוותה מול ספק אחר. חשוב לה מענה כשהקליניקה סגורה.
                  <b className="text-white"> הצעד הבא:</b> להראות לה את הבוט שעונה בערב.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* summary types */}
      <section className="py-20 sm:py-28 bg-white/[0.02]">
        <div className="container-site grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <SummaryTypesScene />
          </Reveal>
          <div>
            <SectionHead
              eyebrow="סיכום לפי מה שחשוב לך"
              title={
                <>
                  כל צוות מגדיר <span className="text-gradient">מה הסיכום בודק</span>
                </>
              }
              lead="לאיש מכירות חשוב לדעת אם הציג טוב את המוצר. לנציג שירות, אם הבעיה נפתרה. למנהל, אם יש סיכון לאבד לקוח. מגדירים כמה סוגי סיכום שרוצים, וכל שיחה מקבלת את הסיכום המתאים."
            />
          </div>
        </div>
      </section>

      {/* before / after */}
      <section className="py-20 sm:py-28">
        <div className="container-site">
          <SectionHead center eyebrow="לפני ואחרי" title={<>אותה שיחה. <span className="text-gradient">שני עולמות.</span></>} />
          <div className="mx-auto grid max-w-4xl gap-5 md:grid-cols-2">
            <Reveal>
              <div className="h-full rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                <div className="mb-4 flex items-center gap-2 font-bold text-gray-300"><X className="h-5 w-5 text-red-300" /> בלי סיכום</div>
                <ul className="space-y-2 text-sm text-gray-400">
                  <li>פתק על השולחן, אם בכלל.</li>
                  <li>&quot;מה הוא ביקש? צריך לחזור אליו?&quot;</li>
                  <li>עובד אחר לא יודע מה נאמר.</li>
                  <li>הלקוח מחכה לטלפון שלא מגיע.</li>
                </ul>
              </div>
            </Reveal>
            <Reveal>
              <div className="h-full rounded-2xl border border-brand-primary/50 bg-brand-primary/[0.07] p-6">
                <div className="mb-4 flex items-center gap-2 font-bold text-white"><Check className="h-5 w-5 text-emerald-300" /> עם בוטיפון</div>
                <ul className="space-y-2 text-sm text-gray-300">
                  <li>סיכום מסודר בכרטיס הלקוח.</li>
                  <li>מה סוכם ומה הצעד הבא, בשורה אחת.</li>
                  <li>כל הצוות רואה את אותה תמונה.</li>
                  <li>משימה ביומן, והלקוח מקבל טלפון בזמן.</li>
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* niches */}
      <section className="py-20 sm:py-28 bg-white/[0.02]">
        <div className="container-site">
          <SectionHead center eyebrow="דוגמאות" title={<>ככה נראה סיכום <span className="text-gradient">אצל עסקים כמו שלך</span></>} />
          <div className="grid gap-4 sm:grid-cols-2">
            {niches.map((n) => (
              <Reveal key={n.who}>
                <div className="h-full rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                  <div className="mb-2 flex items-center gap-2 text-sm font-bold text-brand-accent">
                    <Sparkles className="h-4 w-4" /> {n.who}
                  </div>
                  <p className="text-[15px] leading-relaxed text-gray-200">{n.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* manager view */}
      <section className="bg-brand-dark py-8">
        <div className="container-site">
          <Link href="/crm" className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center text-[15px] sm:text-base">
            <span className="flex items-center gap-2 text-white/80"><BarChart3 className="h-4 w-4 text-brand-accent" /> הסיכומים, המשימות והציונים חיים בתוך ה-CRM.</span>
            <span className="inline-flex items-center gap-1 font-bold text-brand-accent hover:text-white transition-colors">
              ל-CRM עם AI <ArrowLeft className="w-4 h-4" />
            </span>
          </Link>
        </div>
      </section>
    </ProductPage>
  );
}
