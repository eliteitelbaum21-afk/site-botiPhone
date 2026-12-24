import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Bell, CalendarCheck, ListChecks, Mail, PhoneCall, UserPlus } from "lucide-react";
import ProductPage from "@/components/ProductPage";
import SeoGuide from "@/components/SeoGuide";
import UnifiedSystemScene from "@/components/home/UnifiedSystemScene";
import type { ContentBlock } from "@/lib/blog";
import { absoluteUrl, withBrand } from "@/lib/site";

const TITLE = "אוטומציה לעסקים: שיחות, לידים, פגישות ומשימות שקורים לבד";
const DESCRIPTION =
  "אוטומציה לעסקים בתוך המרכזייה וה-CRM: ליד חדש מקבל שיחה תוך דקה, שיחה שלא נענתה הופכת למשימה, פגישה נקבעת ונשלחת תזכורת. בלי חיבורים בין מערכות ובלי מתכנת.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/business-automation" },
  openGraph: { title: withBrand(TITLE), description: DESCRIPTION, url: absoluteUrl("/business-automation") },
};

const features = [
  { icon: <UserPlus />, title: "ליד חדש", description: "הבוט מתקשר אליו תוך דקה ופותח כרטיס." },
  { icon: <PhoneCall />, title: "שיחה שלא נענתה", description: "הופכת למשימה, או שהבוט חוזר ללקוח." },
  { icon: <CalendarCheck />, title: "פגישה ביומן", description: "נקבעת, ונשלחת תזכורת לפני." },
  { icon: <ListChecks />, title: "אחרי כל שיחה", description: "סיכום, שדות בכרטיס ומשימת המשך." },
  { icon: <Mail />, title: "הודעות", description: "וואטסאפ, SMS או מייל ברגע הנכון." },
  { icon: <Bell />, title: "התראות למנהל", description: "כשליד חם מחכה או שיחה לא טופלה." },
];

const steps = [
  { title: "בוחרים מה מפעיל", description: "ליד חדש, שיחה, פגישה או שעה." },
  { title: "בוחרים מה קורה", description: "שיחה, הודעה, משימה או עדכון בכרטיס." },
  { title: "קובעים אישור", description: "אוטומטי, או רק אחרי שמישהו מאשר." },
  { title: "זה רץ לבד", description: "וכל פעולה נרשמת בכרטיס הלקוח." },
];

const guide: ContentBlock[] = [
  { type: "h3", text: "מה זה אוטומציה לעסק" },
  {
    type: "p",
    text: "אוטומציה לעסק היא פעולה שקורית לבד כשמשהו קורה: נכנס ליד, הסתיימה שיחה, נקבעה פגישה. במקום שעובד יזכור להתקשר, להקליד סיכום או לשלוח תזכורת, המערכת עושה את זה בזמן, כל פעם. כך שום ליד לא נשכח, ושום לקוח לא מחכה.",
  },
  { type: "h3", text: "למה אוטומציה בתוך המרכזייה וה-CRM" },
  {
    type: "p",
    text: "ברוב העסקים האוטומציות בנויות מחיבורים בין מערכות נפרדות: טופס, גיליון, CRM, מערכת הודעות. כל חיבור כזה הוא עוד מקום שיכול להישבר, ובדרך כלל הטלפון בכלל לא חלק מהסיפור. בבוטיפון ה[מרכזייה](/cloud-pbx), ה-[CRM](/crm), היומן והבוטים הם מערכת אחת. האוטומציה רואה כל שיחה, כל ליד וכל פגישה, ויכולה להפעיל כל פעולה, כולל שיחת טלפון של בוט.",
  },
  { type: "h3", text: "דוגמאות לאוטומציות שעסקים מפעילים" },
  {
    type: "ul",
    items: [
      "**ליד חדש מקבל שיחה תוך דקה.** ליד מגיע מטופס או ממודעה, ו[בוט טלפוני](/voice-bot) מתקשר אליו מיד, שואל כמה שאלות ופותח כרטיס. פרטים בדף [ניהול לידים](/leads).",
      "**שיחה שלא נענתה לא הולכת לאיבוד.** נפתחת משימה לחזור ללקוח, או שהבוט חוזר אליו בעצמו.",
      "**תזכורת לפני פגישה.** הודעה יוצאת לפני כל פגישה ביומן, והלקוח יכול לאשר או לבקש מועד אחר. ראו [זימון תורים](/appointments).",
      "**סיכום ומשימה אחרי כל שיחה.** ה-AI מסכם את השיחה, ממלא שדות בכרטיס ומציע משימת המשך.",
      "**ליד שלא טופל.** אם ליד חם לא קיבל מענה תוך זמן שקבעתם, המנהל מקבל התראה.",
      "**קמפיין לרשימה.** בוט מתקשר לרשימת לקוחות, מעדכן כל אחד ומסמן מי ענה. ראו [חייגן אוטומטי](/campaigns).",
    ],
  },
  { type: "h3", text: "שליטה ואישור" },
  {
    type: "p",
    text: "לכל פעולה קובעים אם היא קורית אוטומטית, רק אחרי אישור של עובד, או לא בכלל. כך אפשר להתחיל בזהירות, לראות שהכול עובד, ורק אחר כך לשחרר. כל פעולה שהמערכת עשתה נרשמת בכרטיס הלקוח, כך שתמיד רואים מה קרה ומתי.",
  },
  { type: "h3", text: "אוטומציה עם חיבורים מול אוטומציה מובנית" },
  {
    type: "table",
    head: ["", "חיבורים בין מערכות", "אוטומציה בבוטיפון"],
    rows: [
      ["הטלפון", "בדרך כלל לא מחובר", "כל שיחה היא טריגר"],
      ["בוט שמתקשר", "מערכת נוספת", "מובנה"],
      ["הקמה", "מתכנת או מומחה חיבורים", "מגדירים מהדפדפן"],
      ["תקלה בחיבור", "נגלית כשליד כבר אבד", "אין חיבורים שנשברים"],
      ["תיעוד", "מפוזר בין מערכות", "בכרטיס הלקוח"],
    ],
  },
];

