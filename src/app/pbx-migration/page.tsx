import type { Metadata } from "next";
import { Check, PhoneCall, ShieldCheck, Undo2, Wrench, X } from "lucide-react";
import ProductPage from "@/components/ProductPage";
import { MigrationVisual } from "@/components/ProductVisuals";
import Reveal from "@/components/Reveal";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "החלפת מרכזייה בזק ומרכזיה סנטריקס — מעבר לענן עם אותו מספר",
  description:
    "מעבר ממרכזייה בזק, מרכזיה סנטריקס, מרכזיית פנסוניק ישנה או מרכזיה של 015 למרכזיה בענן: ניוד מספר בזק הקיים, אותן שלוחות ואותו תפריט, בלי השבתה ובלי טכנאי מרכזיות.",
  alternates: { canonical: "/pbx-migration" },
  openGraph: {
    title: "החלפת מרכזייה בזק ומרכזיה סנטריקס | BotiPhone",
    description: "ניוד המספר הקיים, אותן שלוחות ואותו תפריט, בלי השבתה.",
    url: absoluteUrl("/pbx-migration"),
  },
};

const features = [
  { icon: <PhoneCall className="w-6 h-6" />, title: "שומרים על המספר", description: "הלקוחות מתקשרים לאותו מספר כמו תמיד." },
  { icon: <Undo2 className="w-6 h-6" />, title: "אותו מענה שהלקוחות מכירים", description: "אותו תפריט, שלוחות ופתיחים. ומשפרים." },
  { icon: <ShieldCheck className="w-6 h-6" />, title: "בלי השבתה", description: "מקימים ובודקים במקביל, ורק אז מעבירים." },
  { icon: <Wrench className="w-6 h-6" />, title: "בלי ארון ובלי טכנאי", description: "שינויים מהדפדפן, ותמיכה בטלפון." },
];

const steps = [
  { title: "שיחת היכרות", description: "מספרים, שלוחות, תפריט ומי עונה איפה." },
  { title: "מקימים במקביל", description: "בונים ובודקים, בלי לגעת במה שעובד." },
  { title: "מניידים את המספר", description: "ביום המעבר השיחות מגיעות לענן." },
  { title: "ליווי אחרי המעבר", description: "מדריכים את הצוות ונשארים זמינים." },
];

const comparison = [
  { feature: "התקנה", old: "טכנאי, ארון וכבלים", cloud: "בלי חומרה במשרד" },
  { feature: "שינוי הודעה", old: "קריאה לטכנאי", cloud: "לבד מהדפדפן" },
  { feature: "עבודה מהבית", old: "רק מהמשרד", cloud: "נייד, מחשב או טלפון IP" },
  { feature: "הקלטות ודוחות", old: "לרוב אין", cloud: "הקלטה, תמלול ודוחות" },
  { feature: "תקלה בחומרה", old: "הטלפון מושבת", cloud: "אין קופסה שמתקלקלת" },
];

const faq = [
  {
    question: "אפשר לעבור ממרכזייה של בזק ולשמור על המספר?",
    answer:
      "כן. מספר טלפון בישראל אפשר לנייד בין ספקים. מגישים בקשת ניוד, ובסיומה השיחות למספר הקיים מגיעות למרכזיה בענן. הלקוחות לא מרגישים שום שינוי.",
  },
  {
    question: "כמה זמן לוקח המעבר?",
    answer:
      "את המרכזייה בענן מקימים בדרך כלל תוך ימים. זמן הניוד עצמו תלוי בתהליך מול הספק הקודם. עד שהניוד מסתיים, המרכזייה הישנה ממשיכה לעבוד.",
  },
  {
    question: "מה עושים עם הטלפונים במשרד?",
    answer:
      "טלפוני IP אפשר בדרך כלל לחבר למרכזייה החדשה. טלפונים אנלוגיים ישנים לא מתחברים ישירות, ואז אפשר לענות מהנייד, מהמחשב או מטלפון IP חדש.",
  },
  {
    question: "אנחנו רגילים למרכזייה פשוטה. זה לא מסובך מדי?",
    answer:
      "לא. אפשר להתחיל בדיוק עם מה שהיה לכם: פתיח, תפריט, שלוחות ונציגים. היכולות המתקדמות, כמו AI וקמפיינים, נשארות כבויות עד שתרצו אותן.",
  },
  {
    question: "עובדים גם עם מעבר מ-015, סנטריקס או ספקים אחרים?",
    answer:
      "כן. התהליך דומה לכל ספק: ממפים את מה שיש, מקימים במקביל ומניידים את המספרים.",
  },
];

