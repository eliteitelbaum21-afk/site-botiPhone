import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  Building2,
  CalendarCheck,
  ClipboardList,
  Headphones,
  Languages,
  Mic,
  Network,
  PhoneCall,
  PhoneOutgoing,
  Scale,
  ShieldCheck,
  Stethoscope,
  Users,
  Workflow,
  Wrench,
} from "lucide-react";
import VoiceBotCharacter from "@/components/scenes/VoiceBotCharacter";
import ProductPage from "@/components/ProductPage";
import DemoSection from "@/components/DemoSection";
import Reveal from "@/components/Reveal";
import StepsRail from "@/components/blocks/StepsRail";
import SectionHead from "@/components/blocks/SectionHead";
import { absoluteUrl, site, withBrand } from "@/lib/site";

const TITLE = "מענה טלפוני AI לעסק: בוט שעונה לשיחות, קובע פגישות ומעדכן CRM";
const DESCRIPTION =
  "מענה טלפוני לעסק עם AI: בוט שעונה לשיחות של העסק בעברית, קובע פגישות ביומן, פותח ליד ב-CRM ומעביר לנציג עם סיכום. האזינו ל-10 שיחות לדוגמה.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/voice-bot" },
  openGraph: { title: withBrand(TITLE), description: DESCRIPTION, url: absoluteUrl("/voice-bot") },
};

const capabilities = [
  {
    icon: <Languages />,
    title: "מבין עברית חופשית",
    description: "המתקשר מדבר כמו שהוא מדבר עם בן אדם, בלי \"הקש 1\". הבוט מבין מה הוא צריך גם כשהוא מנסח את זה בדרך שלו, ומחליט לאן להמשיך.",
  },
  {
    icon: <CalendarCheck />,
    title: "קובע תורים ופגישות ביומן",
    description: "הבוט רואה את היומן במערכת, מציע מועדים פנויים וקובע. התור נכנס ליומן של העובד הנכון, בלי שאף אחד הרים טלפון.",
  },
  {
    icon: <ClipboardList />,
    title: "אוסף פרטים ופותח ליד",
    description: "שואל את שאלות הסינון שלכם: תקציב, עיר, סוג הבעיה, דחיפות. כל תשובה נשמרת בכרטיס הלקוח ב-CRM, מוכנה לנציג.",
  },
  {
    icon: <Network />,
    title: "מעביר לנציג עם סיכום",
    description: "כשצריך בן אדם, הבוט מעביר את השיחה יחד עם סיכום של מה שנאמר. הנציג עונה כשהוא כבר יודע במה מדובר, והלקוח לא חוזר על עצמו.",
  },
  {
    icon: <PhoneCall />,
    title: "עונה כשאין מענה, או תמיד",
    description: "אתם בוחרים: הבוט עונה רק כשכולם עסוקים ואחרי שעות הפעילות, או שהוא הקו הראשון לכל שיחה ומעביר הלאה.",
  },
  {
    icon: <Workflow />,
    title: "צוות בוטים שמעבירים זה לזה",
    description: "בוט קבלה שמבין את הפנייה, בוט תורים שקובע, בוט שירות שעונה על שאלות. כל אחד מומחה בתפקיד שלו.",
  },
];

const flow = [
  { title: "הלקוח מתקשר", description: "הבוט עונה תוך שנייה, בעברית." },
  { title: "שיחה אמיתית", description: "שואל, מקשיב ומבין מה צריך." },
  { title: "פעולה במערכת", description: "תור ביומן, ליד ב-CRM או תשובה." },
  { title: "נציג, אם צריך", description: "מקבל את השיחה עם סיכום." },
];

const industries = [
  {
    href: "/voice-bot/real-estate",
    icon: <Building2 className="w-6 h-6" />,
    title: "מתווכי נדל\"ן",
    text: "אתם בצפייה והטלפון מצלצל על מודעה. הבוט שואל על תקציב, מטרה ומשכנתא, פותח ליד וקובע צפייה ביומן.",
  },
  {
    href: "/voice-bot/law-firm",
    icon: <Scale className="w-6 h-6" />,
    title: "משרדי עורכי דין",
    text: "סינון פנייה לפי תחום, שאלות ראשונות והעברה לעורך הדין הנכון עם סיכום. בלי ייעוץ, רק קבלה מסודרת.",
  },
  {
    href: "/voice-bot/clinic",
    icon: <Stethoscope className="w-6 h-6" />,
    title: "מרפאות וקליניקות",
    text: "המזכירה עם מטופל והקו מצלצל. הבוט מציע מועדים פנויים וקובע תור, והכרטיס מתעדכן.",
  },
];

