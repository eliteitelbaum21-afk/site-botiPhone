import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Bot, CalendarCheck, ContactRound, Headset, Megaphone, MessageCircle, UserRound } from "lucide-react";
import ProductPage from "@/components/ProductPage";
import SeoGuide from "@/components/SeoGuide";
import UnifiedSystemScene from "@/components/home/UnifiedSystemScene";
import type { ContentBlock } from "@/lib/blog";
import { absoluteUrl, withBrand } from "@/lib/site";

const TITLE = "סוכן AI לעסק: עונה לטלפון ולוואטסאפ, קובע פגישות, מחייג ללידים ומעדכן CRM";
const DESCRIPTION =
  "סוכן AI לעסק של בוטיפון: סוכני בינה מלאכותית שעובדים בתוך המרכזייה וה-CRM. עונים לשיחות ולוואטסאפ, קובעים תורים, חוזרים ללידים, מתקשרים בקמפיינים ומסכמים כל שיחה.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/ai-agents" },
  openGraph: { title: withBrand(TITLE), description: DESCRIPTION, url: absoluteUrl("/ai-agents") },
};

const agents = [
  { href: "/voice-bot", icon: Bot, title: "בוט טלפוני", text: "עונה לשיחות הנכנסות בעברית ומבצע פעולות." },
  { href: "/whatsapp-bot", icon: MessageCircle, title: "בוט לוואטסאפ", text: "עונה להודעות, קובע ופותח ליד." },
  { href: "/ai-secretary", icon: Headset, title: "מזכירה AI", text: "מענה טלפוני 24/7, הודעות ופגישות." },
  { href: "/appointments", icon: CalendarCheck, title: "זימון תורים", text: "קובע, מזיז ומזכיר ביומן של העסק." },
  { href: "/leads", icon: ContactRound, title: "ניהול לידים", text: "מתקשר לכל ליד תוך דקה ומסנן." },
  { href: "/campaigns", icon: Megaphone, title: "קמפיינים", text: "מתקשר לאלפי אנשים במקביל." },
  { href: "/ai-assistant", icon: UserRound, title: "עוזר אישי AI", text: "מתאם, מחייג ומזכיר, בשבילך." },
];

const features = [
  { icon: <Bot />, title: "עונה לשיחות", description: "בעברית טבעית, בלי \"הקישו 1\"." },
  { icon: <MessageCircle />, title: "עונה בוואטסאפ", description: "אותו סוכן, אותן הנחיות." },
  { icon: <CalendarCheck />, title: "קובע פגישות", description: "רואה את היומן וקובע." },
  { icon: <ContactRound />, title: "ממלא את ה-CRM", description: "מסכם כל שיחה ומעדכן את הכרטיס." },
  { icon: <Megaphone />, title: "מתקשר החוצה", description: "חוזר ללידים ומריץ קמפיינים." },
  { icon: <Headset />, title: "מעביר לנציג", description: "עם סיכום, כשצריך בן אדם." },
];

const steps = [
  { title: "בוחרים תפקיד", description: "מענה, תורים, לידים או קמפיין. מתחילים מאחד." },
  { title: "כותבים הנחיות", description: "מה הסוכן יודע, מה הוא שואל ומה מותר לו לעשות." },
  { title: "בודקים", description: "מתקשרים, כותבים, מקשיבים ומדייקים." },
  { title: "מרחיבים", description: "מוסיפים סוכנים לתפקידים נוספים, באותה מערכת." },
];

