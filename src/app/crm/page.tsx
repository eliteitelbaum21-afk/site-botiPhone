import type { Metadata } from "next";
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
  Mic,
  PhoneMissed,
  PhoneOutgoing,
  Search,
  ShieldCheck,
  Sparkles,
  Workflow,
} from "lucide-react";
import CtaButton from "@/components/CtaButton";
import CtaSection from "@/components/CtaSection";
import DemoSection from "@/components/DemoSection";
import FaqSection, { type FaqItem } from "@/components/FaqSection";
import Reveal from "@/components/Reveal";
import VideoSection from "@/components/VideoSection";
import CallScene from "@/components/crm/CallScene";
import SchedulingRoomDemo from "@/components/crm/SchedulingRoomDemo";
import { absoluteUrl, site } from "@/lib/site";

const TITLE = `מערכת CRM עם מרכזייה ו-AI — ה-CRM שממלא את עצמו מהשיחות | ${site.name}`;
const DESCRIPTION =
  "CRM שמחובר לטלפון של העסק: כרטיס לקוח קופץ בשיחה, כל שיחה מוקלטת, מתומללת ומסוכמת לבד, השדות מתמלאים מהשיחה, והבוט עונה, מתקשר ומתאם פגישות.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/crm" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: absoluteUrl("/crm") },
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
  { icon: ClipboardCheck, text: "שדות לפי העסק שלך, ותבניות מוכנות לענפים, כמו תיווך" },
  { icon: MapPin, text: "רשימות מובנות של ערים ורחובות בישראל" },
  { icon: FileSpreadsheet, text: "ייבוא מאקסל ומיזוג כפולים, ומתחילים לעבוד ביום הראשון" },
  { icon: Mic, text: "בוט שעונה במשפטים מוקלטים בלבד, למי שלא רוצה קול מלאכותי" },
  { icon: Workflow, text: "אוטומציות: שיוך לנציג, מיילים, סדרות מעקב והתראות" },
  { icon: ShieldCheck, text: "שומרים על המספר הקיים. בלי חומרה ובלי טכנאי" },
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
    question: "זה מתאים לעסק קטן?",
    answer:
      "כן. המערכת בנויה לעסקים שחיים מהטלפון, מנציג אחד ועד מוקד. מתחילים ממה שצריך ומוסיפים בהמשך.",
  },
];