export default function PbxMigrationPage() {
  return (
    <ProductPage
      href="/pbx-migration"
      name="מעבר ממרכזייה ישנה למרכזיה בענן"
      serviceType="PBX Migration / ניוד מרכזייה"
      badge="מעבר מרכזייה"
      title={
        <>
          מרכזייה בזק או סנטריקס? <span className="text-gradient">עוברים לענן ושומרים על אותו מספר</span>
        </>
      }
      description="מקימים במקביל, מניידים את המספר, וזהו. בלי השבתה ובלי טכנאי."
      seoDescription="מעבר ממרכזייה בזק או מרכזיה סנטריקס למרכזיה בענן: ניוד המספר הקיים, אותן שלוחות ואותו תפריט, בלי השבתה ובלי טכנאי."
      points={["אותו מספר", "אותו תפריט ושלוחות", "בלי השבתה", "בלי ארון תקשורת"]}
      visual={<MigrationVisual />}
      featuresTitle="מעבר שקט, בלי הפתעות"
      features={features}
      stepsTitle="ככה עובר המעבר"
      steps={steps}
      faqTitle="שאלות נפוצות על מעבר מרכזייה"
      faq={faq}
      ctaTitle="רוצים לבדוק מעבר?"
      ctaSubtitle="ספרו לנו מה יש לכם היום, ונבנה איתכם את המעבר."
    >
      <section className="section-pad bg-brand-deep">
        <div className="container-site max-w-5xl">
          <Reveal>
            <h2 className="text-[1.75rem] leading-[1.15] sm:text-4xl font-extrabold tracking-tight text-center mb-10">מרכזייה ישנה מול מרכזיה בענן</h2>
          </Reveal>
          <div className="grid gap-4 md:grid-cols-2">
            <Reveal>
              <div className="card-lux opacity-70 p-5 sm:p-7 h-full">
                <h3 className="font-bold text-white/80 mb-4">מרכזייה ישנה</h3>
                <ul className="space-y-3">
                  {comparison.map((row) => (
                    <li key={row.feature} className="flex items-start gap-2.5 text-[15px]">
                      <X className="w-4 h-4 text-red-400 mt-1 shrink-0" />
                      <span><b className="text-white/80 font-semibold">{row.feature}:</b> <span className="text-white/60">{row.old}</span></span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={0.05}>
              <div className="card-lux ring-1 ring-brand-primary/40 p-5 sm:p-7 h-full">
                <h3 className="font-bold mb-4"><span className="text-gradient">מרכזיה בענן BotiPhone</span></h3>
                <ul className="space-y-3">
                  {comparison.map((row) => (
                    <li key={row.feature} className="flex items-start gap-2.5 text-[15px]">
                      <Check className="w-4 h-4 text-emerald-400 mt-1 shrink-0" />
                      <span><b className="text-white font-semibold">{row.feature}:</b> <span className="text-white/75">{row.cloud}</span></span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
          <p className="text-xs text-white/50 mt-5 text-center">שמות הספקים מוזכרים לצורך תיאור המעבר בלבד. BotiPhone אינה קשורה אליהם.</p>
        </div>
      </section>
    </ProductPage>
  );
}