const faq = [
  {
    question: "מה זה אוטומציה לעסקים?",
    answer:
      "פעולות שקורות לבד כשמשהו קורה בעסק: ליד חדש מקבל שיחה, שיחה שלא נענתה הופכת למשימה, פגישה מקבלת תזכורת. בלי שעובד צריך לזכור.",
  },
  {
    question: "צריך מתכנת כדי להגדיר אוטומציה?",
    answer:
      "לא. בוחרים מה מפעיל את האוטומציה ומה קורה, מהדפדפן. אנחנו עוזרים בהגדרה הראשונה.",
  },
  {
    question: "האוטומציה יכולה להתקשר ללקוח?",
    answer:
      "כן. בגלל שהמרכזייה והבוטים הם חלק מאותה מערכת, אוטומציה יכולה להפעיל שיחה של בוט טלפוני, למשל לליד חדש או ללקוח ששיחתו לא נענתה.",
  },
  {
    question: "אפשר לדרוש אישור לפני פעולה?",
    answer:
      "כן. לכל פעולה קובעים אם היא אוטומטית, דורשת אישור של עובד או כבויה.",
  },
  {
    question: "אילו הודעות אפשר לשלוח?",
    answer:
      "וואטסאפ, SMS ומייל, לפי מה שמוגדר בעסק, ברגע הנכון: אחרי שיחה, לפני פגישה או כשנכנס ליד.",
  },
  {
    question: "איפה רואים מה האוטומציה עשתה?",
    answer:
      "בכרטיס הלקוח. כל שיחה, הודעה, משימה ועדכון שהמערכת עשתה נרשמים שם, עם תאריך ושעה.",
  },
  {
    question: "זה מתאים לעסק קטן?",
    answer:
      "כן. דווקא בעסק קטן, שבו אין מי שיחזור לכל ליד ולכל שיחה שלא נענתה, אוטומציה עושה את ההבדל.",
  },
];

export default function BusinessAutomationPage() {
  return (
    <ProductPage
      href="/business-automation"
      name="אוטומציה לעסקים"
      serviceType="Business automation / אוטומציה לעסקים"
      badge="אוטומציה לעסקים"
      title={
        <>
          אוטומציה לעסק. <span className="text-gradient">מה שצריך לקרות, קורה לבד.</span>
        </>
      }
      description="ליד חדש מקבל שיחה, שיחה שלא נענתה הופכת למשימה, ופגישה מקבלת תזכורת. הכול בתוך המרכזייה וה-CRM."
      seoDescription={DESCRIPTION}
      points={["ליד חדש מקבל שיחה תוך דקה", "שום שיחה לא נשכחת", "תזכורות לפגישות", "בלי חיבורים ובלי מתכנת"]}
      visual={
        <div className="mx-auto w-full max-w-[300px] sm:max-w-[400px]">
          <UnifiedSystemScene />
        </div>
      }
      bareVisual
      featuresTitle="אוטומציות שעובדות מהיום הראשון"
      features={features}
      stepsTitle="אוטומציה בארבעה צעדים"
      steps={steps}
      faqTitle="שאלות נפוצות על אוטומציה לעסקים"
      faq={faq}
      ctaTitle="רוצים שהעסק יעבוד גם כשאתם לא?"
      ctaSubtitle="נראה לכם בהדגמה ליד שנכנס ומקבל שיחה תוך דקה."
    >
      <SeoGuide
        eyebrow="המדריך המלא"
        title={
          <>
            אוטומציה לעסקים: <span className="text-gradient">מה אפשר להפוך לאוטומטי</span>
          </>
        }
        intro="איך אוטומציה בתוך המרכזייה וה-CRM חוסכת עבודה ושומרת על כל ליד."
        answer={{
          label: "מה זה אוטומציה לעסק?",
          text: "**אוטומציה לעסק** היא פעולה שקורית לבד כשמשהו קורה: נכנס ליד, הסתיימה שיחה או נקבעה פגישה. בבוטיפון האוטומציות בנויות בתוך המרכזייה וה-CRM, ולכן הן יכולות להפעיל שיחה של בוט, לשלוח הודעה, לפתוח משימה ולעדכן את כרטיס הלקוח, בלי חיבורים בין מערכות.",
        }}
        blocks={guide}
      />

      <section className="bg-brand-dark py-8">
        <div className="container-site">
          <Link href="/ai-agents" className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center text-[15px] sm:text-base">
            <span className="text-white/80">האוטומציות עובדות יחד עם סוכני ה-AI.</span>
            <span className="inline-flex items-center gap-1 font-bold text-brand-accent hover:text-white transition-colors">
              לסוכני AI לעסק <ArrowLeft className="w-4 h-4" />
            </span>
          </Link>
        </div>
      </section>
    </ProductPage>
  );
}
