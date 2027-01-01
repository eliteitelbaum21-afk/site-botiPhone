import type { Metadata } from "next";
import RingAllScene from "@/components/scenes/RingAllScene";
import Link from "next/link";
import { ArrowLeft, Bot, ContactRound, Database, Headphones, ListTree, Mic, Network, PhoneCall, Plug, Smartphone } from "lucide-react";
import ProductPage from "@/components/ProductPage";
import SeoGuide from "@/components/SeoGuide";
import type { ContentBlock } from "@/lib/blog";
import Reveal from "@/components/Reveal";
import { absoluteUrl, withBrand } from "@/lib/site";

const TITLE = "מרכזייה וירטואלית לעסק: מרכזיה בענן עם המספר הקיים";
const DESCRIPTION =
  "מרכזייה וירטואלית (מרכזיה בענן) לעסק: שלוחות, מענה קולי, נציגים והקלטות. עונים מהמשרד, מהמחשב או מהנייד. בלי חומרה, עם ניוד המספר הקיים.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/cloud-pbx" },
  openGraph: { title: withBrand(TITLE), description: DESCRIPTION, url: absoluteUrl("/cloud-pbx") },
};

const features = [
  { icon: <Network />, title: "שלוחות וניתוב", description: "שלוחות אישיות, קבוצות וניתוב לפי שעות." },
  { icon: <ListTree />, title: "IVR ותפריט קולי", description: "\"לשירות הקש 1\", פתיחים מטקסט." },
  { icon: <Headphones />, title: "נציגים ותור", description: "חיוג לצוות, תור המתנה וסטטוס חי." },
  { icon: <Mic />, title: "הקלטה ותמלול", description: "כל שיחה מוקלטת, מתומללת ומסוכמת." },
  { icon: <Smartphone />, title: "עונים מכל מקום", description: "שולחני, דפדפן או נייד. אותו מספר." },
  { icon: <PhoneCall />, title: "ניוד מספר", description: "שומרים על המספר הקיים של העסק." },
];

