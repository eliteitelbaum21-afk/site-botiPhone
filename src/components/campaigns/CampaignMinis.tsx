"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { useReducedMotion } from "framer-motion";
import { Bot, CalendarCheck, Check, Megaphone, Mic, PhoneForwarded, UserRound } from "lucide-react";

/**
 * Small looping illustrations for /campaigns. Every mini lives in a box of
 * fixed height; only opacity, colour and transform change. Demo data only.
 */

/** A frame counter that loops 0..end-1, pauses off-screen, and freezes on `still` under reduced motion. */
function useLoop(end: number, ms: number, still: number) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [t, setT] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (reduce || !visible) return;
    const id = setInterval(() => {
      if (!document.hidden) setT((v) => (v + 1) % end);
    }, ms);
    return () => clearInterval(id);
  }, [reduce, visible, end, ms]);

  return { ref, t: reduce ? still : t };
}

const fade = (on: boolean) => `transition-all duration-500 ${on ? "opacity-100 translate-y-0" : "opacity-0 translate-y-1"}`;

/* ── 1. AI call: three bubbles in fixed slots, then "transferred" ── */
export function AiCallMini() {
  const { ref, t } = useLoop(14, 600, 10);
  const lines = [
    { who: "bot", text: "שלום, עדיין מחפשים דירה?" },
    { who: "caller", text: "כן, מחפשים 4 חדרים" },
    { who: "bot", text: "מעולה, מעביר אותך לנציג" },
  ];
  return (
    <div ref={ref} className="relative h-[176px] w-full overflow-hidden" aria-hidden>
      {lines.map((l, i) => (
        <div
          key={i}
          className={`absolute inset-x-0 h-9 flex ${l.who === "bot" ? "justify-start" : "justify-end"} ${fade(t >= 1 + i * 3)}`}
          style={{ top: `${i * 2.75}rem` }}
        >
          <span
            className={`max-w-[88%] truncate rounded-xl px-3 py-2 text-[12px] leading-5 ${
              l.who === "bot" ? "bg-brand-secondary/40 text-white" : "bg-white/10 text-white/90"
            }`}
          >
            {l.text}
          </span>
        </div>
      ))}
      <div className={`absolute bottom-1 inset-x-0 flex justify-center ${fade(t >= 10)}`}>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-primary px-3 py-1.5 text-[12px] font-bold text-brand-navy">
          <PhoneForwarded className="h-3.5 w-3.5" /> הועבר לנציג
        </span>
      </div>
    </div>
  );
}

/* ── 2. Personal voice message: a wave, then the name in gold ── */
export function PersonalMini() {
  const { ref, t } = useLoop(12, 600, 8);
  const names = ["משה", "רחל", "דוד"];
  const name = names[Math.floor(t / 4) % names.length];
  return (
    <div ref={ref} className="relative h-[176px] w-full flex flex-col items-center justify-center gap-5" aria-hidden>
      <div className="hero-eq flex items-end gap-[4px] h-12">
        {[0.1, 0.35, 0.2, 0.5, 0.3, 0.6, 0.15, 0.45, 0.25, 0.55, 0.05, 0.4].map((d, i) => (
          <i key={i} className="block w-[4px] h-full rounded-full bg-brand-accent" style={{ animationDelay: `${d}s` }} />
        ))}
      </div>
      <div className="h-6 text-[15px] text-white/85 whitespace-nowrap">
        שלום <b key={name} className="text-brand-accent font-black inline-block w-[2.6rem] text-center">{name}</b>, התור שלך מחר ב-10:00
      </div>
    </div>
  );
}

