import Link from "next/link";
import {
  ArrowLeft,
  BarChart3,
  Bot,
  CalendarCheck,
  CalendarClock,
  Headphones,
  ListTree,
  Megaphone,
  Mic,
  PhoneCall,
  ShieldBan,
  Smartphone,
  UserRound,
} from "lucide-react";
import Reveal from "@/components/Reveal";
import StepsRail from "@/components/blocks/StepsRail";

/* ───────────── Campaigns teaser (dark) ───────────── */

const campaignKinds = [
  { icon: Bot, label: "שיחת AI" },
  { icon: UserRound, label: "הודעה אישית" },
  { icon: Megaphone, label: "הודעה מוקלטת" },
  { icon: CalendarCheck, label: "תיאום פגישות" },
];

/* dots flying out of the bot: fixed offsets, transform + opacity only */
const dots = Array.from({ length: 18 }, (_, i) => {
  const a = (i / 18) * Math.PI * 2;
  const r = 110 + (i % 3) * 40;
  return { dx: Math.round(Math.cos(a) * r), dy: Math.round(Math.sin(a) * r * 0.6), delay: (i * 0.29) % 3.2 };
});

export function CampaignsTeaser() {
  return (
    <section className="section-pad relative overflow-hidden bg-brand-dark bg-[radial-gradient(60%_50%_at_50%_0%,rgba(59,99,167,0.22),transparent_70%)]">
      <div className="container-site relative">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
            <h2 className="text-[1.75rem] leading-[1.15] sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
              הבוט מתקשר. <span className="text-gradient">לאלפים, במקביל.</span>
            </h2>
            <p className="mt-4 text-base sm:text-lg text-white/70 leading-relaxed">שיחת AI, הודעה אישית בשם, הודעה מוקלטת או תיאום פגישות.</p>
          </div>
        </Reveal>

        <div className="relative mx-auto mb-10 h-40 w-full max-w-md" aria-hidden>
          <div className="absolute left-1/2 top-1/2 h-0 w-0">
            {dots.map((d, i) => (
              <span
                key={i}
                className="mini-fly absolute -left-1 -top-1 h-2 w-2 rounded-full bg-brand-accent"
                style={{ ["--dx" as string]: `${d.dx}px`, ["--dy" as string]: `${d.dy}px`, animationDelay: `${d.delay}s` }}
              />
            ))}
          </div>
          <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex h-16 w-16 items-center justify-center rounded-full border border-brand-primary/50 bg-brand-card shadow-[0_0_60px_-10px_rgba(201,154,62,0.5)]">
            <span className="hero-ring absolute inset-0 rounded-full border border-brand-primary/60" />
            <Bot className="h-7 w-7 text-brand-accent" />
          </span>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 max-w-4xl mx-auto">
          {campaignKinds.map((k, i) => (
            <Reveal key={k.label} delay={i * 0.04} className="h-full">
              <div className="card-lux h-full p-4 sm:p-5 flex flex-col items-start gap-2.5 sm:flex-row sm:items-center sm:gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-b from-brand-primary/25 to-brand-primary/5 ring-1 ring-inset ring-brand-primary/30 text-brand-accent">
                  <k.icon className="h-5 w-5" strokeWidth={1.75} />
                </span>
                <span className="font-bold text-white text-[15px] leading-snug">{k.label}</span>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-8 text-center">
          <Link href="/campaigns" className="inline-flex items-center gap-2 font-bold text-brand-accent hover:text-white transition-colors">
            לכל סוגי הקמפיינים <ArrowLeft className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ───────────── The phone system basics (ivory) ───────────── */

const basics = [
  { icon: ListTree, title: "תפריט קולי", href: "/ivr" },
  { icon: Headphones, title: "נציגים ותור", href: "/call-center" },
  { icon: Mic, title: "הקלטת שיחות", href: "/call-recording" },
  { icon: CalendarClock, title: "שעות פעילות", href: "/ivr" },
  { icon: Smartphone, title: "עונים מכל מקום", href: "/cloud-pbx" },
  { icon: BarChart3, title: "דוחות שיחות", href: "/call-center" },
  { icon: ShieldBan, title: "חסימת מספרים", href: "/ivr" },
  { icon: PhoneCall, title: "אותו מספר", href: "/pbx-migration" },
];

export function PbxBasics() {
  return (
    <section className="section-pad bg-brand-ivory text-brand-dark" id="pbx">
      <div className="container-site">
        <Reveal>
          <h2 className="text-[1.75rem] leading-[1.15] sm:text-4xl lg:text-5xl font-extrabold tracking-tight mb-10 sm:mb-14 max-w-3xl">
            וגם כל מה שמרכזייה לעסק <span className="text-[#a77b25]">צריכה.</span>
          </h2>
        </Reveal>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {basics.map((b, i) => (
            <Reveal key={b.title} delay={i * 0.03} className="h-full">
              <Link
                href={b.href}
                className="card-ivory h-full p-4 sm:p-5 flex flex-col items-start gap-2.5 sm:flex-row sm:items-center sm:gap-3 hover:border-[#a77b25]/40 transition-colors"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-dark text-brand-accent">
                  <b.icon className="h-5 w-5" strokeWidth={1.75} />
                </span>
                <span className="font-bold text-[15px] sm:text-base leading-snug">{b.title}</span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────── Moving from an old PBX (deep, gold spotlight) ───────────── */

export function MigrationBanner() {
  const steps = [{ title: "ממפים מה יש היום" }, { title: "מקימים במקביל" }, { title: "מניידים את המספר" }];
  return (
    <section className="section-pad relative overflow-hidden bg-brand-deep">
      <div className="absolute inset-0 bg-[radial-gradient(50%_70%_at_80%_100%,rgba(201,154,62,0.18),transparent_70%)] pointer-events-none" />
      <div className="container-site relative grid lg:grid-cols-[1fr_1.1fr] gap-10 items-center">
        <Reveal>
          <div>
            <h2 className="text-[1.75rem] leading-[1.15] sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
              עוברים ממרכזייה ישנה? <span className="text-gradient">שומרים על המספר.</span>
            </h2>
            <p className="mt-4 text-base sm:text-lg text-white/70 leading-relaxed">מקימים במקביל, מניידים, וזהו.</p>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link href="/pbx-migration" className="btn-gold">
                איך עובר המעבר <ArrowLeft className="w-5 h-5" />
              </Link>
              <Link href="/blog/copper-switch-off" className="text-[15px] text-brand-accent underline underline-offset-4 hover:text-white transition-colors">
                רשת הנחושת נסגרת. מה זה אומר לכם?
              </Link>
            </div>
          </div>
        </Reveal>
        <div className="card-lux p-6 sm:p-8">
          <StepsRail steps={steps} />
        </div>
      </div>
    </section>
  );
}