const guide: ContentBlock[] = [
  { type: "h3", text: "מה זה סוכן AI לעסק" },
  {
    type: "p",
    text: "סוכן AI (נקרא גם סוכן בינה מלאכותית) הוא תוכנה שלא רק עונה על שאלות, אלא מבצעת פעולות. הוא מבין מה הלקוח צריך, מחליט מה לעשות, ועושה: קובע פגישה ביומן, פותח ליד, שולח הודעה או מעביר לנציג. סוכני AI לעסק שונים מצ׳אט כללי בכך שהם מחוברים למערכות של העסק ופועלים בתוכן.",
  },
  { type: "h3", text: "סוכני AI שחיים בתוך המערכת" },
  {
    type: "p",
    text: "ברוב השוק סוכן AI הוא מוצר נפרד שצריך לחבר לטלפון, ליומן ול-CRM, וכל חיבור הוא פרויקט. בבוטיפון הסוכנים חיים בתוך המערכת עצמה: המרכזייה, ה-[CRM](/crm), היומן והוואטסאפ הם אותה מערכת. לכן הסוכן רואה את כרטיס הלקוח כשהוא עונה, קובע ביומן האמיתי, וכל שיחה שלו נשמרת, מתומללת ומסוכמת.",
  },
  { type: "h3", text: "מה סוכני AI עושים בעסק" },
  {
    type: "ul",
    items: [
      "**עונים לשיחות נכנסות.** [בוט טלפוני](/voice-bot) או [מזכירה AI](/ai-secretary) שעונים בעברית, תמיד או רק כשאין מענה.",
      "**עונים בוואטסאפ.** [בוט לוואטסאפ](/whatsapp-bot) שעונה להודעות, קובע ופותח ליד.",
      "**קובעים תורים ופגישות.** [מערכת זימון תורים](/appointments) שקובעת, מזיזה ומזכירה.",
      "**מטפלים בלידים.** [ניהול לידים](/leads): הסוכן מתקשר לכל ליד חדש תוך דקה, מסנן ומעביר לנציג.",
      "**מתקשרים החוצה.** [קמפיינים](/campaigns) שבהם הסוכן מתקשר לאלפי אנשים במקביל, מנהל שיחה ומחזיר תוצאות.",
      "**עובדים בשבילכם.** [עוזר אישי AI](/ai-assistant) שמתאם פגישות, מחייג ללקוחות ומזכיר לכם הכול.",
      "**מנתחים שיחות.** אחרי כל שיחה, גם של נציג, ה-AI מסכם וממלא את השדות בכרטיס הלקוח.",
    ],
  },
  { type: "h3", text: "צוות סוכנים במקום סוכן אחד" },
  {
    type: "p",
    text: "סוכן שעושה הכול נוטה להתבלבל. אצל בוטיפון אפשר לבנות צוות: סוכן קבלה שמבין את הפנייה, סוכן תורים שקובע, סוכן שירות שעונה על שאלות. כל אחד מומחה בתפקיד שלו, והם מעבירים את השיחה זה לזה בלי שהלקוח ירגיש.",
  },
  { type: "h3", text: "איך בוחרים סוכן AI לעסק" },
  {
    type: "ol",
    items: [
      "**עברית אמיתית.** הסוכן צריך להבין דיבור חופשי בעברית ולענות בטבעיות.",
      "**חיבור למערכות.** סוכן שלא רואה את היומן והלקוחות יכול רק לדבר, לא לפעול.",
      "**שליטה.** אתם קובעים מה הוא עושה לבד, מה מחכה לאישור ומתי הוא מעביר לבן אדם.",
      "**תיעוד.** כל שיחה מוקלטת, מתומללת ומסוכמת, כדי שתדעו מה נאמר.",
      "**התחלה קטנה.** מתחילים מתרחיש אחד, כמו שיחות שלא נענות, ומרחיבים כשרואים תוצאות.",
    ],
  },
  { type: "h3", text: "סוכן AI וקהל שמרני" },
  {
    type: "p",
    text: "יש קהלים שלא רוצים לשמוע קול מלאכותי. אצל בוטיפון אפשר להפעיל מצב שבו הסוכן מקשיב ומבין, אבל כל מה שהמתקשר שומע הוקלט מראש בקול אמיתי. כך מקבלים את היכולות של AI, בלי קול של מכונה.",
  },
];

