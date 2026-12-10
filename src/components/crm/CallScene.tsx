"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CalendarClock, CheckCircle2, Phone, PhoneIncoming, Sparkles } from "lucide-react";

/**
 * The CRM show moment as a small film, in a box of FIXED size (nothing on the
 * page moves while it plays): a customer dials on his phone → the call travels
 * to the office → the dashboard rings → the customer card pops → the call is
 * transcribed → the card's fields fill themselves → a next step is set. Loops.
 * Demo data only.
 */

const NUMBER = "03-930-6454";
const LINES = [
  { who: "caller", text: "שלום, מחפש דירת 4 חדרים בבית שמש" },
  { who: "agent", text: "בשמחה. איזה תקציב בערך?" },
  { who: "caller", text: "עד 2 מיליון, ורצוי עם מרפסת" },
] as const;
const FIELDS = [
  { label: "סוג עסקה", value: "קנייה" },
  { label: "עיר", value: "בית שמש" },
  { label: "חדרים", value: "4" },
  { label: "תקציב", value: "₪2,000,000" },
];

const TICK = 250; // ms
// timeline in ticks
const T = {
  dialEnd: 8, // digits typed
  ringEnd: 16, // call travels + dashboard rings
  card: 16, // card pops
  line0: 19,
  line1: 23,
  line2: 27,
  hangup: 32,
  fields: 33,
  next: 38,
  end: 50,
};

