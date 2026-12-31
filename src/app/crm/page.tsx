import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  BarChart3,
  Bot,
  CalendarCheck,
  CheckCircle2,
  ClipboardCheck,
  FileSpreadsheet,
  Keyboard,
  ListChecks,
  MapPin,
  MessageSquareText,
  Phone,
  PhoneMissed,
  PhoneOutgoing,
  Search,
  Sparkles,
  Workflow,
} from "lucide-react";
import CtaButton from "@/components/CtaButton";
import CtaSection from "@/components/CtaSection";
import DemoSection from "@/components/DemoSection";
import FaqSection, { type FaqItem } from "@/components/FaqSection";
import HeroEnter from "@/components/HeroEnter";
import JsonLd from "@/components/JsonLd";
import Reveal from "@/components/Reveal";
import VideoSection from "@/components/VideoSection";
import CallScene from "@/components/crm/CallScene";
import SeoGuide from "@/components/SeoGuide";
import type { ContentBlock } from "@/lib/blog";
import SchedulingRoomDemo from "@/components/crm/SchedulingRoomDemo";
import { absoluteUrl, site, withBrand } from "@/lib/site";

const TITLE = "מערכת CRM עם AI לעסק: ניהול לקוחות ולידים בעברית, עם מרכזייה מובנית";
const DESCRIPTION =
  "מערכת CRM עם AI בעברית: מערכת ניהול לקוחות ולידים שמחוברת לטלפון. כרטיס הלקוח קופץ בשיחה, ה-AI מקשיב וממלא את הכרטיס, ובוט חוזר ללידים וקובע פגישות.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/crm" },
  openGraph: { title: withBrand(TITLE), description: DESCRIPTION, url: absoluteUrl("/crm") },
};

const leadDay = [
  { icon: PhoneMissed, time: "09:12", title: "שיחה שלא נענתה", text: "כולם בפגישה." },
  { icon: Bot, time: "09:12", title: "הבוט עונה", text: "עונה בעברית ופותח ליד." },
  { icon: ListChecks, time: "09:30", title: "ב\"היום שלי\"", text: "בראש רשימת העבודה." },
  { icon: PhoneOutgoing, time: "10:05", title: "הנציג חוזר", text: "הכרטיס כבר מלא." },
  { icon: CalendarCheck, time: "10:09", title: "צעד הבא", text: "אף עסקה לא נשכחת." },
];

const botInCrm = [
  {
    icon: PhoneOutgoing,
    title: "\"תתקשר לכל מי שמחפש דירה בבית שמש\"",
    text: "לחיצה אחת, והתשובות חוזרות לכרטיסים.",
  },
  {
    icon: Workflow,
    title: "חייגן רציף לנציג",
    text: "השיחה הבאה עולה עם הכרטיס שלה.",
  },
  {
    icon: Sparkles,
    title: "סיכום AI על כל לקוח",
    text: "מתעדכן אחרי כל שיחה. מבינים בעשר שניות.",
  },
];

const fits = [
  { icon: ClipboardCheck, text: "תבניות לפי ענף, כמו תיווך" },
  { icon: MapPin, text: "ערים ורחובות בישראל, מובנים" },
  { icon: FileSpreadsheet, text: "ייבוא מאקסל ומיזוג כפולים" },
  { icon: Workflow, text: "אוטומציות: שיוך, מיילים ומעקב" },
];