const faq = [
  {
    question: "מה זה סוכן AI לעסק?",
    answer:
      "סוכן AI לעסק הוא סוכן בינה מלאכותית שמבצע עבודה בשביל העסק: עונה לשיחות ולוואטסאפ, קובע פגישות, מתקשר ללידים, ממלא את ה-CRM ומעביר לנציג. בשונה מצ׳אט כללי, הוא מחובר למערכות של העסק ופועל בהן.",
  },
  {
    question: "במה סוכן AI שונה מבוט רגיל?",
    answer:
      "בוט רגיל עובד לפי תסריט קבוע ותפריטים. סוכן AI מבין דיבור חופשי, מחליט מה לעשות לפי ההנחיות שקיבל, ומבצע פעולות במערכת, כמו קביעת פגישה או פתיחת ליד.",
  },
  {
    question: "סוכני ה-AI מדברים עברית?",
    answer:
      "כן. הסוכנים מבינים דיבור חופשי בעברית ועונים בעברית טבעית, בטלפון ובוואטסאפ.",
  },
  {
    question: "מה הסוכן יכול לעשות במערכת?",
    answer:
      "לקבוע, להזיז ולבטל פגישות, לפתוח ולעדכן כרטיסי לקוח ולידים, לשלוח הודעות, ליצור משימות ולהעביר שיחות לנציגים. אתם קובעים מה מותר לו.",
  },
  {
    question: "אפשר כמה סוכנים לתפקידים שונים?",
    answer:
      "כן. אפשר לבנות צוות סוכנים, כמו קבלה, תורים ושירות, שמעבירים את השיחה זה לזה.",
  },
  {
    question: "הסוכן יכול להתקשר ללקוחות?",
    answer:
      "כן. הסוכן חוזר ללידים, מאשר תורים ומריץ קמפיינים שבהם הוא מתקשר להרבה אנשים במקביל ומחזיר את התוצאות לכרטיסים.",
  },
  {
    question: "מה קורה כשהסוכן לא יודע לענות?",
    answer:
      "הוא לא ממציא. הוא מעביר לנציג עם סיכום, או רושם את השאלה ומבטיח שיחזרו ללקוח, לפי מה שהגדרתם.",
  },
  {
    question: "איפה רואים מה הסוכן עשה?",
    answer:
      "כל שיחה של הסוכן מוקלטת, מתומללת ומסוכמת בכרטיס הלקוח, וכל פעולה שלו נרשמת במערכת.",
  },
  {
    question: "צריך לדעת לתכנת?",
    answer:
      "לא. כותבים הנחיות בשפה רגילה, ואנחנו בונים איתכם את הסוכן הראשון בהקמה.",
  },
];

export default function AiAgentsPage() {
  return (
    <ProductPage
      href="/ai-agents"
      name="סוכני AI לעסק"
      serviceType="AI agents / סוכן AI לעסק"
      badge="סוכני AI"
      title={
        <>
          סוכן AI לעסק <span className="text-gradient">שחי בתוך המערכת</span>
        </>
      }
      description="עונה לטלפון ולוואטסאפ, קובע פגישות, מחייג ללידים וממלא את ה-CRM. כל הסוכנים במערכת אחת."
      seoDescription={DESCRIPTION}
      points={["בטלפון ובוואטסאפ", "קובע, מחייג ומעדכן", "מחובר ל-CRM וליומן", "צוות סוכנים לפי תפקיד"]}
      visual={
        <div className="mx-auto w-full max-w-[300px] sm:max-w-[400px]">
          <UnifiedSystemScene />
        </div>
      }
      bareVisual
      featuresTitle="מה סוכני ה-AI של בוטיפון עושים"
      features={features}
      stepsTitle="מתחילים מסוכן אחד"
      steps={steps}
      faqTitle="שאלות נפוצות על סוכן AI לעסק"
      faq={faq}
      ctaTitle="רוצים לראות סוכן AI עובד בעסק שלכם?"
      ctaSubtitle="נבחר יחד תרחיש אחד ונראה אותו עובד בהדגמה."
    >
      <section className="section-pad bg-brand-dark">
        <div className="container-site">
          <h2 className="text-[1.6rem] sm:text-4xl font-extrabold tracking-tight text-white mb-8 text-center">
            כל הסוכנים <span className="text-gradient">במערכת אחת</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
            {agents.map((a) => (
              <Link key={a.href} href={a.href} className="card-lux !rounded-2xl p-5 flex items-start gap-4 hover:border-brand-primary/35 transition-colors">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-b from-brand-primary/25 to-brand-primary/5 ring-1 ring-inset ring-brand-primary/30 text-brand-accent">
                  <a.icon className="h-5 w-5" strokeWidth={1.75} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-2 font-bold text-white text-base">
                    {a.title} <ArrowLeft className="h-4 w-4 text-brand-accent" />
                  </span>
                  <span className="mt-1 block text-sm text-white/65 leading-relaxed">{a.text}</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <SeoGuide
        eyebrow="המדריך המלא"
        title={
          <>
            סוכני AI לעסק: <span className="text-gradient">מה הם, מה הם עושים ואיך בוחרים</span>
          </>
        }
        intro="כל מה שכדאי לדעת על סוכן בינה מלאכותית לעסק, בקריאה קצרה אחת."
        answer={{
          label: "מה זה סוכן AI לעסק?",
          text: "**סוכן AI לעסק** הוא סוכן בינה מלאכותית שמבצע עבודה בשביל העסק, לא רק מדבר: עונה לשיחות ולוואטסאפ, קובע פגישות, מתקשר ללידים ומעדכן את ה-CRM. אצל בוטיפון הסוכנים חיים בתוך המרכזייה וה-CRM, ולכן הם רואים את הלקוחות ואת היומן ופועלים בהם ישירות.",
        }}
        blocks={guide}
      />
    </ProductPage>
  );
}