/* ── 3. Recorded message: record once → a fan of calls → "press 1" ── */
export function RecordedMini() {
  const { ref, t } = useLoop(12, 500, 9);
  const fanOn = t >= 3;
  const keyOn = t >= 8;
  const ends = [10, 26, 42, 58, 74, 90];
  return (
    <div ref={ref} className="relative h-[176px] w-full" aria-hidden>
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        {ends.map((x, i) => (
          <line
            key={x}
            x1="50"
            y1="30"
            x2={x}
            y2="78"
            stroke="#c99a3e"
            strokeWidth="0.6"
            vectorEffect="non-scaling-stroke"
            className="transition-opacity duration-500"
            style={{ opacity: fanOn ? 0.55 : 0.08, transitionDelay: `${i * 60}ms` }}
          />
        ))}
      </svg>
      <div className="absolute left-1/2 top-[8%] -translate-x-1/2">
        <span className={`relative flex h-12 w-12 items-center justify-center rounded-full ${t < 3 ? "bg-red-500" : "bg-brand-card border border-white/15"} transition-colors`}>
          {t < 3 && <span className="hero-ring absolute inset-0 rounded-full border-2 border-red-500" />}
          <Mic className="h-5 w-5 text-white" />
        </span>
      </div>
      {ends.map((x) => (
        <span
          key={x}
          className={`absolute top-[78%] h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full transition-colors duration-500 ${fanOn ? "bg-brand-accent" : "bg-white/15"}`}
          style={{ left: `${x}%` }}
        />
      ))}
      <span
        className={`absolute bottom-0 left-1/2 -translate-x-1/2 inline-flex h-7 items-center gap-1.5 rounded-full px-3 text-[12px] font-bold transition-all duration-500 ${
          keyOn ? "bg-brand-primary text-brand-navy" : "bg-white/5 text-white/40"
        }`}
      >
        <span className="flex h-5 w-5 items-center justify-center rounded-md bg-brand-navy/15">1</span> לפרטים הקישו 1
      </span>
    </div>
  );
}

/* ── 4. Scheduling: the bot fills a small week calendar ── */
export function SchedulingMini() {
  const slots = [0, 6, 12, 3, 9, 14, 1, 11];
  const { ref, t } = useLoop(slots.length + 4, 650, slots.length);
  const booked = Math.min(t, slots.length);
  return (
    <div ref={ref} className="relative h-[176px] w-full flex flex-col justify-center" aria-hidden>
      <div className="flex items-center gap-2 h-6 mb-2 text-[12px] text-white/75">
        <Bot className="h-4 w-4 text-brand-accent" />
        <span className="truncate">{booked < slots.length ? "הבוט מתקשר ובודק מתי נוח…" : "כולם ביומן"}</span>
      </div>
      <div className="grid grid-cols-5 gap-1.5">
        {["א׳", "ב׳", "ג׳", "ד׳", "ה׳"].map((d) => (
          <span key={d} className="text-center text-[11px] text-white/50">{d}</span>
        ))}
        {Array.from({ length: 15 }, (_, i) => {
          const k = slots.indexOf(i);
          const on = k >= 0 && k < booked;
          return (
            <span
              key={i}
              className={`h-7 rounded-md border flex items-center justify-center transition-colors duration-500 ${
                on ? "bg-brand-primary/85 border-brand-primary" : "bg-brand-deep/60 border-white/5"
              }`}
            >
              {on && <Check className="h-3.5 w-3.5 text-brand-navy" />}
            </span>
          );
        })}
      </div>
    </div>
  );
}

export interface CampaignType {
  id: string;
  title: string;
  text: string;
  icon: ReactNode;
  mini: ReactNode;
}

export const campaignTypes: CampaignType[] = [
  {
    id: "ai",
    title: "שיחת AI",
    text: "הבוט מנהל שיחה, שואל שאלות סינון ומעביר לנציג רק מי שמעוניין.",
    icon: <Bot className="h-5 w-5" />,
    mini: <AiCallMini />,
  },
  {
    id: "personal",
    title: "הודעה אישית בקול",
    text: "כל אחד שומע את השם שלו ואת הפרטים שלו.",
    icon: <UserRound className="h-5 w-5" />,
    mini: <PersonalMini />,
  },
  {
    id: "recorded",
    title: "הודעה מוקלטת",
    text: "מקליטים פעם אחת, ואלפים שומעים. אפשר \"הקש 1\".",
    icon: <Megaphone className="h-5 w-5" />,
    mini: <RecordedMini />,
  },
  {
    id: "scheduling",
    title: "תיאום פגישות",
    text: "הבוט מתקשר לכולם, בודק מתי נוח, וקובע ביומן.",
    icon: <CalendarCheck className="h-5 w-5" />,
    mini: <SchedulingMini />,
  },
];