const compare = [
  { topic: "איך המתקשר מדבר", ivr: "לוחץ על מקשים לפי תפריט", bot: "מדבר חופשי, במילים שלו" },
  { topic: "מה קורה בסוף", ivr: "מגיע לשלוחה או לתא קולי", bot: "תור ביומן, ליד ב-CRM או תשובה" },
  { topic: "העברה לנציג", ivr: "הנציג מתחיל מאפס", bot: "הנציג מקבל סיכום של השיחה" },
  { topic: "אחרי שעות הפעילות", ivr: "\"השאירו הודעה\"", bot: "מטפל בפנייה עד הסוף" },
  { topic: "שינוי תסריט", ivr: "בונים עץ תפריטים מחדש", bot: "מעדכנים הנחיות ומשפטים" },
];

const start = [
  { title: "בוחרים תרחיש אחד", description: "השיחה שהכי כואב לפספס." },
  { title: "בונים תסריט יחד", description: "פתיחה, שאלות, פעולות וסיום." },
  { title: "בודקים", description: "מתקשרים, מקשיבים ומדייקים." },
  { title: "עולים לאוויר", description: "ומרחיבים לתרחיש הבא." },
];

const moreReading = [
  { href: "/blog/recorded-voice-phone-bot", title: "בוט טלפוני בקול אנושי" },
  { href: "/blog/ai-phone-answering", title: "מענה טלפוני AI לעסק" },
  { href: "/blog/outbound-voice-bot", title: "בוט שיחות יוצאות" },
  { href: "/blog/phone-bot-for-business", title: "IVR או בוט קולי?" },
  { href: "/blog/ai-virtual-receptionist-vs-answering-service", title: "מזכירה וירטואלית AI או מוקד אנושי?" },
  { href: "/blog/how-to-choose-hebrew-voice-bot", title: "איך בוחרים בוט טלפוני בעברית" },
];

