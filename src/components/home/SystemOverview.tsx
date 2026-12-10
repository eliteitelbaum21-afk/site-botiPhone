import Link from "next/link";
import { ArrowLeft, Bot, ContactRound, PhoneCall } from "lucide-react";
import Reveal from "@/components/Reveal";

/* 64px looping glyphs (CSS only, fixed size) */

function PhoneGlyph() {
  return (
    <div className="relative h-16 w-16" aria-hidden>
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 64 64">
        {[12, 32, 52].map((x, i) => (
          <line key={x} x1="32" y1="24" x2={x} y2="54" stroke="#a77b25" strokeWidth="1.5" className="mini-pulse" style={{ animationDelay: `${i * 0.4}s` }} />
        ))}
      </svg>
      <span className="absolute left-1/2 top-0 -translate-x-1/2 flex h-7 w-7 items-center justify-center rounded-full bg-brand-dark">
        <span className="hero-ring absolute inset-0 rounded-full border border-brand-primary" />
        <PhoneCall className="h-3.5 w-3.5 text-brand-accent" />
      </span>
      {[12, 32, 52].map((x, i) => (
        <span
          key={x}
          className="mini-pulse absolute bottom-0 h-3 w-3 -translate-x-1/2 rounded-full bg-brand-primary"
          style={{ left: `${(x / 64) * 100}%`, animationDelay: `${i * 0.4}s` }}
        />
      ))}
    </div>
  );
}

function CardGlyph() {
  return (
    <div className="flex h-16 w-16 flex-col justify-center gap-1.5 rounded-xl bg-brand-dark p-2.5" aria-hidden>
      <span className="h-2 w-7 rounded bg-white/70" />
      {[0, 0.6, 1.2].map((d, i) => (
        <span key={i} className="h-2 w-full rounded bg-white/10 overflow-hidden">
          <span className="mini-fill block h-full rounded bg-brand-primary" style={{ animationDelay: `${d}s` }} />
        </span>
      ))}
    </div>
  );
}

function BotGlyph() {
  return (
    <div className="flex h-16 w-16 flex-col items-center justify-center gap-1.5 rounded-full bg-brand-dark" aria-hidden>
      <Bot className="h-5 w-5 text-brand-accent" />
      <span className="hero-eq flex h-4 items-end gap-[2px]">
        {[0, 0.2, 0.4, 0.1, 0.3].map((d, i) => (
          <i key={i} className="block h-full w-[3px] rounded-full bg-brand-accent" style={{ animationDelay: `${d}s` }} />
        ))}
      </span>
    </div>
  );
}

const parts = [
  { glyph: <PhoneGlyph />, icon: PhoneCall, title: "הטלפון", text: "מרכזייה, IVR ונציגים. עם המספר שלכם.", href: "/cloud-pbx" },
  { glyph: <CardGlyph />, icon: ContactRound, title: "הלקוחות", text: "כרטיס שממלא את עצמו מהשיחה.", href: "/crm" },
  { glyph: <BotGlyph />, icon: Bot, title: "הבוט", text: "עונה, מתקשר ומתאם. בעברית.", href: "/voice-bot" },
];

/** Home: one system, three parts (ivory chapter). */
export default function SystemOverview() {
  return (
    <section className="section-pad bg-brand-ivory text-brand-dark">
      <div className="container-site">
        <Reveal>
          <h2 className="text-[1.75rem] leading-[1.15] sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-center mb-10 sm:mb-14">
            הטלפון, הלקוחות והבוט. <span className="text-[#a77b25]">מערכת אחת.</span>
          </h2>
        </Reveal>
        <div className="grid gap-3 sm:gap-5 md:grid-cols-3">
          {parts.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.05} className="h-full">
              <Link
                href={p.href}
                className="group card-ivory h-full p-4 sm:p-7 flex md:flex-col items-center md:items-start gap-4 md:gap-5 hover:border-[#a77b25]/40 transition-colors"
              >
                <span className="shrink-0">{p.glyph}</span>
                <span className="min-w-0 flex-1">
                  <span className="block text-xl sm:text-2xl font-extrabold">{p.title}</span>
                  <span className="block mt-1 text-[15px] text-brand-dark/65 leading-snug">{p.text}</span>
                </span>
                <ArrowLeft className="h-5 w-5 shrink-0 text-[#a77b25] md:hidden" />
                <span className="hidden md:inline-flex items-center gap-1 text-sm font-bold text-[#a77b25]">
                  למידע נוסף <ArrowLeft className="h-4 w-4" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