const faq: FaqItem[] = [
  {
    question: "אני צריך מרכזייה חדשה כדי להשתמש ב-CRM?",
    answer:
      "ה-CRM והמרכזייה הם אותה מערכת, וזה מה שמאפשר לכרטיס לקפוץ ולשיחה להירשם לבד. עוברים אלינו עם המספר הקיים, בלי חומרה ובלי טכנאי.",
  },
  {
    question: "ה-AI כותב לבד לתוך הכרטיס? ואם הוא טועה?",
    answer:
      "אתם קובעים. אפשר שה-AI ימלא שדות ריקים ויציע שינויים לאישור, או שכל שינוי יחכה לאישור של הנציג. שום דבר לא נמחק בלי שתראו.",
  },
  {
    question: "מה קורה כשאף אחד לא עונה?",
    answer:
      "השיחה נכנסת לרשימת העבודה של מי שהיא צלצלה אצלו. אם רוצים, הבוט עונה במקום, אוסף פרטים ופותח ליד עם סיכום.",
  },
  {
    question: "אפשר לייבא את הלקוחות שיש לי היום?",
    answer: "כן. מעלים קובץ אקסל, מתאימים עמודות לשדות, והמערכת מזהה כפילויות.",
  },
  {
    question: "מה זה מערכת CRM?",
    answer:
      "מערכת CRM היא מערכת ניהול לקוחות: מקום אחד שבו כל לקוח וכל ליד מופיעים עם הפרטים, השיחות, ההודעות, המשימות והעסקאות שלהם. היא עוזרת לא לשכוח לקוחות, לחזור ללידים בזמן ולדעת איפה כל עסקה עומדת.",
  },
  {
    question: "מה ההבדל בין CRM רגיל ל-CRM עם AI?",
    answer:
      "ב-CRM רגיל מישהו צריך להקליד כל פרט. ב-CRM עם AI המערכת מקשיבה לשיחות, מסכמת אותן וממלאת את השדות בכרטיס, כך שהמידע נכנס גם כשאף אחד לא מקליד.",
  },
  {
    question: "המערכת בעברית?",
    answer:
      "כן. הממשק בעברית מלאה, וה-AI מבין ומסכם שיחות בעברית. גם הכתובות מבוססות על ערים ורחובות בישראל.",
  },
  {
    question: "הודעות וואטסאפ נכנסות ל-CRM?",
    answer:
      "כן. הודעות וואטסאפ נשמרות בכרטיס הלקוח לצד השיחות, ונציג יכול לענות מתוך הכרטיס. בוט לוואטסאפ יכול גם לענות לבד ולפתוח ליד.",
  },
  {
    question: "אפשר לנהל משימות ותזכורות לעובדים?",
    answer:
      "כן. לכל עובד יש רשימת עבודה עם המשימות, החזרות והלידים שלו, וה-AI יכול להציע משימה אחרי שיחה.",
  },
  {
    question: "זה מתאים לעסק קטן?",
    answer:
      "כן. המערכת בנויה לעסקים שחיים מהטלפון, מנציג אחד ועד מוקד. מתחילים ממה שצריך ומוסיפים בהמשך.",
  },
];

