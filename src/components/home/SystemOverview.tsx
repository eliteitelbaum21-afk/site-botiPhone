import Link from "next/link";
import { ArrowLeft, BarChart3, Bot, ContactRound, PhoneCall } from "lucide-react";
import Reveal from "@/components/Reveal";
import CallToCardDemo from "@/components/crm/CallToCardDemo";

const parts = [
  {
    icon: PhoneCall,
    title: "מרכזייה בענן",
    text: "מספרים, תפריט קולי, שלוחות, נציגים ותורים. שומרים על המספר, בלי חומרה.",
    href: "/cloud-pbx",
  },
  {
    icon: ContactRound,
    title: "CRM ולידים",
    text: "כרטיס לקוח שקופץ בשיחה, ומתמלא לבד מההקלטה, התמלול והסיכום.",
    href: "/crm",
  },
  {
    icon: Bot,
    title: "סוכן AI וקמפיינים",
    text: "עונה בעברית, קובע פגישות, ומחייג לאלפי מספרים ומעביר לנציג רק מי שמעוניין.",
    href: "/voice-bot",
  },
  {
    icon: BarChart3,
    title: "ניתוח ודירוג",
    text: "סיכום לכל שיחה, דירוג נציגים לפי מה שחשוב לכם, ודוחות שמראים איפה לידים נופלים.",
    href: "/call-recording",
  },
];

/** Home: what botiPhone is (one system, four parts) + the CRM show moment. */
export default function SystemOverview() {
  return (
    <section className="py-20 lg:py-28 bg-brand-deep border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <h2 className="text-3xl md:text-5xl font-black text-center mb-4">
            הטלפון, הלקוחות והבוט. <span className="text-gradient">מערכת אחת.</span>
          </h2>
          <p className="text-center text-gray-400 text-lg max-w-2xl mx-auto mb-12">
            בלי לחבר מרכזייה של ספק אחד ל-CRM של ספק אחר. הכול מדבר עם הכול, כי זו אותה מערכת.
          </p>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
          {parts.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.08}>
              <Link
                href={p.href}
                className="group block h-full glass-panel rounded-2xl border border-white/5 p-6 hover:border-brand-primary/40 transition-colors"
              >
                <div className="w-12 h-12 rounded-xl bg-brand-primary/15 flex items-center justify-center mb-4">
                  <p.icon className="w-6 h-6 text-brand-accent" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{p.title}</h3>
                <p className="text-gray-400 leading-relaxed mb-4">{p.text}</p>
                <span className="inline-flex items-center gap-1 text-sm font-bold text-brand-accent">
                  למידע נוסף <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <Reveal>
            <div>
              <div className="text-brand-accent font-bold mb-3">ככה זה נראה אצל הנציג</div>
              <h3 className="text-3xl md:text-4xl font-black mb-5 leading-tight">
                הלקוח מתקשר. <span className="text-gradient">הכרטיס שלו כבר על המסך.</span>
              </h3>
              <p className="text-lg text-gray-300 leading-relaxed mb-6">
                עוד לפני &quot;שלום&quot; הנציג רואה מי מתקשר ומה קרה עד עכשיו. בסוף השיחה ההקלטה, התמלול, הסיכום והפרטים
                שנאמרו כבר בכרטיס, ונקבע צעד הבא. אף אחד לא הקליד.
              </p>
              <Link
                href="/crm"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full font-bold bg-brand-primary text-brand-navy hover:-translate-y-0.5 transition"
              >
                ה-CRM שממלא את עצמו <ArrowLeft className="w-5 h-5" />
              </Link>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="rounded-3xl glass-panel border border-white/10 p-5 sm:p-8">
              <CallToCardDemo />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