/** Mobile: a snap carousel of cards. Desktop: tabs with one panel of fixed height. */
export function CampaignTypes() {
  const [active, setActive] = useState(0);
  const current = campaignTypes[active];
  return (
    <>
      <div className="lg:hidden -mx-5 sm:-mx-8 px-5 sm:px-8 flex gap-3 overflow-x-auto snap-x snap-mandatory pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {campaignTypes.map((c) => (
          <article key={c.id} className="card-lux snap-start shrink-0 w-[82%] sm:w-[60%] p-5">
            <div className="flex items-center gap-3 mb-2">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-b from-brand-primary/25 to-brand-primary/5 ring-1 ring-inset ring-brand-primary/30 text-brand-accent">
                {c.icon}
              </span>
              <h3 className="text-lg font-bold text-white">{c.title}</h3>
            </div>
            <p className="h-12 text-sm text-white/65 leading-relaxed line-clamp-2">{c.text}</p>
            <div className="mt-3 rounded-xl bg-brand-deep/60 border border-white/5 px-3">{c.mini}</div>
          </article>
        ))}
      </div>
      <p className="lg:hidden mt-1 text-center text-[12px] text-white/45">החליקו לסוגים נוספים ←</p>

      <div className="hidden lg:grid grid-cols-[1fr_1.3fr] gap-8 items-stretch">
        <div role="tablist" aria-label="סוגי קמפיינים" className="flex flex-col gap-3">
          {campaignTypes.map((c, i) => (
            <button
              key={c.id}
              role="tab"
              type="button"
              aria-selected={i === active}
              onClick={() => setActive(i)}
              className={`text-right card-lux p-5 flex items-start gap-4 transition-colors ${
                i === active ? "!border-brand-primary/50 bg-brand-primary/10" : "hover:border-brand-primary/30"
              }`}
            >
              <span
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                  i === active ? "bg-brand-primary text-brand-navy" : "bg-brand-primary/15 text-brand-accent"
                }`}
              >
                {c.icon}
              </span>
              <span className="min-w-0">
                <span className="block text-lg font-bold text-white">{c.title}</span>
                <span className="block text-[15px] text-white/60 leading-relaxed">{c.text}</span>
              </span>
            </button>
          ))}
        </div>
        <div role="tabpanel" className="card-lux p-8 flex flex-col items-center justify-center bg-[radial-gradient(60%_60%_at_50%_50%,rgba(59,99,167,0.18),transparent_70%)]">
          <div className="w-full max-w-sm">
            <div className="flex items-center gap-2 mb-4 text-white">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-primary text-brand-navy [&_svg]:h-4 [&_svg]:w-4">{current.icon}</span>
              <span className="font-bold">{current.title}</span>
              <span className="ms-auto text-[12px] text-white/45">הדגמה</span>
            </div>
            <div className="h-[176px] rounded-xl bg-brand-deep/60 border border-white/5 px-4" key={current.id}>
              {current.mini}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

/* ── Live board: bars without values ── */
export function LiveBoardMini() {
  const rows = [
    { l: "חויגו", w: "100%", d: "0s" },
    { l: "ענו", w: "64%", d: "0.3s" },
    { l: "מעוניינים", w: "30%", d: "0.6s" },
    { l: "הועברו", w: "18%", d: "0.9s" },
  ];
  return (
    <div className="card-lux p-5 sm:p-7" aria-label="הדגמה: לוח קמפיין חי">
      <div className="flex items-center justify-between mb-5">
        <span className="font-bold text-white">קמפיין: לידים מהחודש</span>
        <span className="inline-flex items-center gap-1.5 text-[12px] text-white/60">
          <span className="mini-pulse h-2 w-2 rounded-full bg-emerald-400" /> חי · הדגמה
        </span>
      </div>
      <div className="space-y-3">
        {rows.map((r) => (
          <div key={r.l} className="grid grid-cols-[5.5rem_1fr] items-center gap-3">
            <span className="text-[13px] text-white/70">{r.l}</span>
            <div className="h-3 rounded-full bg-white/5 overflow-hidden">
              <div className="h-full" style={{ width: r.w }}>
                <div className="mini-fill h-full rounded-full bg-gradient-to-l from-brand-primary to-brand-secondary" style={{ animationDelay: r.d }} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── Hero placeholder: fixed box; the lead replaces it with <DialerScene /> ── */
export function CampaignHeroPlaceholder() {
  const buckets = ["מעוניין", "חזור אליי", "לא ענה", "הסר"];
  const lines = Array.from({ length: 12 }, (_, i) => i);
  return (
    <div
      dir="rtl"
      role="img"
      aria-label="הדגמה: הבוט מתקשר להרבה אנשים במקביל, וכל תשובה נוחתת בקבוצה שלה"
      className="relative w-full h-[420px] sm:h-[480px] overflow-hidden rounded-[1.75rem] border border-white/10 bg-gradient-to-b from-[#0f2747] to-brand-deep shadow-[0_40px_100px_-30px_rgba(0,0,0,0.8)]"
    >
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
        {lines.map((i) => {
          const x = 12.5 + (i % 4) * 25;
          const bend = (i % 3) * 6 - 6;
          return (
            <path
              key={i}
              d={`M 50 26 C ${50 + bend} 50, ${x} 52, ${x} 74`}
              fill="none"
              stroke="#c99a3e"
              strokeOpacity="0.28"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
            />
          );
        })}
        {lines.map((i) => {
          const x = 12.5 + (i % 4) * 25;
          const bend = (i % 3) * 6 - 6;
          return (
            <path
              key={`p${i}`}
              className="hero-signal-pulse"
              style={{ animationDelay: `${(i * 0.37) % 4.5}s` }}
              d={`M 50 26 C ${50 + bend} 50, ${x} 52, ${x} 74`}
              fill="none"
              stroke="#f1dda6"
              strokeWidth="2.5"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              pathLength={100}
            />
          );
        })}
      </svg>
      <div className="absolute left-1/2 top-[8%] -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="relative flex h-16 w-16 items-center justify-center rounded-full border border-brand-primary/50 bg-brand-card">
          <span className="hero-ring absolute inset-0 rounded-full border border-brand-primary/60" />
          <Bot className="h-7 w-7 text-brand-accent" />
        </span>
      </div>
      <div className="absolute inset-x-3 bottom-4 grid grid-cols-4 gap-2">
        {buckets.map((b, i) => (
          <div key={b} className="rounded-xl border border-white/10 bg-white/5 px-1 pt-2 pb-2.5 text-center">
            <div className="mb-2 flex h-10 flex-wrap content-end justify-center gap-1 px-1">
              {Array.from({ length: [9, 6, 7, 3][i] }, (_, k) => (
                <span
                  key={k}
                  className={`mini-pulse h-2 w-2 rounded-full ${i === 0 ? "bg-brand-primary" : i === 3 ? "bg-white/25" : "bg-brand-secondary"}`}
                  style={{ animationDelay: `${(k * 0.3 + i * 0.5) % 2.4}s` }}
                />
              ))}
            </div>
            <div className={`text-[11px] sm:text-xs font-bold truncate ${i === 0 ? "text-brand-accent" : "text-white/75"}`}>{b}</div>
          </div>
        ))}
      </div>
      <span className="absolute top-3 right-4 text-[11px] text-white/45">הדגמה</span>
    </div>
  );
}