const guide: ContentBlock[] = [
  { type: "h3", text: "מה מערכת CRM עושה לעסק" },
  {
    type: "p",
    text: "CRM (ראשי תיבות של Customer Relationship Management) היא מערכת ניהול לקוחות: מקום אחד שבו כל לקוח וכל ליד מופיעים עם כל מה שקרה איתם. מי הוא, מה הוא ביקש, מתי דיברו איתו בפעם האחרונה, מה הובטח לו ומה הצעד הבא. בלי CRM המידע הזה מפוזר בין אקסל, פתקים, וואטסאפ והזיכרון של העובדים, ולקוחות נופלים בין הכיסאות.",
  },
  {
    type: "ul",
    items: [
      "**כרטיס לקוח.** פרטים, שיחות, הודעות, משימות ועסקאות, הכול במסך אחד.",
      "**ניהול לידים.** כל פנייה חדשה נכנסת כליד, משויכת לנציג ומקבלת צעד הבא, כך ששום ליד לא נשכח.",
      "**משימות ותזכורות.** \"לחזור ללקוח ביום ג׳\" מופיע ברשימת העבודה של הנציג בזמן.",
      "**עסקאות ושלבים.** רואים איפה כל עסקה עומדת ואיפה לקוחות נתקעים.",
      "**דוחות.** כמה לידים נכנסו, מאיפה, כמה הפכו ללקוחות ומי מהנציגים סוגר.",
    ],
  },
  { type: "h3", text: "CRM עם AI: הכרטיס ממלא את עצמו" },
  {
    type: "p",
    text: "הבעיה הגדולה של כל מערכת CRM היא שאף אחד לא אוהב להקליד. אחרי שיחה של עשר דקות הנציג כותב שורה אחת, או לא כותב כלום. ב-CRM של בוטיפון ה-AI מקשיב לשיחה וממלא את הכרטיס בעצמו:",
  },
  {
    type: "ul",
    items: [
      "**סיכום אחרי כל שיחה.** מה הלקוח רצה, מה סוכם ומה הצעד הבא, בכמה שורות.",
      "**מילוי שדות.** תקציב, עיר, סוג נכס, מועד או כל שדה שהגדרתם, נמלאים מתוך מה שנאמר. אתם קובעים אם זה נכנס ישר או מחכה לאישור.",
      "**סיכום לקוח מתעדכן.** במקום לקרוא היסטוריה ארוכה, מבינים בעשר שניות מי הלקוח ואיפה הוא עומד.",
      "**עוזר שעונה על שאלות.** \"מה סגרנו עם משפחת לוי?\" והעוזר עונה מתוך הכרטיס, השיחות והמשימות.",
    ],
  },
  { type: "h3", text: "CRM שמחובר לטלפון" },
  {
    type: "p",
    text: "ברוב מערכות ה-CRM הטלפון הוא תוסף: מחברים מרכזייה של ספק אחר, ומקווים שהשיחות יירשמו. בבוטיפון ה-CRM והמרכזייה הם אותה מערכת. כשלקוח מתקשר, הכרטיס שלו קופץ על המסך לפני שעונים. כל שיחה נכנסת ויוצאת נרשמת בכרטיס עם הקלטה ותמלול. ושיחה שלא נענתה לא נעלמת: היא נכנסת לרשימת העבודה, ואם רוצים, [בוט טלפוני](/voice-bot) עונה במקום, אוסף פרטים ופותח ליד.",
  },
  { type: "h3", text: "מערכת CRM לעסקים קטנים" },
  {
    type: "p",
    text: "עסק קטן לא צריך מערכת שלוקח חודשים להקים. הוא צריך שהלקוחות יהיו מסודרים, שהלידים לא ילכו לאיבוד ושהעבודה תהיה פשוטה. לכן מתחילים ממה שצריך: מעלים את הלקוחות מאקסל, מגדירים את השדות שחשובים לעסק, ומתחילים לעבוד. היכולות המתקדמות, כמו בוט וקמפיינים, מחכות עד שתרצו אותן.",
  },
  { type: "h3", text: "CRM בעברית, לעסק בישראל" },
  {
    type: "ul",
    items: [
      "**ממשק בעברית מלאה,** מימין לשמאל, כולל ה-AI שמבין ומסכם שיחות בעברית.",
      "**ערים ורחובות בישראל** מובנים בשדות הכתובת.",
      "**תבניות לפי ענף,** כמו משרד תיווך, עם השדות והשלבים שהענף צריך.",
      "**וואטסאפ בתוך הכרטיס:** הודעות נכנסות ל-CRM לצד השיחות, ו[בוט לוואטסאפ](/whatsapp-bot) יכול לענות ולפתוח ליד.",
    ],
  },
  { type: "h3", text: "איך בוחרים תוכנת CRM" },
  {
    type: "ol",
    items: [
      "**איפה הלקוחות שלכם מדברים איתכם?** אם הרוב בטלפון ובוואטסאפ, CRM שלא מחובר אליהם יישאר ריק.",
      "**מי יקליד?** אם התשובה היא \"אף אחד\", צריך מערכת שממלאת את עצמה.",
      "**כמה זמן לוקח להתחיל?** ייבוא מאקסל ושדות שמתאימים לעסק, בלי פרויקט הקמה של חודשים.",
      "**מה קורה לליד שלא נענה?** מערכת טובה לא נותנת לו להיעלם.",
    ],
  },
];

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "מערכת CRM וניהול לידים",
  serviceType: "CRM / ניהול לידים",
  provider: { "@type": "Organization", name: site.name, url: site.url },
  areaServed: "IL",
  description: DESCRIPTION,
  url: absoluteUrl("/crm"),
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "דף הבית", item: site.url },
    { "@type": "ListItem", position: 2, name: "CRM ולידים", item: absoluteUrl("/crm") },
  ],
};

