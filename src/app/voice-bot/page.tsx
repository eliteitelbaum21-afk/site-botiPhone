import type { Metadata } from "next";
import BotTalkScene from "@/components/scenes/BotTalkScene";
import Link from "next/link";
import { ArrowLeft, CalendarCheck, ClipboardList, Languages, Mic, Network, Users, Workflow } from "lucide-react";
import ProductPage from "@/components/ProductPage";
import DemoSection from "@/components/DemoSection";
import Reveal from "@/components/Reveal";
import StepsRail from "@/components/blocks/StepsRail";
import SectionHead from "@/components/blocks/SectionHead";
import { absoluteUrl } from "@/lib/site";

const TITLE = "סוכן AI טלפוני לעסק — בוט קולי בעברית";
const DESCRIPTION =
  "סוכן AI ובוט בעברית שעונה לטלפון של העסק: מבין דיבור חופשי, קובע תורים, אוסף פרטים ומעביר לנציג עם סיכום. מזכירה וירטואלית בתוך המרכזייה וה-CRM.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/voice-bot" },
  openGraph: { title: `${TITLE} | BotiPhone`, description: DESCRIPTION, url: absoluteUrl("/voice-bot") },
};

const capabilities = [
  { icon: <Languages />, title: "מבין עברית חופשית", description: "המתקשר מדבר רגיל, והבוט מבין מה הוא צריך." },
  { icon: <CalendarCheck />, title: "קובע תורים ביומן", description: "מציע מועדים פנויים וקובע. בלי נציג." },
  { icon: <ClipboardList />, title: "אוסף פרטים ופותח ליד", description: "שואל את שאלות הסינון שלכם ושומר בכרטיס." },
  { icon: <Network />, title: "מעביר לנציג עם סיכום", description: "הנציג יודע מה נאמר לפני שהוא עונה." },
  { icon: <Workflow />, title: "צוות בוטים שמעבירים זה לזה", description: "בוט לקבלה, בוט לתורים, בוט לשירות." },
  { icon: <Users />, title: "חי בתוך ה-CRM", description: "רואה את הכרטיס, היומן והמשימות." },
];

const flow = [
  { title: "הלקוח מתקשר", description: "עונה כשאין מענה, או תמיד." },
  { title: "הבוט מנהל שיחה", description: "שואל, מקשיב ומבין." },
  { title: "מתבצעת פעולה", description: "תור ביומן, ליד או תשובה." },
  { title: "עובר לנציג", description: "כשצריך, עם סיכום." },
];

const faq = [
  {
    question: "הבוט באמת מבין עברית חופשית?",
    answer:
      "כן. הבוט משלב זיהוי דיבור עם מודל AI שמבין מה המתקשר רוצה, גם כשהוא מנסח את זה בדרך משלו, ומחליט לאן להמשיך בשיחה.",
  },
  {
    question: "מה קורה כשהבוט לא יודע לענות?",
    answer:
      "הבוט מעביר את השיחה לנציג יחד עם סיכום של מה שנאמר עד עכשיו, כך שהנציג לא מתחיל מאפס. אפשר גם לקבוע שהוא ישאיר משימת חזרה.",
  },
  {
    question: "אפשר להתאים את התסריט לעסק שלי?",
    answer: "כן. בונים איתכם את מסלול השיחה: פתיחה, שאלות, ניתובים וסיום. אפשר לעדכן אותו בכל שלב.",
  },
  {
    question: "אפשר בוט בלי קול מלאכותי?",
    answer:
      "כן. במצב \"משפטים מוקלטים בלבד\" ה-AI רק מבין את המתקשר ובוחר מה להשמיע, וכל מה שהמתקשר שומע הוקלט מראש בקול אמיתי. מחוץ לתסריט קובעים מה קורה, למשל העברה לנציג.",
  },
  {
    question: "הבוט עובד עם המערכות שלי?",
    answer: "הבוט חי בתוך ה-CRM של בוטיפון: יומן, כרטיסים ומשימות. אפשר גם לבדוק נתון בשרת שלכם באמצע שיחה, בחיבור שבונים בהקמה.",
  },
];

export default function VoiceBotPage() {
  return (
    <ProductPage
      href="/voice-bot"
      name="סוכן AI טלפוני"
      serviceType="AI Voice Agent / בוט קולי"
      badge="סוכן AI"
      title={
        <>
          סוכן AI טלפוני <span className="text-gradient">שעונה בעברית</span>
        </>
      }
      description="עונה כשאין מענה או תמיד, אוסף פרטים, קובע תורים ומעביר לנציג עם סיכום."
      seoDescription={DESCRIPTION}
      points={["מבין עברית חופשית", "קובע תורים ביומן", "מעביר לנציג עם סיכום", "גם משפטים מוקלטים בלבד"]}
      visual={<BotTalkScene />}
      bareVisual
      afterHero={
        <>
          <DemoSection page="/voice-bot" id="demo" />
          <section className="section-pad bg-brand-dark">
            <div className="container-site">
              <SectionHead title="ככה נראית שיחה עם הבוט" />
              <StepsRail steps={flow} />
            </div>
          </section>
        </>
      }
      featuresTitle="מה הבוט יודע לעשות"
      features={capabilities}
      faqTitle="שאלות נפוצות על סוכן AI טלפוני"
      faq={faq}
      ctaTitle="רוצים לשמוע איך זה נשמע אצלכם?"
      ctaSubtitle="ספרו לנו מה שואלים אתכם בטלפון, ונבנה איתכם את הבוט הראשון."
    >
      <section className="py-14 sm:py-20 bg-brand-deep">
        <div className="container-site max-w-4xl">
          <Reveal>
            <div className="card-lux ring-1 ring-brand-primary/40 p-6 sm:p-9 flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-primary/15 text-brand-accent">
                <Mic className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <h2 className="text-xl sm:text-3xl font-extrabold tracking-tight text-white mb-2">משפטים מוקלטים בלבד</h2>
                <p className="text-base sm:text-lg text-white/75 leading-relaxed">ה-AI רק מבין. כל מה שהלקוח שומע הוקלט בקול אמיתי.</p>
                <Link href="/blog/phone-bot-for-business" className="mt-4 inline-flex items-center gap-2 font-bold text-brand-accent hover:text-white transition-colors">
                  למדריך: בוט טלפוני לעסק <ArrowLeft className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </ProductPage>
  );
}
