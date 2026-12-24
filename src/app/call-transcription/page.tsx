import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, FileText, ListChecks, Search, Sparkles, Users, Zap } from "lucide-react";
import ProductPage from "@/components/ProductPage";
import SeoGuide from "@/components/SeoGuide";
import PlaybackScene from "@/components/scenes/PlaybackScene";
import type { ContentBlock } from "@/lib/blog";
import { absoluteUrl, withBrand } from "@/lib/site";

const TITLE = "תמלול שיחות אוטומטי בעברית: כל שיחה הופכת לטקסט, סיכום ומשימות";
const DESCRIPTION =
  "תמלול שיחות טלפון אוטומטי בעברית לעסקים: כל שיחה מתומללת לבד, מופרדת לפי דובר, מסוכמת ב-AI ונשמרת בכרטיס הלקוח. מחפשים בשיחות כמו בצ׳אט, בלי להאזין להקלטות.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/call-transcription" },
  openGraph: { title: withBrand(TITLE), description: DESCRIPTION, url: absoluteUrl("/call-transcription") },
};

const features = [
  { icon: <Zap />, title: "אוטומטי, אחרי כל שיחה", description: "בלי ללחוץ על כפתור ובלי לשלוח קבצים." },
  { icon: <Users />, title: "מופרד לפי דובר", description: "נקרא כמו התכתבות: מי אמר מה." },
  { icon: <Sparkles />, title: "סיכום AI", description: "מה הלקוח רצה, מה סוכם ומה הצעד הבא." },
  { icon: <Search />, title: "חיפוש בכל השיחות", description: "מוצאים מילה או שם בשניות." },
  { icon: <ListChecks />, title: "משימות ושדות", description: "ה-AI ממלא את הכרטיס ומציע משימה." },
  { icon: <FileText />, title: "בכרטיס הלקוח", description: "התמליל ליד ההקלטה, ב-CRM." },
];

const steps = [
  { title: "השיחה מסתיימת", description: "ההקלטה נשמרת אוטומטית." },
  { title: "התמלול מוכן", description: "השיחה הופכת לטקסט, מופרד לפי דובר." },
  { title: "ה-AI מסכם", description: "סיכום, שדות בכרטיס והצעד הבא." },
  { title: "קוראים ומחפשים", description: "בכרטיס הלקוח ובהיסטוריית השיחות." },
];

const guide: ContentBlock[] = [
  { type: "h3", text: "מה זה תמלול שיחות אוטומטי" },
  {
    type: "p",
    text: "תמלול שיחות הוא הפיכת שיחת טלפון לטקסט. במקום להאזין להקלטה של עשר דקות כדי למצוא את מה שהלקוח אמר על התקציב, קוראים את השיחה בדקה, או מחפשים בה מילה. אצל בוטיפון התמלול קורה לבד אחרי כל שיחה, נכנסת ויוצאת, והתמליל נשמר ליד ההקלטה בכרטיס הלקוח.",
  },
  { type: "h3", text: "מה מקבלים מתמלול שיחות" },
  {
    type: "ul",
    items: [
      "**טקסט שנקרא כמו צ׳אט.** כל צד של השיחה מופיע בנפרד, הלקוח והנציג, בסדר שבו דיברו.",
      "**סיכום AI.** כמה שורות על מה הלקוח רצה, מה סוכם ומה הצעד הבא. מבינים שיחה בלי לקרוא אותה כולה.",
      "**שדות שנמלאים לבד.** תקציב, עיר, מועד או כל שדה שהגדרתם נמלא מתוך מה שנאמר. פרטים בדף [CRM עם AI](/crm).",
      "**חיפוש.** מחפשים שם, מספר הזמנה או מילה בכל השיחות של העסק.",
      "**תיעוד.** מה הובטח ללקוח כתוב, ואפשר לחזור אליו גם אחרי חודשים.",
    ],
  },
  { type: "h3", text: "תמלול שיחות בעברית" },
  {
    type: "p",
    text: "עברית היא אתגר לתמלול: אין ניקוד, יש סלנג, מילים באנגלית באמצע משפט, ושיחות טלפון באיכות שמע נמוכה יותר מהקלטה באולפן. בבוטיפון התמלול מותאם לשיחות טלפון בעברית, וה-AI שמסכם את השיחה מבין את ההקשר גם כשמילה בודדת לא תומללה במדויק. רוצים להבין לעומק? כתבנו על זה במאמר [תמלול שיחות טלפון אוטומטי בעברית](/blog/call-transcription).",
  },
  { type: "h3", text: "למה עסקים מתמללים שיחות" },
  {
    type: "ul",
    items: [
      "**מנהלים** שרוצים לדעת מה קורה בשיחות בלי להאזין להקלטות.",
      "**אנשי מכירות** שלא רוצים להקליד אחרי כל שיחה.",
      "**רואי חשבון, עורכי דין ויועצים** שצריכים תיעוד של מה שסוכם עם הלקוח. ראו גם [תמלול שיחות לרואי חשבון](/blog/call-transcription-accountants).",
      "**מוקדי שירות** שבודקים איכות שיחות. ה-AI יכול לבדוק שיחות לפי קריטריונים שהמנהל קבע, ראו [מוקד טלפוני בענן](/call-center).",
    ],
  },
  { type: "h3", text: "תמלול ידני, אפליקציה או תמלול במרכזייה" },
  {
    type: "table",
    head: ["", "תמלול ידני או אפליקציה", "תמלול שיחות בבוטיפון"],
    rows: [
      ["איך השיחה מגיעה לתמלול", "מקליטים ושולחים קובץ", "אוטומטית, מכל שיחה"],
      ["כמה זמן זה לוקח", "תלוי במי שמתמלל", "דקות אחרי סיום השיחה"],
      ["הפרדה בין דוברים", "לא תמיד", "כן"],
      ["סיכום ומשימות", "לא", "סיכום AI, שדות ומשימה"],
      ["איפה התמליל נשמר", "בקובץ או במייל", "בכרטיס הלקוח, ליד ההקלטה"],
    ],
  },
  { type: "h3", text: "הקלטה, פרטיות ושקיפות" },
  {
    type: "p",
    text: "תמלול מתחיל בהקלטה. אתם קובעים אילו שיחות מוקלטות ומתומללות, ומי רשאי לקרוא אותן. לפני שמפעילים הקלטה כדאי להכיר מה החוק מחייב. ריכזנו את זה בדף [הקלטת שיחות](/call-recording#law).",
  },
];