export default function CallScene({ compact = false }: { compact?: boolean }) {
  const [t, setT] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setT(T.end - 2);
      return;
    }
    const id = setInterval(() => setT((v) => (v + 1) % T.end), TICK);
    return () => clearInterval(id);
  }, []);

  const digits = Math.min(NUMBER.length, Math.round((t / T.dialEnd) * NUMBER.length));
  const dialing = t < T.dialEnd;
  const calling = t >= T.dialEnd && t < T.ringEnd;
  const inCall = t >= T.ringEnd && t < T.hangup;
  const ended = t >= T.hangup;
  const cardOn = t >= T.card;
  const lines = t >= T.line2 ? 3 : t >= T.line1 ? 2 : t >= T.line0 ? 1 : 0;
  const fieldsOn = t >= T.fields;
  const nextOn = t >= T.next;
  const secs = inCall ? Math.floor(((t - T.ringEnd) * TICK) / 1000) + 1 : 0;

  return (
    <div
      dir="rtl"
      aria-label="הדגמה: לקוח מחייג, הטלפון במשרד מצלצל וכרטיס הלקוח מתמלא לבד"
      className={`relative w-full select-none ${compact ? "h-[440px]" : "h-[480px] sm:h-[520px]"}`}
    >
      {/* signal path between the phone and the screen */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
        <path d="M 84 62 C 72 40, 58 30, 44 34" fill="none" stroke="rgba(226,194,125,0.18)" strokeWidth="0.4" strokeDasharray="1.2 1.2" />
        {(calling || inCall) && (
          <motion.circle
            r="1.1"
            fill="#e2c27d"
            initial={{ offsetDistance: "0%" }}
            animate={{ offsetDistance: "100%" }}
            transition={{ duration: 1.1, repeat: Infinity, ease: "easeInOut" }}
            style={{ offsetPath: "path('M 84 62 C 72 40, 58 30, 44 34')" }}
          />
        )}
      </svg>

      {/* ── Office screen ── */}
      <div className="absolute top-0 left-0 w-[78%] sm:w-[74%] h-[88%] rounded-2xl border border-white/10 bg-gradient-to-b from-[#0f2747] to-[#0a1a33] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.7)] overflow-hidden">
        {/* window bar */}
        <div className="flex items-center gap-1.5 px-3 h-7 border-b border-white/5 bg-black/20">
          <span className="w-2 h-2 rounded-full bg-white/15" />
          <span className="w-2 h-2 rounded-full bg-white/15" />
          <span className="w-2 h-2 rounded-full bg-white/15" />
          <span className="ms-auto text-[9px] text-gray-500">botiPhone · היום שלי</span>
        </div>

        <div className="relative p-3 sm:p-4 h-[calc(100%-1.75rem)]">
          {/* incoming call toast */}
          <div
            className={`flex items-center gap-2.5 rounded-xl px-3 py-2 mb-2.5 border transition-colors duration-300 ${
              calling ? "bg-brand-primary/20 border-brand-primary/50" : "bg-white/5 border-white/10"
            }`}
          >
            <motion.span
              animate={calling ? { rotate: [0, -14, 14, -10, 10, 0] } : { rotate: 0 }}
              transition={calling ? { duration: 0.6, repeat: Infinity, repeatDelay: 0.25 } : {}}
              className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-primary/25"
            >
              {calling && <span className="absolute inset-0 rounded-full border-2 border-brand-primary hero-ring" />}
              <PhoneIncoming className="h-4 w-4 text-brand-accent" />
            </motion.span>
            <div className="min-w-0 flex-1">
              <div className="text-[11px] sm:text-xs font-bold text-white truncate">
                {dialing ? "ממתין לשיחות" : calling ? "שיחה נכנסת · משה כהן" : ended ? "השיחה הסתיימה" : `בשיחה · 00:${String(secs).padStart(2, "0")}`}
              </div>
              <div className="text-[10px] text-gray-400">050-000-0101</div>
            </div>
            {calling && <span className="text-[10px] px-2 py-0.5 rounded-full bg-brand-primary text-brand-navy font-bold">מצלצל</span>}
            {ended && <CheckCircle2 className="h-4 w-4 text-brand-accent" />}
          </div>

          {/* ghost card: the skeleton of the customer card, so the screen is never empty before the call lands */}
          <div
            aria-hidden
            className={`absolute inset-x-3 sm:inset-x-4 top-[3.9rem] bottom-3 rounded-xl border border-white/5 bg-white/[0.02] p-3 transition-opacity duration-500 ${
              cardOn ? "opacity-0" : "opacity-100"
            }`}
          >
            <div className="flex items-center justify-between mb-3">
              <div className="space-y-1.5">
                <div className="h-3 w-20 rounded bg-white/5" />
                <div className="h-2.5 w-28 rounded bg-white/5" />
              </div>
              <div className="h-4 w-14 rounded-full bg-white/5" />
            </div>
            <div className="h-7 rounded-lg bg-white/5 mb-2" />
            <div className="h-[86px] sm:h-[92px] mb-2 space-y-1.5">
              <div className="h-5 w-3/4 rounded-lg bg-white/5" />
              <div className="h-5 w-1/2 rounded-lg bg-white/5 ms-auto" />
              <div className="h-5 w-2/3 rounded-lg bg-white/5" />
            </div>
            <div className="grid grid-cols-2 gap-1.5 mb-2">
              {FIELDS.map((f) => (
                <div key={f.label} className="rounded-md border border-white/5 px-2 py-1.5 space-y-1">
                  <div className="h-2 w-10 rounded bg-white/5" />
                  <div className="h-2.5 w-14 rounded bg-white/5" />
                </div>
              ))}
            </div>
            <div className="h-7 rounded-lg bg-white/5" />
          </div>

          {/* customer card */}
          <AnimatePresence>
            {cardOn && (
              <motion.div
                key="card"
                initial={{ opacity: 0, y: 18, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ type: "spring", stiffness: 260, damping: 22 }}
                className="absolute inset-x-3 sm:inset-x-4 top-[3.9rem] bottom-3 rounded-xl border border-white/10 bg-[#0c2140]/95 p-3"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="min-w-0">
                    <div className="text-sm font-black text-white">משה כהן</div>
                    <div className="text-[10px] text-gray-400 truncate">ליד · מקור: מודעה בעיתון</div>
                  </div>
                  <span className="text-[9px] px-2 py-0.5 rounded-full bg-brand-secondary/40 text-blue-50 shrink-0">קפץ אוטומטית</span>
                </div>

                <div className="flex items-start gap-1.5 rounded-lg bg-brand-primary/10 border border-brand-primary/20 px-2 py-1.5 mb-2">
                  <Sparkles className="h-3 w-3 text-brand-accent mt-0.5 shrink-0" />
                  <p className="text-[10px] text-gray-200 leading-snug">התקשר לפני חודש על שכירות. היום מחפש לקנות.</p>
                </div>

                {/* transcript: fixed height */}
                <div className="h-[86px] sm:h-[92px] space-y-1 overflow-hidden mb-2">
                  {LINES.slice(0, lines).map((l, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`text-[10px] sm:text-[11px] rounded-lg px-2 py-1 w-fit max-w-[88%] leading-snug ${
                        l.who === "caller" ? "bg-white/10 text-gray-100" : "bg-brand-secondary/40 text-white ms-auto"
                      }`}
                    >
                      {l.text}
                    </motion.div>
                  ))}
                </div>

                <div className="grid grid-cols-2 gap-1.5 mb-2">
                  {FIELDS.map((f, i) => (
                    <div
                      key={f.label}
                      className={`rounded-md border px-2 py-1 transition-colors duration-500 ${
                        fieldsOn ? "border-brand-primary/40 bg-brand-primary/10" : "border-white/10 bg-white/5"
                      }`}
                    >
                      <div className="text-[9px] text-gray-400">{f.label}</div>
                      <div className="h-4 text-[11px] font-bold text-white">
                        {fieldsOn && (
                          <motion.span initial={{ opacity: 0, x: 6 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.18 }}>
                            {f.value}
                          </motion.span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                <div
                  className={`flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-[10px] sm:text-[11px] transition-all duration-500 ${
                    nextOn ? "bg-brand-primary text-brand-navy font-bold shadow-[0_0_24px_rgba(201,154,62,0.45)]" : "bg-white/5 text-gray-500"
                  }`}
                >
                  <CalendarClock className="h-3.5 w-3.5 shrink-0" />
                  <span className="truncate">{nextOn ? "צעד הבא: לשלוח 3 דירות · מחר 10:00" : "צעד הבא…"}</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* ── Customer's phone ── */}
      <motion.div
        animate={calling ? { y: [0, -4, 0] } : { y: 0 }}
        transition={calling ? { duration: 0.5, repeat: Infinity } : {}}
        className="absolute bottom-0 right-0 w-[34%] sm:w-[30%] max-w-[170px] aspect-[9/18] rounded-[1.6rem] border-[3px] border-[#1d3557] bg-[#06111f] shadow-[0_25px_60px_-15px_rgba(0,0,0,0.8)] overflow-hidden"
      >
        <div className="mx-auto mt-1.5 h-1.5 w-10 rounded-full bg-white/10" />
        <div className="flex flex-col items-center h-[calc(100%-0.75rem)] px-2 pt-3 pb-2">
          <div className="text-[9px] text-gray-500 mb-1">{dialing ? "מחייג" : inCall || calling ? "botiPhone" : "השיחה הסתיימה"}</div>
          <div dir="ltr" className="text-[11px] sm:text-sm font-bold text-white tracking-wide h-5">
            {NUMBER.slice(0, dialing ? digits : NUMBER.length)}
            {dialing && <span className="animate-pulse text-brand-accent">|</span>}
          </div>

          {/* keypad while dialing, voice wave in the call */}
          <div className="flex-1 w-full flex items-center justify-center">
            {dialing ? (
              <div className="grid grid-cols-3 gap-1 w-full px-1">
                {["1", "2", "3", "4", "5", "6", "7", "8", "9", "*", "0", "#"].map((k, i) => (
                  <span
                    key={k}
                    className={`aspect-square rounded-full flex items-center justify-center text-[9px] sm:text-[10px] font-bold transition-colors ${
                      i === (t * 5) % 12 ? "bg-brand-primary text-brand-navy" : "bg-white/5 text-gray-300"
                    }`}
                  >
                    {k}
                  </span>
                ))}
              </div>
            ) : inCall ? (
              <div className="hero-eq flex items-end gap-[3px] h-8">
                {[0.2, 0.5, 0.35, 0.65, 0.3, 0.55, 0.25].map((d, i) => (
                  <i key={i} className="block w-[3px] h-full rounded-full bg-brand-accent" style={{ animationDelay: `${d}s` }} />
                ))}
              </div>
            ) : calling ? (
              <span className="relative flex h-12 w-12 items-center justify-center">
                <span className="absolute inset-0 rounded-full border-2 border-brand-primary hero-ring" />
                <span className="absolute inset-2 rounded-full border border-brand-primary/50 hero-ring" style={{ animationDelay: "0.6s" }} />
                <Phone className="h-5 w-5 text-brand-accent" />
              </span>
            ) : (
              <CheckCircle2 className="h-7 w-7 text-brand-accent" />
            )}
          </div>

          <span
            className={`flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full transition-colors ${
              dialing ? "bg-emerald-500" : ended ? "bg-white/10" : "bg-red-500"
            }`}
          >
            <Phone className={`h-4 w-4 text-white ${dialing || ended ? "" : "rotate-[135deg]"}`} />
          </span>
        </div>
      </motion.div>
    </div>
  );
}