const guide: ContentBlock[] = [
  { type: "h3", text: "מה מרכזייה לעסק עושה בפועל" },
  {
    type: "p",
    text: "מרכזיה טלפונית היא המערכת שמקבלת את כל השיחות של העסק ומחליטה מה קורה עם כל שיחה: למי היא מצלצלת, מה המתקשר שומע, ומה קורה כשאף אחד לא עונה. במרכזייה וירטואלית כל זה מוגדר מהדפדפן, בלי ארון תקשורת במשרד. אלה היכולות שעסק משתמש בהן כל יום:",
  },
  {
    type: "ul",
    items: [
      "**שלוחות.** לכל עובד שלוחה משלו, עם מספר פנימי קצר. אפשר להעביר שיחה בין עובדים, להתקשר בין שלוחות בחינם ולראות מי פנוי.",
      "**ניתוב שיחות.** קובעים מה קורה בכל שעה: בשעות הפעילות השיחה מצלצלת לצוות, בהפסקה היא עוברת לתורן, ואחרי סגירה המתקשר שומע הודעה ויכול להשאיר הודעה קולית.",
      "**תפריט קולי (IVR).** \"למכירות הקישו 1, לשירות הקישו 2\". כל בחירה מגיעה לאדם או לקבוצה הנכונים. את הפתיחים אפשר להקליט או לכתוב כטקסט ולהשמיע בקול.",
      "**קבוצות ותור המתנה.** שיחה יכולה לצלצל אצל כמה נציגים יחד או לפי הסדר. כשכולם עסוקים המתקשר ממתין בתור עם מוזיקה והודעות, במקום לשמוע צליל תפוס.",
      "**הקלטה ותמלול.** כל שיחה נשמרת ומתומללת, ואפשר לחפש בה כמו בצ׳אט. כך יודעים מה הובטח ללקוח, בלי לסמוך על הזיכרון. פרטים בדף [הקלטת שיחות](/call-recording).",
      "**עבודה מהנייד ומהבית.** עונים מאפליקציה בנייד, מהמחשב או מטלפון שולחני, וכולם יוצאים עם המספר של העסק. עובד שעובד מהבית נראה ללקוח בדיוק כמו עובד במשרד.",
      "**דוחות.** כמה שיחות נכנסו, כמה נענו, כמה זמן חיכו בתור ואילו שיחות עדיין מחכות לחזרה.",
    ],
  },
  { type: "h3", text: "מרכזייה וירטואלית מול מרכזייה פיזית" },
  {
    type: "p",
    text: "מרכזייה פיזית יושבת במשרד: קופסה עם כרטיסים, קווים וחיווט לכל טלפון. כל שינוי דורש טכנאי, והיא עובדת רק בתוך המשרד. מרכזיה וירטואלית, שנקראת גם מרכזיה בענן או מרכזיית IP, רצה בשרתים מאובטחים ומתחברת דרך האינטרנט.",
  },
  {
    type: "table",
    head: ["", "מרכזייה פיזית", "מרכזייה וירטואלית"],
    rows: [
      ["ציוד במשרד", "ארון, כרטיסים וחיווט", "אין. רק חיבור אינטרנט"],
      ["שינוי בהגדרות", "טכנאי מגיע", "מהדפדפן, תוך דקות"],
      ["הוספת עובד", "קו וטלפון חדשים", "שלוחה חדשה במערכת"],
      ["עבודה מהבית", "בדרך כלל לא", "מהנייד או מהמחשב"],
      ["הקלטה ותמלול", "ציוד נוסף, אם בכלל", "כלול במערכת"],
      ["תקלה במשרד", "השיחות נופלות", "מנתבים לנייד ממשיכים לעבוד"],
    ],
  },
  {
    type: "p",
    text: "רוצים לקרוא לעומק? יש לנו מדריך שמשווה [מרכזייה וירטואלית ומרכזייה פיזית](/blog/virtual-vs-physical-pbx).",
  },
  { type: "h3", text: "למי מרכזייה בענן מתאימה" },
  {
    type: "ul",
    items: [
      "**עסק קטן, בערך 2 עד 20 עובדים,** שרוצה שהשיחות יגיעו לאדם הנכון ושאף לקוח לא ייפול בין הכיסאות.",
      "**עסק שהעובדים שלו בשטח או בבית:** מתווכים, טכנאים, יועצים ונציגי מכירות שעונים מהנייד עם המספר של העסק.",
      "**עסק עם מרכזייה ישנה** שכל שינוי בה הוא סיפור, או שהחוזה שלה מסתיים.",
      "**עסק שגדל:** מוסיפים שלוחה, קבוצה או תפריט בלי לשנות שום דבר במשרד.",
    ],
  },
  { type: "h3", text: "איך עוברים עם המספר הקיים" },
  {
    type: "ol",
    items: [
      "**ממפים את מה שיש היום.** מספרים, שלוחות, מה המתקשר שומע ומי עונה מתי.",
      "**מקימים את המרכזייה החדשה במקביל.** הישנה ממשיכה לעבוד, ואתם בודקים את החדשה בשקט.",
      "**מניידים את המספר.** בסיום הניוד השיחות למספר הקיים מגיעות למרכזייה החדשה, והלקוחות לא מרגישים שום שינוי.",
      "**מכבים את הישנה.** רק כשהכול עובד.",
    ],
  },
  {
    type: "p",
    text: "כל הפרטים על המעבר עצמו, כולל מעבר ממרכזייה של בזק, בדף [מעבר ממרכזייה ישנה](/pbx-migration).",
  },
  { type: "h3", text: "ומה מעבר למרכזייה" },
  {
    type: "p",
    text: "בבוטיפון המרכזייה היא חלק ממערכת אחת. כשמתקשר לקוח מוכר, הכרטיס שלו קופץ על המסך. כל שיחה נכנסת לכרטיס ב-[CRM](/crm). ואם תרצו, [בוט טלפוני](/voice-bot) עונה כשכולם עסוקים. אפשר להתחיל רק עם המרכזייה ולהוסיף את השאר כשתרצו.",
  },
];