export default function CrmPage() {
  return (
    <>
      {/* 1. Hero + the show moment */}
      <section className="relative pt-32 pb-16 lg:pt-40 lg:pb-24 overflow-hidden bg-grid">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-brand-primary/15 rounded-full blur-[120px] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          <div className="flex-1 text-center lg:text-right">
            <Reveal>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-6 backdrop-blur-sm">
                <span className="flex h-2 w-2 rounded-full bg-brand-accent animate-pulse" />
                <span className="text-sm font-medium text-gray-300">מרכזייה + CRM + עובד AI · מערכת אחת</span>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-black mb-6 leading-tight">
                ה-CRM <span className="text-gradient">שממלא את עצמו</span> מהשיחות
              </h1>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="text-lg md:text-xl text-gray-300 mb-8 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                בוטיפון היא המרכזייה וה-CRM של העסק במערכת אחת, עם עובד AI בתוכה שעונה לטלפון, מתעד כל שיחה ומחזיר לקוחות.
              </p>
            </Reveal>
            <Reveal delay={0.3}>
              <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
                <CtaButton variant="primary" intent="demo" source="crm-hero">
                  קבעו הדגמה
                  <ArrowLeft className="w-5 h-5" />
                </CtaButton>
                <a
                  href="#no-typing"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full font-bold bg-white/5 border border-white/10 text-white hover:bg-white/10 transition"
                >
                  איך זה עובד
                </a>
              </div>
            </Reveal>
            <Reveal delay={0.4}>
              <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 justify-center lg:justify-start text-sm text-gray-400">
                {["כרטיס קופץ בשיחה", "תמלול וסיכום לבד", "שדות מתמלאים מהשיחה"].map((t) => (
                  <li key={t} className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-brand-accent" /> {t}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
          <div className="flex-1 w-full">
            <Reveal y={40}>
              <div className="relative">
                <div className="absolute -inset-y-10 inset-x-0 bg-brand-primary/10 blur-3xl rounded-full pointer-events-none" />
                <CallScene />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 2. No typing: before / after */}
      <section id="no-typing" className="py-20 bg-brand-dark scroll-mt-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="text-3xl md:text-5xl font-black text-center mb-4">
              השיחה נגמרה. <span className="text-gradient">הכרטיס כבר מעודכן.</span>
            </h2>
            <div className="mb-12" />
          </Reveal>
          <div className="grid md:grid-cols-2 gap-6">
            <Reveal>
              <div className="h-full rounded-3xl bg-white/[0.03] border border-white/10 p-7">
                <div className="flex items-center gap-2 text-gray-400 font-bold mb-5">
                  <Keyboard className="w-5 h-5" /> בלי בוטיפון
                </div>
                <ul className="space-y-3 text-gray-400 text-lg">
                  <li>• מקלידים מהזיכרון</li>
                  <li>• &quot;מה הוא אמר על התקציב?&quot;</li>
                  <li>• שיחה שלא נענתה נעלמת</li>
                </ul>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="h-full rounded-3xl bg-brand-primary/10 border border-brand-primary/30 p-7">
                <div className="flex items-center gap-2 text-brand-accent font-bold mb-5">
                  <Sparkles className="w-5 h-5" /> עם בוטיפון
                </div>
                <ul className="space-y-3 text-gray-100 text-lg">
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
      <section className="py-20 bg-brand-deep">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="text-3xl md:text-5xl font-black text-center mb-4">
              אף ליד <span className="text-gradient">לא נופל בין הכיסאות</span>
            </h2>
            <p className="text-center text-gray-400 text-lg max-w-2xl mx-auto mb-14">בוקר אחד של ליד אחד. מה קורה כשכולם עסוקים.</p>
          </Reveal>
          <ol className="relative grid gap-6 md:grid-cols-5">
            <div className="hidden md:block absolute top-7 right-[10%] left-[10%] h-px bg-gradient-to-l from-brand-primary/60 via-brand-accent/40 to-brand-secondary/60" />
            {leadDay.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.12}>
                <li className="relative text-center">
                  <div className="mx-auto mb-4 w-14 h-14 rounded-2xl bg-brand-card border border-white/10 flex items-center justify-center relative z-10">
                    <s.icon className="w-6 h-6 text-brand-accent" />
                  </div>
                  <div className="text-xs text-brand-accent font-bold mb-1">{s.time}</div>
                  <h3 className="text-lg font-bold text-white mb-1">{s.title}</h3>
                  <p className="text-sm text-gray-400 leading-relaxed">{s.text}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* 4. Scheduling rooms */}
      <section className="py-20 bg-brand-dark">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
          <Reveal>
            <div>
              <div className="inline-flex items-center gap-2 text-brand-accent font-bold mb-4">
                <CalendarCheck className="w-5 h-5" /> חדרי תיאום
              </div>
              <h2 className="text-3xl md:text-5xl font-black mb-5 leading-tight">
                הבוט מתאם. <span className="text-gradient">אתם מגיעים.</span>
              </h2>
              <p className="text-lg text-gray-300 leading-relaxed mb-6">
                הבוט מתקשר לכל אחד, מוצא זמן שנוח לו, ומכניס ליומן.
              </p>

            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="rounded-3xl glass-panel border border-white/10 p-5 sm:p-7">
              <SchedulingRoomDemo />
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. The bot works inside the CRM */}
      <section className="py-20 bg-brand-deep">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="text-3xl md:text-5xl font-black text-center mb-4">
              עובד AI <span className="text-gradient">שיושב בתוך ה-CRM</span>
            </h2>
            <div className="mb-12" />
          </Reveal>
          <div className="grid md:grid-cols-3 gap-6">
            {botInCrm.map((c, i) => (
              <Reveal key={c.title} delay={i * 0.1}>
                <div className="glass-panel h-full p-7 rounded-2xl border border-white/5">
                  <div className="w-12 h-12 rounded-xl bg-brand-primary/15 flex items-center justify-center mb-5">
                    <c.icon className="w-6 h-6 text-brand-accent" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{c.title}</h3>
                  <p className="text-gray-400 leading-relaxed">{c.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Ask in Hebrew + reports */}
      <section className="py-20 bg-brand-dark">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-10 items-center">
          <Reveal>
            <div className="rounded-3xl glass-panel border border-white/10 p-6">
              <div className="flex items-center gap-2 rounded-xl bg-brand-deep/80 border border-white/10 px-4 py-3 mb-4">
                <Search className="w-4 h-4 text-brand-accent" />
                <span className="text-sm text-white">מי התעניין בדירת 4 חדרים בבית שמש החודש?</span>
              </div>
              <div className="space-y-2 mb-6">
                {["משה כהן · עד ₪2,000,000 · צעד הבא מחר", "דוד לוי · עד ₪1,850,000 · חזור אליי", "יוסף מזרחי · עד ₪2,200,000 · פגישה ביום ג׳"].map((r) => (
                  <div key={r} className="text-xs rounded-lg bg-white/5 border border-white/10 px-3 py-2 text-gray-200">{r}</div>
                ))}
              </div>
              <div className="text-xs text-gray-400 mb-2 font-bold">משפך לידים החודש</div>
              {[
                { l: "לידים חדשים", w: 100 },
                { l: "שיחה ראשונה", w: 78 },
                { l: "פגישה", w: 46 },
                { l: "עסקה", w: 21 },
              ].map((f) => (
                <div key={f.l} className="flex items-center gap-3 mb-1.5">
                  <span className="w-24 text-[11px] text-gray-400">{f.l}</span>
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
              <h2 className="text-3xl md:text-5xl font-black mb-5 leading-tight">
                רואים בדיוק <span className="text-gradient">איפה הלידים נופלים</span>
              </h2>
              <p className="text-lg text-gray-300 leading-relaxed mb-6">
                שואלים בעברית ומקבלים רשימה. משפך, סיבות אובדן, ואיזו מודעה מביאה לקוחות.
              </p>
              <div className="flex items-center gap-2 text-gray-400">
                <MessageSquareText className="w-5 h-5 text-brand-accent" /> ועוזר AI שמבצע משימות: &quot;תסכם לי את הלידים מהשבוע&quot;
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 7. One system */}
      <section className="py-20 bg-brand-deep">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Reveal>
            <h2 className="text-3xl md:text-5xl font-black mb-4">
              הטלפון, הלקוחות והבוט. <span className="text-gradient">מערכת אחת.</span>
            </h2>
            <div className="mb-12" />
          </Reveal>
          <Reveal delay={0.1}>
            <div className="flex flex-col md:flex-row items-center justify-center gap-4">
              {["מרכזייה בענן", "CRM ולידים", "עובד AI"].map((b, i) => (
                <div key={b} className="flex items-center gap-4">
                  <div className="glass-panel rounded-2xl border border-white/10 px-8 py-6 text-xl font-bold text-white min-w-[180px]">{b}</div>
                  {i < 2 && <span className="text-3xl text-brand-accent font-black">+</span>}
                </div>
              ))}
              <span className="text-3xl text-brand-accent font-black">=</span>
              <div className="rounded-2xl bg-brand-primary text-brand-navy px-8 py-6 text-xl font-black">בוטיפון</div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 8. Fits your business */}
      <section className="py-20 bg-brand-dark">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="text-3xl md:text-4xl font-black text-center mb-12">מותאם לעסק שלך, מהיום הראשון</h2>
          </Reveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {fits.map((f, i) => (
              <Reveal key={f.text} delay={i * 0.06}>
                <div className="flex items-start gap-3 rounded-2xl bg-white/[0.03] border border-white/10 p-5 h-full">
                  <f.icon className="w-5 h-5 text-brand-accent shrink-0 mt-0.5" />
                  <span className="text-gray-200">{f.text}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Recording law (careful wording) */}
      <section className="py-14 bg-brand-deep">
        <div className="max-w-4xl mx-auto px-4">
          <Reveal>
            <div className="rounded-3xl border border-brand-primary/30 bg-brand-primary/5 p-7 md:p-9">
              <h2 className="text-2xl font-bold text-white mb-3">חוק הקלטת השיחות</h2>
              <p className="text-gray-300 leading-relaxed">
                החוק צפוי להיכנס לתוקף במרץ 2027, ויחול על סוגי עסקאות מסוימים שנסגרות בטלפון. חל עליכם? אצלנו כל שיחה ממילא
                מוקלטת, נשמרת בענן, ואפשר לשלוף אותה מכרטיס הלקוח.
              </p>
              <p className="text-xs text-gray-500 mt-4">המידע כללי ואינו ייעוץ משפטי. תחולת החוק תלויה בסוג העסקה.</p>
            </div>
          </Reveal>
        </div>
      </section>

      <DemoSection page="/crm" />
      <VideoSection page="/crm" />
      <FaqSection items={faq} />
      <CtaSection
        title="רוצים לראות את השיחה שלכם הופכת לכרטיס?"
        subtitle="15 דקות של הדגמה. מתקשרים, הכרטיס קופץ, מנתקים, והכול כבר כתוב."
      />
    </>
  );
}