export default function CrmPage() {
  return (
    <>
      <JsonLd data={serviceJsonLd} />
      <JsonLd data={breadcrumbJsonLd} />
      {/* 1. Hero + the show moment */}
      <section className="relative overflow-hidden pt-24 pb-14 lg:pt-36 lg:pb-24">
        <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(70%_60%_at_50%_30%,black,transparent)] pointer-events-none" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] max-w-full h-[600px] bg-brand-secondary/20 rounded-full blur-[120px] pointer-events-none" />
        <div className="container-site relative z-10 grid lg:grid-cols-[1fr_1.1fr] gap-10 lg:gap-14 items-center">
          <div className="min-w-0">
            <HeroEnter>
              <p className="eyebrow mb-5">CRM ולידים</p>
            </HeroEnter>
            <HeroEnter delay={0.05}>
              <h1 className="text-[2.25rem] leading-[1.08] sm:text-5xl lg:text-6xl font-black tracking-tight mb-5">
                מערכת CRM <span className="text-gradient">שממלאת את עצמה</span> מהשיחות
              </h1>
            </HeroEnter>
            <HeroEnter delay={0.1}>
              <p className="text-base sm:text-lg text-white/70 mb-8 leading-relaxed max-w-xl">
                כרטיס הלקוח קופץ בשיחה, וכל שיחה נרשמת בו לבד.
              </p>
            </HeroEnter>
            <HeroEnter delay={0.15}>
              <div className="flex flex-wrap gap-3">
                <CtaButton variant="primary" intent="demo" source="crm-hero" className="w-full sm:w-auto">
                  קבעו הדגמה
                  <ArrowLeft className="w-5 h-5" />
                </CtaButton>
                <a data-track="hero"
                  href={`tel:${site.phoneIntl}`} className="btn-ghost flex-1 sm:flex-none">
                  <Phone className="w-5 h-5 text-brand-accent" />
                  <span dir="ltr">{site.phone}</span>
                </a>
              </div>
            </HeroEnter>
            <HeroEnter delay={0.2}>
              <ul className="mt-7 grid grid-cols-2 gap-x-4 gap-y-2.5 max-w-lg text-[13px] min-[380px]:text-sm sm:text-[15px] text-white/80">
                {["כרטיס קופץ בשיחה", "תמלול וסיכום לבד", "שדות מתמלאים מהשיחה", "תמיד יש צעד הבא"].map((t) => (
                  <li key={t} className="flex items-start gap-2 leading-snug">
                    <CheckCircle2 className="w-4 h-4 mt-0.5 text-brand-accent shrink-0" /> {t}
                  </li>
                ))}
              </ul>
            </HeroEnter>
          </div>
          <div className="w-full min-w-0">
            <Reveal y={24} delay={0.1}>
              <div className="relative">
                <div className="absolute -inset-y-10 inset-x-0 bg-brand-primary/10 blur-3xl rounded-full pointer-events-none" />
                <CallScene />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 2. No typing: before / after */}
      <section id="no-typing" className="section-pad bg-brand-dark scroll-mt-24">
        <div className="container-site">
          <Reveal>
            <h2 className="text-[1.75rem] leading-[1.15] sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-center mb-4">
              השיחה נגמרה. <span className="text-gradient">הכרטיס כבר מעודכן.</span>
            </h2>
            <div className="mb-8 sm:mb-12" />
          </Reveal>
          <div className="grid md:grid-cols-2 gap-3 md:gap-6">
            <Reveal>
              <div className="h-full rounded-3xl bg-white/[0.03] border border-white/10 p-5 sm:p-7">
                <div className="flex items-center gap-2 text-white/60 font-bold mb-5">
                  <Keyboard className="w-5 h-5" /> בלי בוטיפון
                </div>
                <ul className="space-y-2.5 text-white/60 text-base sm:text-lg">
                  <li>• מקלידים מהזיכרון</li>
                  <li>• &quot;מה הוא אמר על התקציב?&quot;</li>
                  <li>• שיחה שלא נענתה נעלמת</li>
                </ul>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="h-full rounded-3xl bg-brand-primary/10 border border-brand-primary/30 p-5 sm:p-7">
                <div className="flex items-center gap-2 text-brand-accent font-bold mb-5">
                  <Sparkles className="w-5 h-5" /> עם בוטיפון
                </div>
                <ul className="space-y-2.5 text-white text-base sm:text-lg">
                  <li className="flex gap-2"><CheckCircle2 className="w-5 h-5 mt-1 text-brand-accent shrink-0" /> הקלטה, תמלול וסיכום בכרטיס</li>
                  <li className="flex gap-2"><CheckCircle2 className="w-5 h-5 mt-1 text-brand-accent shrink-0" /> השדות מתמלאים מהשיחה</li>
                  <li className="flex gap-2"><CheckCircle2 className="w-5 h-5 mt-1 text-brand-accent shrink-0" /> בפעם הבאה, הכול קופץ מול העיניים</li>
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. No lead falls: one lead's morning */}
      <section className="section-pad bg-brand-deep">
        <div className="container-site">
          <Reveal>
            <h2 className="text-[1.75rem] leading-[1.15] sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-center mb-4">
              אף ליד <span className="text-gradient">לא נופל בין הכיסאות</span>
            </h2>
            <p className="text-center text-white/60 text-lg max-w-2xl mx-auto mb-14">בוקר אחד של ליד אחד. מה קורה כשכולם עסוקים.</p>
          </Reveal>
          <ol className="relative grid gap-4 md:gap-6 md:grid-cols-5">
            <div className="hidden md:block absolute top-7 right-[10%] left-[10%] h-px bg-gradient-to-l from-brand-primary/60 via-brand-accent/40 to-brand-secondary/60" />
            {leadDay.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.12}>
                <li className="relative grid grid-cols-[3rem_1fr] gap-x-3 items-center md:block md:text-center">
                  <div className="md:mx-auto md:mb-4 w-12 h-12 md:w-14 md:h-14 rounded-2xl bg-brand-card border border-white/10 flex items-center justify-center relative z-10">
                    <s.icon className="w-5 h-5 md:w-6 md:h-6 text-brand-accent" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs text-brand-accent font-bold mb-0.5">{s.time}</div>
                    <h3 className="text-base md:text-lg font-bold text-white">{s.title}</h3>
                    <p className="text-sm text-white/60 leading-relaxed">{s.text}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* 4. Scheduling rooms */}
      <section className="section-pad bg-brand-dark">
        <div className="container-site grid lg:grid-cols-2 gap-12 items-center">
          <Reveal>
            <div>
              <div className="inline-flex items-center gap-2 text-brand-accent font-bold mb-4">
                <CalendarCheck className="w-5 h-5" /> חדרי תיאום
              </div>
              <h2 className="text-[1.75rem] leading-[1.15] sm:text-4xl lg:text-5xl font-extrabold tracking-tight mb-5 leading-tight">
                הבוט מתאם. <span className="text-gradient">אתם מגיעים.</span>
              </h2>
              <p className="text-lg text-white/75 leading-relaxed mb-6">
                הבוט מתקשר לכל אחד, מוצא זמן שנוח לו, ומכניס ליומן.
              </p>

            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="rounded-3xl card-lux border border-white/10 p-5 sm:p-7">
              <SchedulingRoomDemo />
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. The bot works inside the CRM */}
      <section className="section-pad bg-brand-deep">
        <div className="container-site">
          <Reveal>
            <h2 className="text-[1.75rem] leading-[1.15] sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-center mb-4">
              עובד AI <span className="text-gradient">שיושב בתוך ה-CRM</span>
            </h2>
            <div className="mb-8 sm:mb-12" />
          </Reveal>
          <div className="grid md:grid-cols-3 gap-3 md:gap-6">
            {botInCrm.map((c, i) => (
              <Reveal key={c.title} delay={i * 0.1}>
                <div className="card-lux h-full p-5 sm:p-7 flex md:block items-start gap-4">
                  <div className="w-10 h-10 md:w-12 md:h-12 shrink-0 rounded-xl bg-brand-primary/15 flex items-center justify-center md:mb-5">
                    <c.icon className="w-5 h-5 md:w-6 md:h-6 text-brand-accent" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-base md:text-xl font-bold text-white mb-1 md:mb-3">{c.title}</h3>
                    <p className="text-sm md:text-base text-white/60 leading-relaxed">{c.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link
              href="/voice-bot"
              className="inline-flex items-center gap-2 font-bold text-brand-accent hover:text-white transition-colors"
            >
              כל מה שהבוט הטלפוני עושה בשיחה <ArrowLeft className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 6. Ask in Hebrew + reports */}
      <section className="section-pad bg-brand-dark">
        <div className="container-site grid lg:grid-cols-2 gap-10 items-center">
          <Reveal>
            <div className="rounded-3xl card-lux border border-white/10 p-6">
              <div className="flex items-center gap-2 rounded-xl bg-brand-deep/80 border border-white/10 px-4 py-3 mb-4">
                <Search className="w-4 h-4 text-brand-accent" />
                <span className="text-sm text-white">מי התעניין בדירת 4 חדרים בבית שמש החודש?</span>
              </div>
              <div className="space-y-2 mb-6">
                {["משה כהן · עד ₪2,000,000 · צעד הבא מחר", "דוד לוי · עד ₪1,850,000 · חזור אליי", "יוסף מזרחי · עד ₪2,200,000 · פגישה ביום ג׳"].map((r) => (
                  <div key={r} className="text-xs rounded-lg bg-white/5 border border-white/10 px-3 py-2 text-gray-200">{r}</div>
                ))}
              </div>
              <div className="text-xs text-white/60 mb-2 font-bold">משפך לידים החודש</div>
              {[
                { l: "לידים חדשים", w: 100 },
                { l: "שיחה ראשונה", w: 78 },
                { l: "פגישה", w: 46 },
                { l: "עסקה", w: 21 },
              ].map((f) => (
                <div key={f.l} className="flex items-center gap-3 mb-1.5">
                  <span className="w-24 text-[11px] text-white/60">{f.l}</span>
                  <div className="flex-1 h-3 rounded-full bg-white/5 overflow-hidden">
                    <div className="h-full rounded-full bg-gradient-to-l from-brand-primary to-brand-secondary" style={{ width: `${f.w}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div>
              <div className="inline-flex items-center gap-2 text-brand-accent font-bold mb-4">
                <BarChart3 className="w-5 h-5" /> שאל בעברית · דוחות
              </div>
              <h2 className="text-[1.75rem] leading-[1.15] sm:text-4xl lg:text-5xl font-extrabold tracking-tight mb-5 leading-tight">
                רואים בדיוק <span className="text-gradient">איפה הלידים נופלים</span>
              </h2>
              <p className="text-lg text-white/75 leading-relaxed mb-6">
                שואלים בעברית ומקבלים רשימה. משפך, סיבות אובדן, ואיזו מודעה מביאה לקוחות.
              </p>
              <div className="flex items-center gap-2 text-white/60">
                <MessageSquareText className="w-5 h-5 text-brand-accent" /> ועוזר AI שמבצע משימות: &quot;תסכם לי את הלידים מהשבוע&quot;
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 8. Fits your business */}
      <section className="section-pad bg-brand-ivory text-brand-dark">
        <div className="container-site">
          <Reveal>
            <h2 className="text-[1.75rem] leading-[1.15] sm:text-4xl font-extrabold tracking-tight text-center mb-10">מותאם לעסק שלך, מהיום הראשון</h2>
          </Reveal>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {fits.map((f, i) => (
              <Reveal key={f.text} delay={i * 0.04} className="h-full">
                <div className="card-ivory h-full p-4 sm:p-6">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-dark text-brand-accent mb-3">
                    <f.icon className="w-5 h-5" strokeWidth={1.75} />
                  </span>
                  <span className="block text-[15px] sm:text-base font-bold leading-snug">{f.text}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Recording law: one line, details on /call-recording#law */}
      <section className="bg-brand-deep py-8">
        <div className="container-site">
          <Link
            href="/call-recording#law"
            className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center text-[15px] sm:text-base"
          >
            <span className="text-white/80">חוק הקלטת השיחות בדרך.</span>
            <span className="inline-flex items-center gap-1 font-bold text-brand-accent hover:text-white transition-colors">
              מה זה אומר לכם <ArrowLeft className="w-4 h-4" />
            </span>
          </Link>
        </div>
      </section>

      <SeoGuide
        eyebrow="המדריך המלא"
        title={
          <>
            מערכת CRM עם AI: <span className="text-gradient">מה היא עושה ואיך בוחרים תוכנת CRM לעסק</span>
          </>
        }
        intro="כל מה שכדאי לדעת על מערכת ניהול לקוחות לפני שבוחרים, בקריאה קצרה אחת."
        answer={{
          label: "מה זה CRM?",
          text: "**CRM** היא מערכת ניהול לקוחות ולידים: כל לקוח, כל פנייה, כל שיחה וכל משימה במקום אחד. ב-**CRM עם AI** של בוטיפון המערכת גם מקשיבה לשיחות, מסכמת אותן וממלאת את הכרטיס בעצמה, והיא מחוברת למרכזייה: כרטיס הלקוח קופץ כשהוא מתקשר, וכל שיחה נרשמת לבד.",
        }}
        blocks={guide}
      />

      <DemoSection page="/crm" title="תשמעו את ה-CRM עונה" subtitle="עובד שואל בטלפון על ליד, והעוזר עונה מתוך הכרטיס, הוואטסאפ והמשימות." more={["accountant-docs", "realestate-viewing"]} />
      <VideoSection page="/crm" />
      <FaqSection items={faq} title="שאלות נפוצות על מערכת CRM" />
      <CtaSection
        title="רוצים לראות את השיחה שלכם הופכת לכרטיס?"
        subtitle="15 דקות של הדגמה. מתקשרים, הכרטיס קופץ, מנתקים, והכול כבר כתוב."
      />
    </>
  );
}