const faq = [
  {
    question: "מה זה בוט AI לעסק?",
    answer:
      "בוט AI לעסק (נקרא גם בוט טלפוני, בוט קולי או סוכן קולי) הוא נציג דיגיטלי שעונה לטלפון של העסק, מנהל שיחה בדיבור חופשי ומבצע פעולות: קובע תור, פותח ליד או מעביר לנציג. בשונה ממענה קולי רגיל, המתקשר לא לוחץ על מקשים, הוא פשוט מדבר.",
  },
  {
    question: "מה ההבדל בין בוט טלפוני ל-ChatGPT?",
    answer:
      "ChatGPT, Gemini ו-Claude הם צ'אטים כלליים שאתם כותבים להם בעצמכם. בוט טלפוני עונה לשיחות של העסק שלכם: הוא מדבר עם הלקוחות בטלפון, בקול ובעברית, ומחובר למערכות של העסק. הוא קובע פגישות ביומן, פותח ליד ב-CRM ומעביר לנציג עם סיכום. מאחורי הקלעים הוא עובד עם מודלי AI מאותו סוג, אבל התפקיד שלו הוא לטפל בלקוחות של העסק.",
  },
  {
    question: "הבוט באמת מבין עברית חופשית?",
    answer:
      "כן. הבוט משלב זיהוי דיבור בעברית עם מודל AI שמבין מה המתקשר רוצה, גם כשהוא מנסח את זה בדרך משלו, ומחליט לאן להמשיך בשיחה.",
  },
  {
    question: "אפשר שהבוט יענה רק כשאין מענה?",
    answer:
      "כן. אפשר להגדיר שהשיחה מצלצלת קודם אצל העובדים, ורק אם אף אחד לא עונה, או מחוץ לשעות הפעילות, הבוט נכנס. אפשר גם שהוא יהיה הקו הראשון לכל שיחה.",
  },
  {
    question: "איך הבוט יודע מה פנוי ביומן?",
    answer:
      "היומן נמצא בתוך המערכת של בוטיפון. הבוט רואה את המועדים הפנויים של העובד הרלוונטי, מציע אותם למתקשר וקובע את מה שנבחר.",
  },
  {
    question: "מה קורה כשהבוט לא יודע לענות?",
    answer:
      "הבוט מעביר את השיחה לנציג יחד עם סיכום של מה שנאמר עד עכשיו, כך שהנציג לא מתחיל מאפס. אם אין נציג פנוי, אפשר לקבוע שהוא ישאיר משימת חזרה.",
  },
  {
    question: "אפשר בוט בלי קול מלאכותי?",
    answer:
      "כן. במצב \"משפטים מוקלטים בלבד\" ה-AI רק מבין את המתקשר ובוחר איזו הקלטה להשמיע. כל מה שהמתקשר שומע הוקלט מראש בקול אמיתי. מחוץ לתסריט קובעים מה קורה, למשל העברה לנציג.",
  },
  {
    question: "הבוט יכול גם להתקשר ללקוחות?",
    answer:
      "כן. הבוט מתקשר לרשימת לידים, מנהל שיחה קצרה וקובע פגישות ביומן דרך \"חדרי תיאום\". כך ליד שהשאיר פרטים מקבל שיחה מהר, גם כשאין נציג פנוי.",
  },
  {
    question: "הבוט עונה גם בוואטסאפ?",
    answer:
      "כן. אותו בוט, עם אותן הנחיות, עונה גם להודעות וואטסאפ של העסק. מי שכותב נכנס ל-CRM כליד, כמו מי שמתקשר, ונציג יכול להמשיך את השיחה מכרטיס הלקוח.",
  },
  {
    question: "איפה רואים מה נאמר בשיחה?",
    answer:
      "כל שיחה מוקלטת, מתומללת ומסוכמת בכרטיס הלקוח ב-CRM. רואים את התמלול, את הסיכום ואת הפעולה שהבוט ביצע.",
  },
  {
    question: "אפשר כמה בוטים לתפקידים שונים?",
    answer:
      "כן. אפשר לבנות צוות: בוט קבלה שמבין את הפנייה ומעביר לבוט תורים, לבוט שירות או לנציג. כל בוט מקבל הנחיות ממוקדות לתפקיד שלו.",
  },
  {
    question: "אפשר להתאים את התסריט לעסק שלי?",
    answer: "כן. בונים איתכם את מסלול השיחה: פתיחה, שאלות, ניתובים וסיום. אפשר לעדכן אותו בכל שלב.",
  },
  {
    question: "האם צריך לומר למתקשר שהוא מדבר עם בוט?",
    answer:
      "אפשר לפתוח כל שיחה בהודעה שהמענה ממוחשב ושהשיחה מוקלטת, וזה גם מה שאנחנו ממליצים. לשאלות משפטיות ספציפיות לעסק שלכם כדאי להתייעץ עם עורך דין.",
  },
];