const faq = [
  {
    question: "מה זה תמלול שיחות אוטומטי?",
    answer:
      "תמלול שבו שיחת הטלפון הופכת לטקסט לבד, בלי שמישהו יאזין ויקליד. אצל בוטיפון זה קורה אחרי כל שיחה, והתמליל נשמר ליד ההקלטה בכרטיס הלקוח.",
  },
  {
    question: "התמלול עובד בעברית?",
    answer:
      "כן. התמלול מותאם לשיחות טלפון בעברית, כולל מילים באנגלית באמצע משפט, וה-AI שמסכם את השיחה מבין את ההקשר.",
  },
  {
    question: "כמה זמן לוקח עד שהתמליל מוכן?",
    answer:
      "בדרך כלל דקות ספורות אחרי שהשיחה מסתיימת, בלי לשלוח קבצים ובלי לחכות למישהו.",
  },
  {
    question: "התמליל מפריד בין הלקוח לנציג?",
    answer:
      "כן. כל צד של השיחה מופיע בנפרד, כך שהתמליל נקרא כמו התכתבות.",
  },
  {
    question: "אפשר לחפש בתוך השיחות?",
    answer:
      "כן. מחפשים שם, מילה או מספר בכל השיחות המתומללות של העסק, ומגיעים ישר לשיחה הנכונה.",
  },
  {
    question: "מה עושים עם התמליל?",
    answer:
      "ה-AI מסכם אותו, ממלא שדות בכרטיס הלקוח ומציע משימה. אפשר גם לקרוא את השיחה, להעתיק ממנה, ולהשתמש בה לבדיקת איכות.",
  },
  {
    question: "חייבים לתמלל את כל השיחות?",
    answer:
      "לא. אתם קובעים אילו שיחות מוקלטות ומתומללות, למשל רק שיחות של צוות מסוים או רק שיחות נכנסות.",
  },
  {
    question: "מי יכול לקרוא את התמלילים?",
    answer:
      "רק מי שקיבל הרשאה. מגדירים אילו עובדים רואים אילו שיחות.",
  },
];

export default function CallTranscriptionPage() {
  return (
    <ProductPage
      href="/call-transcription"
      name="תמלול שיחות אוטומטי"
      serviceType="Call transcription / תמלול שיחות"
      badge="תמלול שיחות"
      title={
        <>
          תמלול שיחות אוטומטי. <span className="text-gradient">כל שיחה הופכת לטקסט.</span>
        </>
      }
      description="כל שיחה מתומללת בעברית, מופרדת לפי דובר, מסוכמת ב-AI ונשמרת בכרטיס הלקוח."
      seoDescription={DESCRIPTION}
      points={["אוטומטי, אחרי כל שיחה", "מופרד לפי דובר", "סיכום AI ומשימות", "חיפוש בכל השיחות"]}
      visual={<PlaybackScene />}
      bareVisual
      featuresTitle="מה תמלול השיחות נותן"
      features={features}
      stepsTitle="מהשיחה לטקסט, לבד"
      steps={steps}
      faqTitle="שאלות נפוצות על תמלול שיחות"
      faq={faq}
      ctaTitle="רוצים לקרוא את השיחות במקום להאזין?"
      ctaSubtitle="נראה לכם בהדגמה שיחה שהופכת לתמליל וסיכום."
    >
      <SeoGuide
        eyebrow="המדריך המלא"
        title={
          <>
            תמלול שיחות טלפון: <span className="text-gradient">איך זה עובד ומה עושים עם התמליל</span>
          </>
        }
        intro="כל מה שכדאי לדעת על תמלול שיחות אוטומטי לעסק, בקריאה קצרה אחת."
        answer={{
          label: "מה זה תמלול שיחות?",
          text: "**תמלול שיחות** הוא הפיכת שיחת טלפון לטקסט. בבוטיפון כל שיחה מתומללת אוטומטית בעברית אחרי שהיא מסתיימת, מופרדת לפי דובר, מסוכמת ב-AI ונשמרת ליד ההקלטה בכרטיס הלקוח, כך שאפשר לקרוא ולחפש בשיחות בלי להאזין להן.",
        }}
        blocks={guide}
      />

      <section className="bg-brand-dark py-8">
        <div className="container-site">
          <Link href="/call-recording" className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center text-[15px] sm:text-base">
            <span className="text-white/80">הכול מתחיל בהקלטה.</span>
            <span className="inline-flex items-center gap-1 font-bold text-brand-accent hover:text-white transition-colors">
              להקלטת שיחות <ArrowLeft className="w-4 h-4" />
            </span>
          </Link>
        </div>
      </section>
    </ProductPage>
  );
}