const faq = [
  {
    question: "מה זה מרכזיה בענן?",
    answer:
      "מרכזיה בענן (מרכזייה וירטואלית) עושה את כל מה שמרכזייה רגילה עושה: שלוחות, תפריט קולי, נציגים, תורים והקלטות. ההבדל הוא שהיא רצה בשרתים מאובטחים ולא בארון במשרד, ומנהלים אותה מהדפדפן.",
  },
  {
    question: "אפשר לשמור על המספרים הקיימים של העסק?",
    answer:
      "כן. מניידים את המספרים הקיימים, גם מבזק, אל המרכזייה בענן. הלקוחות ממשיכים להתקשר לאותו מספר, והמרכזייה הישנה עובדת עד שהניוד מסתיים.",
  },
  {
    question: "מה צריך כדי להתחיל?",
    answer:
      "חיבור אינטרנט. עונים מאפליקציה בנייד, מהדפדפן או מטלפון IP שולחני. בלי ארון תקשורת ובלי טכנאי.",
  },
  {
    question: "כמה זמן לוקח לעבור למרכזיה בענן?",
    answer:
      "את המרכזייה עצמה מקימים בדרך כלל תוך ימים. זמן ניוד המספר תלוי בתהליך מול הספק הקודם, ועד שהוא מסתיים המרכזייה הישנה ממשיכה לעבוד, כך שהעסק לא נשאר בלי טלפון.",
  },
  {
    question: "צריך לקנות ציוד?",
    answer:
      "לא חייבים. אפשר לענות מאפליקציה בנייד או מהמחשב. מי שרוצה טלפון על השולחן יכול לחבר טלפון IP, ולרוב גם את טלפוני ה-IP הקיימים.",
  },
  {
    question: "אפשר לענות לשיחות של העסק מהנייד?",
    answer:
      "כן. האפליקציה מצלצלת כמו שלוחה רגילה, ושיחה יוצאת מהנייד מופיעה אצל הלקוח עם המספר של העסק ולא עם המספר הפרטי שלכם.",
  },
  {
    question: "מה ההבדל בין מרכזיה וירטואלית למרכזיית IP?",
    answer:
      "בפועל אלה שני שמות לאותו דבר: מרכזייה שעובדת דרך האינטרנט ולא דרך קווי טלפון רגילים. \"מרכזיה בענן\" ו\"מרכזייה וירטואלית\" מדגישים שהיא לא יושבת במשרד, ו\"מרכזיית IP\" מדגיש את הטכנולוגיה.",
  },
  {
    question: "מה קורה אם האינטרנט במשרד נופל?",
    answer:
      "המרכזייה עצמה ממשיכה לעבוד, כי היא לא במשרד. אפשר להעביר את השיחות לנייד ולהמשיך לענות עד שהאינטרנט חוזר.",
  },
  {
    question: "אפשר להקליט את כל השיחות?",
    answer:
      "כן. אפשר להקליט את כל השיחות או רק חלק מהן, וכל הקלטה מתומללת. לפני שמפעילים הקלטה כדאי להכיר מה החוק מחייב, וכתבנו על זה בדף הקלטת השיחות.",
  },
  {
    question: "אפשר לחבר את המרכזייה למערכת שלנו?",
    answer:
      "כן. באמצע שיחה המרכזייה יכולה לבדוק נתון בשרת שלכם, כמו סטטוס הזמנה, ולהשמיע תשובה או לנתב לפיו. יש גם API ל-CRM. את החיבור בונים יחד בהקמה.",
  },
];