export default function VoiceBotPage() {
  return (
    <ProductPage
      href="/voice-bot"
      name="בוט AI לעסק"
      serviceType="AI Voice Agent / בוט AI לעסק / בוט טלפוני / סוכן קולי / בוט וואטסאפ"
      badge="בוט AI לעסק"
      title={
        <>
          בוט AI <span className="text-gradient">שעונה לטלפון בשבילך</span>
        </>
      }
      description="עונה ללקוחות, קובע פגישות ושומר כל ליד. גם כשאתה לא זמין."
      seoDescription={DESCRIPTION}
      points={["מבין עברית חופשית", "קובע תורים ביומן", "פותח ליד ב-CRM", "גם בקול אנושי מוקלט"]}
      visual={<VoiceBotCharacter />}
      bareVisual
      heroExtraAction={
        <p className="basis-full text-sm sm:text-[15px] text-white/70">
          התקשרו עכשיו ודברו עם הבוט:{" "}
          <a href={`tel:${site.phoneIntl}`} dir="ltr" className="font-bold text-brand-accent hover:text-white transition-colors">
            {site.demoPhone || site.phone}
          </a>
        </p>
      }
      afterHero={
        <>
          <section className="py-14 sm:py-20 bg-brand-deep">
            <div className="container-site max-w-4xl">
              <Reveal>
                <h2 className="text-[1.6rem] sm:text-4xl font-extrabold tracking-tight text-white mb-5">בוט AI לעסק: מענה טלפוני שעונה לשיחות של העסק</h2>
                <p className="text-lg sm:text-xl text-white/85 leading-relaxed">
                  <strong className="text-white">בוט AI לעסק</strong> הוא מענה טלפוני לעסק שעובד עם AI: נציג דיגיטלי שעונה לשיחות של העסק, מנהל שיחה
                  בעברית חופשית ומבצע פעולה: קובע תור, פותח ליד או מעביר לנציג אנושי עם סיכום. המתקשר לא לוחץ על
                  מקשים. הוא פשוט מדבר, והבוט מבין.
                </p>
                <p className="mt-4 text-base sm:text-lg text-white/65 leading-relaxed">
                  כשהוא עונה בטלפון קוראים לו גם בוט טלפוני, בוט קולי, סוכן קולי, נציג וירטואלי או מזכירה וירטואלית. אצל בוטיפון הוא לא מוצר נפרד: הוא
                  חי בתוך המרכזייה וה-CRM, רואה את היומן ואת כרטיסי הלקוחות, וכל שיחה שלו נשמרת, מתומללת ומסוכמת. אותו בוט עונה גם בוואטסאפ: לקוח שכותב לעסק מקבל תשובה מיד, והפנייה נכנסת ל-CRM בדיוק כמו שיחה.
                </p>
              </Reveal>
            </div>
          </section>
          <DemoSection
            page="/voice-bot"
            id="demo"
            variant="featured"
            title="תשמעו בעצמכם: שיחות עם הבוט"
            subtitle="עשר שיחות מעשרה עסקים שונים. עוברים בחיצים, ומתחת לכל שיחה רואים מה קרה במערכת."
          />
        </>
      }
      featuresTitle="מה הבוט עושה בשיחה"
      features={capabilities}
      stepsTitle="ככה נראית שיחה מהצד של העסק"
      steps={flow}
      faqTitle="שאלות נפוצות על בוט טלפוני AI"
      faq={faq}
      ctaTitle="רוצים לשמוע איך זה נשמע אצלכם?"
      ctaSubtitle="ספרו לנו מה שואלים אתכם בטלפון, ונבנה איתכם את הבוט הראשון."
    >
      {/* recorded-voice mode */}
      <section id="recorded" className="section-pad bg-brand-deep scroll-mt-20">
        <div className="container-site max-w-5xl">
          <Reveal>
            <div className="card-lux ring-1 ring-brand-primary/40 p-6 sm:p-10">
              <div className="flex items-center gap-3 mb-5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-primary/15 text-brand-accent">
                  <Mic className="h-5 w-5" />
                </span>
                <p className="eyebrow">רק אצל בוטיפון</p>
              </div>
              <h2 className="text-[1.6rem] sm:text-4xl font-extrabold tracking-tight text-white mb-4">
                משפטים מוקלטים בלבד: ה-AI מבין, קול אנושי עונה
              </h2>
              <p className="text-base sm:text-lg text-white/80 leading-relaxed mb-6">
                יש עסקים וקהלים שלא רוצים לשמוע קול מלאכותי בטלפון. במצב הזה ה-AI עובד מאחורי הקלעים: מקשיב, מבין מה
                המתקשר צריך ובוחר איזה משפט להשמיע. כל מה שהמתקשר שומע הוקלט מראש בקול אמיתי.
              </p>
              <div className="grid gap-3 sm:grid-cols-3">
                {[
                  ["מקליטים פעם אחת", "פתיחה, תשובות לשאלות נפוצות, אישורים וסיום."],
                  ["ה-AI בוחר", "לפי מה שהמתקשר אמר, הוא מחליט איזו הקלטה מתאימה."],
                  ["מחוץ לתסריט", "אתם קובעים: העברה לנציג, או משימת חזרה."],
                ].map(([t, d]) => (
                  <div key={t} className="rounded-xl bg-white/[0.04] border border-white/10 p-4">
                    <div className="font-bold text-white mb-1">{t}</div>
                    <div className="text-sm text-white/65 leading-relaxed">{d}</div>
                  </div>
                ))}
              </div>
              <p className="mt-6 text-white/70">
                מתאים במיוחד לעסקים ומוסדות שמשרתים את הציבור החרדי והדתי, ולכל מי שרוצה שהלקוח ישמע רק בני אדם.
              </p>
              <Link
                href="/blog/recorded-voice-phone-bot"
                className="mt-4 inline-flex items-center gap-2 font-bold text-brand-accent hover:text-white transition-colors"
              >
                למדריך המלא: בוט טלפוני בקול אנושי <ArrowLeft className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* team + outbound */}
      <section className="section-pad bg-brand-dark">
        <div className="container-site">
          <div className="grid gap-5 lg:grid-cols-2">
            <Reveal>
              <div className="card-lux h-full p-6 sm:p-8">
                <Users className="h-7 w-7 text-brand-accent mb-4" />
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white mb-3">צוות בוטים במקום בוט אחד</h2>
                <p className="text-white/75 leading-relaxed mb-5">
                  בוט אחד עם תסריט ענק מתבלבל. צוות עובד טוב יותר: כל בוט מומחה בתפקיד אחד ומעביר הלאה עם כל ההקשר.
                </p>
                <ol className="flex flex-wrap items-center gap-2 text-sm font-semibold">
                  {["בוט קבלה", "בוט תורים / שירות", "נציג אנושי"].map((s, i) => (
                    <li key={s} className="flex items-center gap-2">
                      {i > 0 && <ArrowLeft className="h-4 w-4 text-white/40" aria-hidden />}
                      <span className="rounded-full bg-brand-primary/15 text-brand-accent px-3 py-1.5">{s}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="card-lux h-full p-6 sm:p-8">
                <PhoneOutgoing className="h-7 w-7 text-brand-accent mb-4" />
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white mb-3">הבוט גם מתקשר</h2>
                <p className="text-white/75 leading-relaxed mb-5">
                  ליד השאיר פרטים? הבוט מתקשר אליו, שואל שתי שאלות וקובע פגישה ביומן של איש המכירות. ב&quot;חדרי
                  תיאום&quot; הוא מתאם עשרות פגישות, אחת אחרי השנייה או יחד.
                </p>
                <div className="flex flex-wrap gap-x-5 gap-y-2">
                  <Link href="/campaigns" className="inline-flex items-center gap-2 font-bold text-brand-accent hover:text-white transition-colors">
                    קמפיינים וחייגן <ArrowLeft className="h-4 w-4" />
                  </Link>
                  <Link href="/blog/outbound-voice-bot" className="inline-flex items-center gap-2 font-bold text-brand-accent hover:text-white transition-colors">
                    בוט שיחות יוצאות <ArrowLeft className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* industries */}
      <section className="section-pad bg-brand-ivory text-brand-dark">
        <div className="container-site">
          <SectionHead title="בוט טלפוני לפי סוג העסק" tone="ivory" lead="אותו בוט, שאלות אחרות. ככה הוא עובד אצל:" />
          <div className="grid gap-4 md:grid-cols-3">
            {industries.map((x, i) => (
              <Reveal key={x.href} delay={i * 0.06}>
                <Link href={x.href} className="group card-ivory h-full p-6 flex flex-col hover:-translate-y-0.5 transition-transform">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-primary/15 text-[#a77b25] mb-4">{x.icon}</span>
                  <h3 className="text-xl font-extrabold mb-2">{x.title}</h3>
                  <p className="text-brand-dark/70 leading-relaxed flex-1">{x.text}</p>
                  <span className="mt-4 inline-flex items-center gap-2 font-bold text-[#a77b25]">
                    בוט טלפוני ל{x.title} <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
          <p className="mt-6 flex items-center gap-2 text-brand-dark/60">
            <Wrench className="h-4 w-4" /> וגם: בעלי מקצוע בשטח, חנויות, מוסדות ומוקדי מכירות.
          </p>
        </div>
      </section>

      {/* bot vs IVR */}
      <section className="section-pad bg-brand-dark">
        <div className="container-site max-w-5xl">
          <SectionHead title="בוט טלפוני מול IVR (תפריט &quot;הקש 1&quot;)" />
          <Reveal>
            <div className="overflow-hidden rounded-2xl border border-white/10">
              <table className="w-full text-right text-sm sm:text-base">
                <thead className="bg-white/[0.04] text-white">
                  <tr>
                    <th scope="col" className="p-3 sm:p-4 font-bold w-[30%]"></th>
                    <th scope="col" className="p-3 sm:p-4 font-bold text-white/60">IVR</th>
                    <th scope="col" className="p-3 sm:p-4 font-bold text-brand-accent">בוט טלפוני AI</th>
                  </tr>
                </thead>
                <tbody>
                  {compare.map((r) => (
                    <tr key={r.topic} className="border-t border-white/10">
                      <th scope="row" className="p-3 sm:p-4 font-semibold text-white align-top">{r.topic}</th>
                      <td className="p-3 sm:p-4 text-white/55 align-top">{r.ivr}</td>
                      <td className="p-3 sm:p-4 text-white/90 align-top">{r.bot}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
          <p className="mt-5 text-white/65 leading-relaxed">
            מתי IVR עדיין מספיק? כשיש שתיים-שלוש מחלקות והמתקשרים יודעים בדיוק לאן הם רוצים. בוטיפון עושה גם{" "}
            <Link href="/ivr" className="text-brand-accent hover:text-white">מענה קולי IVR</Link>, ואפשר לשלב: תפריט קצר, ובוט שמטפל
            במה שלא נכנס לתפריט.
          </p>
        </div>
      </section>

      {/* handoff + privacy */}
      <section className="section-pad bg-brand-deep">
        <div className="container-site">
          <div className="grid gap-5 lg:grid-cols-2">
            <Reveal>
              <div className="card-lux h-full p-6 sm:p-8">
                <Headphones className="h-7 w-7 text-brand-accent mb-4" />
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white mb-3">מתי הבוט מעביר לבן אדם</h2>
                <p className="text-white/75 leading-relaxed">
                  הבוט לא מנסה לנצח כל שיחה. קובעים מראש מתי הוא מעביר: כשהמתקשר מבקש נציג, כשהשאלה מחוץ לתסריט או
                  כשמדובר בלקוח קיים. הנציג מקבל את השיחה עם סיכום, ואם אף אחד לא פנוי נוצרת משימת חזרה.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="card-lux h-full p-6 sm:p-8">
                <ShieldCheck className="h-7 w-7 text-brand-accent mb-4" />
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white mb-3">פרטיות, הקלטה ושקיפות</h2>
                <p className="text-white/75 leading-relaxed">
                  אפשר לפתוח כל שיחה בהודעה שהמענה ממוחשב ושהשיחה מוקלטת. ההקלטות, התמלולים והסיכומים נשמרים במערכת
                  שלכם, בכרטיס הלקוח.{" "}
                  <Link href="/blog/call-recording-business" className="text-brand-accent hover:text-white">
                    מה כדאי לדעת על הקלטת שיחות בעסק
                  </Link>
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* how to start + more reading */}
      <section className="section-pad bg-brand-dark">
        <div className="container-site">
          <SectionHead title="איך מתחילים: מתרחיש אחד לאוויר" />
          <StepsRail steps={start} />
          <div className="mt-14">
            <h2 className="text-sm font-semibold tracking-[0.14em] text-white/50 mb-4">עוד על בוט טלפוני</h2>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {moreReading.map((p) => (
                <Link
                  key={p.href}
                  href={p.href}
                  className="group card-lux !rounded-xl px-4 py-3.5 flex items-center justify-between gap-4 hover:border-brand-primary/35 transition-colors"
                >
                  <span className="font-bold text-white">{p.title}</span>
                  <ArrowLeft className="w-5 h-5 text-brand-accent shrink-0" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </ProductPage>
  );
}
