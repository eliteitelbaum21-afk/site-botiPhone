"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, PhoneIncoming, Sparkles, CalendarClock } from "lucide-react";

/**
 * The CRM "show" moment, as a loop: a call rings → the customer card pops →
 * the call is transcribed like a chat → the card's fields fill themselves →
 * a "next step" is set. Demo data only (no real customer).
 */

const LINES = [
  { who: "caller", text: "שלום, אני מחפש דירת 4 חדרים בבית שמש." },
  { who: "agent", text: "בשמחה. איזה תקציב בערך?" },
  { who: "caller", text: "עד 2 מיליון. ורצוי עם מרפסת." },
] as const;

const FIELDS = [
  { label: "סוג עסקה", value: "קנייה" },
  { label: "עיר", value: "בית שמש" },
  { label: "חדרים", value: "4" },
  { label: "תקציב", value: "עד ₪2,000,000" },
];

// phase: 0 ring · 1 card · 2-4 transcript lines · 5 fields · 6 next step
const PHASES = 7;
const STEP_MS = 1600;

export default function CallToCardDemo() {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setPhase(PHASES - 1);
      return;
    }
    const t = setInterval(() => setPhase((p) => (p + 1) % (PHASES + 1)), STEP_MS);
    return () => clearInterval(t);
  }, []);

  const shownLines = Math.max(0, Math.min(LINES.length, phase - 1));
  const fieldsOn = phase >= 5;
  const nextOn = phase >= 6;
  const cardOn = phase >= 1 && phase <= PHASES - 1;
  const ringing = !cardOn;

  return (
    <div className="relative w-full max-w-md mx-auto text-right" dir="rtl" aria-label="הדגמה: שיחה נכנסת הופכת לכרטיס לקוח מלא">
      {/* Incoming call bar */}
      <div className="flex items-center gap-3 rounded-2xl bg-brand-deep/80 border border-white/10 px-4 py-3 mb-3">
        <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-brand-primary/20">
          {ringing && <span className="absolute inset-0 rounded-full border-2 border-brand-primary hero-ring" />}
          <PhoneIncoming className="h-5 w-5 text-brand-accent" />
        </span>
        <div className="flex-1">
          <div className="text-sm font-bold text-white">{ringing ? "שיחה נכנסת…" : `בשיחה · 00:${String(phase * 7).padStart(2, "0")}`}</div>
          <div className="text-xs text-gray-400">משה כהן · 050-000-0101</div>
        </div>
        <span className={`text-[11px] px-2 py-1 rounded-full ${ringing ? "bg-brand-primary text-brand-navy" : "bg-white/10 text-gray-300"}`}>
          {ringing ? "מצלצל" : "מחובר"}
        </span>
      </div>

      <AnimatePresence mode="wait">
        {cardOn ? (
          <motion.div
            key="card"
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4 }}
            className="rounded-2xl glass-panel border border-white/10 p-4 shadow-2xl shadow-black/30"
          >
            <div className="flex items-center justify-between mb-3">
              <div>
                <div className="text-base font-bold text-white">משה כהן</div>
                <div className="text-xs text-gray-400">ליד · מקור: מודעה בעיתון</div>
              </div>
              <span className="text-[11px] px-2 py-1 rounded-full bg-brand-secondary/30 text-blue-100">כרטיס קפץ אוטומטית</span>
            </div>

            <div className="flex items-start gap-2 rounded-xl bg-brand-primary/10 border border-brand-primary/20 p-2.5 mb-3">
              <Sparkles className="h-4 w-4 text-brand-accent mt-0.5 shrink-0" />
              <p className="text-xs text-gray-200 leading-relaxed">
                סיכום AI: פנה לפני חודש לגבי שכירות. היום מחפש לקנות. מעדיף קומה עם מעלית.
              </p>
            </div>

            <div className="space-y-1.5 min-h-[92px] mb-3">
              {LINES.slice(0, shownLines).map((l, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: l.who === "caller" ? 12 : -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={`text-xs rounded-xl px-3 py-1.5 w-fit max-w-[85%] ${
                    l.who === "caller" ? "bg-white/10 text-gray-200" : "bg-brand-secondary/30 text-white ms-auto"
                  }`}
                >
                  <span className="font-bold text-[10px] block opacity-70">{l.who === "caller" ? "לקוח" : "נציג"}</span>
                  {l.text}
                </motion.div>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-2 mb-3">
              {FIELDS.map((f, i) => (
                <div key={f.label} className="rounded-lg bg-white/5 border border-white/10 px-2.5 py-1.5">
                  <div className="text-[10px] text-gray-400">{f.label}</div>
                  <div className="h-5 text-xs font-bold text-white">
                    {fieldsOn && (
                      <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.15 }} className="inline-flex items-center gap-1">
                        {f.value}
                        <CheckCircle2 className="h-3 w-3 text-brand-accent" />
                      </motion.span>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className={`flex items-center gap-2 rounded-xl px-3 py-2 text-xs transition-colors ${nextOn ? "bg-brand-primary text-brand-navy font-bold" : "bg-white/5 text-gray-500"}`}>
              <CalendarClock className="h-4 w-4" />
              {nextOn ? "צעד הבא: לשלוח 3 דירות מתאימות · מחר 10:00" : "צעד הבא…"}
            </div>
          </motion.div>
        ) : (
          <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="rounded-2xl border border-dashed border-white/10 h-[360px] flex items-center justify-center text-sm text-gray-500">
            הלקוח מתקשר…
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