export default function CloudPbxPage() {
  return (
    <ProductPage
      href="/cloud-pbx"
      name="מרכזיה בענן לעסק"
      serviceType="Cloud PBX / מרכזייה וירטואלית"
      badge="מרכזיה בענן"
      title={
        <>
          מרכזיה בענן לעסק. <span className="text-gradient">עם המספר שלכם.</span>
        </>
      }
      description="שלוחות, תפריט קולי, נציגים והקלטות. עונים מהשולחן, מהדפדפן או מהנייד."
      seoDescription={DESCRIPTION}
      points={["שומרים על המספר", "בלי חומרה ובלי טכנאי", "עונים מכל מקום", "כרטיס לקוח קופץ בשיחה"]}
      visual={<RingAllScene />}
      bareVisual
      featuresTitle="כל מה שמרכזייה לעסק צריכה"
      features={features}
      faqTitle="שאלות נפוצות על מרכזיה בענן"
      faq={faq}
      ctaTitle="רוצים מרכזייה שעובדת מכל מקום?"
      ctaSubtitle="מקימים איתכם, בודקים, ומניידים את המספר כשהכול מוכן."
    >
      <SeoGuide
        eyebrow="המדריך המלא"
        title={
          <>
            מרכזייה לעסק: <span className="text-gradient">מה מרכזיה בענן נותנת ולמי היא מתאימה</span>
          </>
        }
        intro="כל מה שכדאי לדעת על מרכזיה וירטואלית לפני שבוחרים, בקריאה קצרה אחת."
        answer={{
          label: "מה זה מרכזיה בענן?",
          text: "**מרכזיה בענן** (מרכזייה וירטואלית, או מרכזיית IP) היא מרכזיה טלפונית לעסק שרצה בשרתים מאובטחים במקום בארון במשרד. היא עושה כל מה שמרכזייה רגילה עושה: שלוחות, תפריט קולי, ניתוב שיחות, תור המתנה והקלטות. מנהלים אותה מהדפדפן, ועונים לשיחות מהמשרד, מהבית או מהנייד, תמיד עם המספר של העסק.",
        }}
        blocks={guide}
      />

      {/* API (merged from the old /api-integrations page) */}
      <section id="api" className="section-pad bg-brand-dark scroll-mt-24">
        <div className="container-site grid lg:grid-cols-2 gap-10 items-center">
          <Reveal>
            <div>
              <p className="eyebrow mb-4">API וחיבורים</p>
              <h2 className="text-[1.75rem] leading-[1.15] sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
                מתחבר <span className="text-gradient">למערכות שלכם</span>
              </h2>
              <p className="mt-4 text-base sm:text-lg text-white/70 leading-relaxed max-w-xl">
                בודקים במערכת שלכם באמצע שיחה: הזמנה, יתרה, תור.
              </p>
            </div>
          </Reveal>
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            {[
              { icon: Database, title: "בדיקה באמצע שיחה", text: "המתקשר מקיש מספר, המערכת בודקת ועונה." },
              { icon: Plug, title: "API ציבורי ל-CRM", text: "לקוחות, לידים ושיחות, מכל מערכת." },
            ].map((c, i) => (
              <Reveal key={c.title} delay={i * 0.05} className="h-full">
                <div className="card-lux h-full p-4 sm:p-6">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-b from-brand-primary/25 to-brand-primary/5 ring-1 ring-inset ring-brand-primary/30 text-brand-accent mb-3">
                    <c.icon className="h-5 w-5" strokeWidth={1.75} />
                  </div>
                  <h3 className="text-[15px] sm:text-lg font-bold text-white leading-snug">{c.title}</h3>
                  <p className="mt-1.5 text-[13px] sm:text-[15px] text-white/60 leading-relaxed">{c.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* More in the same system */}
      <section className="py-14 sm:py-20 bg-brand-deep">
        <div className="container-site">
          <Reveal>
            <h2 className="text-[1.5rem] sm:text-3xl font-extrabold tracking-tight mb-6">
              ורוצים יותר? <span className="text-gradient">CRM ובוט באותה מערכת</span>
            </h2>
          </Reveal>
          <div className="grid grid-cols-2 gap-3 sm:gap-4 max-w-3xl">
            {[
              { href: "/crm", icon: ContactRound, label: "CRM שממלא את עצמו" },
              { href: "/voice-bot", icon: Bot, label: "סוכן AI שעונה בעברית" },
            ].map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="card-lux !rounded-xl p-4 flex items-center gap-3 hover:border-brand-primary/35 transition-colors"
              >
                <l.icon className="h-5 w-5 text-brand-accent shrink-0" />
                <span className="font-bold text-white text-[15px] leading-snug flex-1 min-w-0">{l.label}</span>
                <ArrowLeft className="h-4 w-4 text-brand-accent shrink-0 hidden sm:block" />
              </Link>
            ))}
          </div>
          <Link href="/blog/cloud-pbx-guide" className="mt-6 inline-flex items-center gap-2 text-brand-accent hover:text-white transition-colors font-medium">
            למדריך המלא: מרכזיה בענן לעסק <ArrowLeft className="w-4 h-4" />
          </Link>
          <Link href="/phone-system" className="mt-3 flex w-fit items-center gap-2 text-brand-accent hover:text-white transition-colors font-medium">
            צריכים זיהוי דיבור בעברית וחיבורי API? למערכת טלפונית חכמה <ArrowLeft className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </ProductPage>
  );
}
