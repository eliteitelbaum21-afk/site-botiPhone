"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Bot, Check, PhoneCall } from "lucide-react";

/**
 * Scheduling room ("חדר תיאום") as a loop: the bot calls each person in turn,
 * agrees a time, and the meeting lands in the week calendar. Demo data only.
 */

const PEOPLE = [
  { name: "דוד לוי", day: 0, hour: 0, label: "א׳ 10:00" },
  { name: "רחל אברהם", day: 0, hour: 1, label: "א׳ 11:00" },
  { name: "יוסף מזרחי", day: 1, hour: 0, label: "ב׳ 10:00" },
  { name: "שרה פרידמן", day: 2, hour: 2, label: "ג׳ 12:00" },
  { name: "אברהם כץ", day: 3, hour: 1, label: "ד׳ 11:00" },
  { name: "מרים גולד", day: 4, hour: 0, label: "ה׳ 10:00" },
];
const DAYS = ["א׳", "ב׳", "ג׳", "ד׳", "ה׳"];
const HOURS = ["10:00", "11:00", "12:00"];
const STEP_MS = 1300;

export default function SchedulingRoomDemo() {
  // step k: people < k are booked, person k is being called
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStep(PEOPLE.length);
      return;
    }
    const t = setInterval(() => setStep((s) => (s >= PEOPLE.length + 2 ? 0 : s + 1)), STEP_MS);
    return () => clearInterval(t);
  }, []);

  const booked = Math.min(step, PEOPLE.length);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-5 gap-4 w-full text-right" dir="rtl" aria-label="הדגמה: הבוט מתאם פגישות עם הרבה אנשים">
      <div className="sm:col-span-2 space-y-2">
        <div className="flex items-center gap-2 text-sm font-bold text-white mb-1">
          <Bot className="h-4 w-4 text-brand-accent" /> חדר תיאום · {booked}/{PEOPLE.length} נקבעו
        </div>
        {PEOPLE.map((p, i) => {
          const done = i < booked;
          const calling = i === step && step < PEOPLE.length;
          return (
            <div
              key={p.name}
              className={`flex items-center justify-between rounded-xl px-3 py-2 text-xs border transition-colors ${
                done ? "bg-brand-primary/10 border-brand-primary/30" : calling ? "bg-brand-secondary/20 border-brand-secondary/40" : "bg-white/5 border-white/10"
              }`}
            >
              <span className="text-white">{p.name}</span>
              <span className={`inline-flex items-center gap-1 ${done ? "text-brand-accent" : calling ? "text-blue-100" : "text-gray-500"}`}>
                {done ? <Check className="h-3 w-3" /> : calling ? <PhoneCall className="h-3 w-3 animate-pulse" /> : null}
                {done ? p.label : calling ? "הבוט מתקשר…" : "ממתין"}
              </span>
            </div>
          );
        })}
      </div>

      <div className="sm:col-span-3 rounded-2xl bg-white/5 border border-white/10 p-3">
        <div className="grid grid-cols-[auto_repeat(5,1fr)] gap-1 text-[10px] text-gray-400">
          <span />
          {DAYS.map((d) => (
            <span key={d} className="text-center font-bold">{d}</span>
          ))}
          {HOURS.map((h, hi) => (
            <div key={h} className="contents">
              <span className="pe-1 self-center">{h}</span>
              {DAYS.map((_, di) => {
                const idx = PEOPLE.findIndex((p) => p.day === di && p.hour === hi);
                const on = idx >= 0 && idx < booked;
                return (
                  <div key={di} className="h-10 rounded-md bg-brand-deep/60 border border-white/5 p-0.5">
                    {on && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="h-full rounded bg-brand-primary/80 text-brand-navy font-bold flex items-center justify-center text-[9px] leading-tight text-center px-0.5"
                      >
                        {PEOPLE[idx].name.split(" ")[0]}
                      </motion.div>
                    )}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
        <p className="mt-3 text-[11px] text-gray-400">נקבע על ידי הבוט · נכנס ליומן ולכרטיס של כל אחד</p>
      </div>
    </div>
  );
}
