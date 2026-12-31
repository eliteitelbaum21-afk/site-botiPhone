"use client";

import { useRef } from "react";
import { Brain, CalendarClock, Check, ListChecks, PhoneOff, Sparkles, Star } from "lucide-react";
import SceneFrame from "./SceneFrame";
import { useSceneClock } from "./useSceneClock";

/**
 * /call-summaries hero: a call with a known customer ends, the AI recalls what it already knows
 * about him, writes the summary line by line, opens a follow-up task and scores the call. Loops.
 * Fixed heights everywhere; only opacity and transform animate.
 */

const END = 44;

const LINES = [
  { label: "מה רצה", text: "דירת 4 חדרים במרכז, עד 2.4 מיליון", at: 12 },
  { label: "מה סוכם", text: "נשלח לו היום 3 נכסים מתאימים", at: 14.5 },
  { label: "הצעד הבא", text: "סיור בנכסים ביום ראשון", at: 17 },
];

const WAVE = [5, 9, 14, 8, 17, 11, 6, 13, 18, 10, 7, 15, 9, 12, 6, 16, 11, 8, 14, 7];

export default function CallSummaryScene() {
  const ref = useRef<HTMLDivElement>(null);
  const t = useSceneClock(END, 250, 30, ref);

  const reset = t <= 1 || t >= 41;
  const calling = t < 5;
  const recall = t >= 6;
  const summary = t >= 10;
  const task = t >= 21;
  const score = t >= 24;

  return (
    <SceneFrame ref={ref} label="הדגמה: שיחה עם לקוח מסתיימת, ה-AI נזכר במה שהוא יודע על הלקוח, כותב סיכום, פותח משימת המשך ונותן ציון לשיחה">
      <div className={`absolute inset-0 p-3 sm:p-4 flex flex-col gap-2 sm:gap-2.5 transition-opacity duration-500 ${reset ? "opacity-0" : "opacity-100"}`}>
        {/* call bar */}
        <div className="flex h-14 sm:h-16 shrink-0 items-center gap-3 rounded-2xl border border-white/10 bg-black/20 px-3">
          <span
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-sm font-black transition-colors duration-500 ${
              calling ? "bg-emerald-500/20 text-emerald-300" : "bg-white/10 text-white"
            }`}
          >
            מכ
          </span>
          <div className="min-w-0 flex-1">
            <div className="h-5 truncate text-sm font-bold text-white">משה כהן · לקוח קיים</div>
            <div className="relative h-5">
              <div className={`absolute inset-0 flex items-end gap-[3px] transition-opacity duration-500 ${calling ? "opacity-100" : "opacity-0"}`}>
                {WAVE.map((h, i) => (
                  <i
                    key={i}
                    className="block w-[3px] rounded-full bg-emerald-300/80 transition-transform duration-200"
                    style={{ height: `${h}px`, transform: `scaleY(${0.4 + (((t * 7 + i * 3) % 10) / 10) * 0.8})`, transformOrigin: "bottom" }}
                  />
                ))}
              </div>
              <div className={`absolute inset-0 flex items-center gap-1.5 text-[11px] text-gray-400 transition-opacity duration-500 ${calling ? "opacity-0" : "opacity-100"}`}>
                <PhoneOff className="h-3.5 w-3.5" /> השיחה הסתיימה · 04:12
              </div>
            </div>
          </div>
          <span className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-bold transition-colors duration-500 ${calling ? "bg-emerald-500/15 text-emerald-300" : "bg-white/5 text-gray-400"}`}>
            {calling ? "בשיחה" : "הסתיימה"}
          </span>
        </div>

        {/* AI knows the customer */}
        <div
          className={`flex h-10 sm:h-12 shrink-0 items-center gap-2.5 rounded-2xl border border-brand-primary/40 bg-brand-primary/10 px-3 transition-[opacity,transform] duration-500 ${
            recall ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
          }`}
        >
          <Brain className="h-5 w-5 shrink-0 text-brand-accent" strokeWidth={1.7} />
          <span className="truncate text-[12px] sm:text-[13px] text-white">
            <b className="text-brand-accent">ה-AI מכיר את משה:</b> 3 שיחות קודמות, מחפש לקנות
          </span>
        </div>

        {/* summary card */}
        <div
          className={`h-[190px] sm:h-[220px] shrink-0 rounded-2xl border p-2.5 sm:p-3 transition-[opacity,border-color] duration-500 ${
            summary ? "border-white/15 bg-white/[0.04] opacity-100" : "border-white/10 bg-white/[0.02] opacity-50"
          }`}
        >
          <div className="flex h-6 items-center gap-2">
            <Sparkles className="h-4 w-4 text-brand-accent" />
            <span className="text-xs font-bold text-white">סיכום שיחה</span>
            <span className={`ms-auto text-[10px] font-bold text-brand-accent transition-opacity ${summary ? "opacity-100" : "opacity-0"}`}>נכתב אוטומטית</span>
          </div>
          <div className="mt-2 flex flex-col gap-1.5 sm:gap-2">
            {LINES.map((l) => {
              const on = t >= l.at;
              return (
                <div key={l.label} className="h-[42px] sm:h-[50px] rounded-xl border border-white/10 bg-black/20 px-3 py-1 sm:py-1.5">
                  <div className="text-[10px] text-gray-400">{l.label}</div>
                  <div
                    className={`truncate text-[12px] sm:text-[13px] font-bold text-white transition-[opacity,transform] duration-500 ${
                      on ? "opacity-100 translate-x-0" : "opacity-0 translate-x-3"
                    }`}
                  >
                    {l.text}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* outcomes */}
        <div className="mt-auto grid h-[68px] sm:h-[76px] shrink-0 grid-cols-2 gap-2">
          <div
            className={`flex flex-col justify-center gap-1 rounded-2xl border px-3 transition-[opacity,transform,border-color] duration-500 ${
              task ? "border-brand-primary/50 bg-brand-primary/[0.08] opacity-100 scale-100" : "border-white/10 opacity-0 scale-95"
            }`}
          >
            <span className="flex items-center gap-1.5 text-[10px] font-bold text-brand-accent">
              <ListChecks className="h-3.5 w-3.5" /> משימה נפתחה
            </span>
            <span className="flex items-center gap-1.5 truncate text-[12px] font-bold text-white">
              <CalendarClock className="h-3.5 w-3.5 shrink-0 text-gray-300" /> סיור, יום א׳ 10:00
            </span>
          </div>
          <div
            className={`flex flex-col justify-center gap-1 rounded-2xl border px-3 transition-[opacity,transform,border-color] duration-500 ${
              score ? "border-brand-primary/50 bg-brand-primary/[0.08] opacity-100 scale-100" : "border-white/10 opacity-0 scale-95"
            }`}
          >
            <span className="flex items-center gap-1.5 text-[10px] font-bold text-brand-accent">
              <Star className="h-3.5 w-3.5" /> ציון לשיחה
            </span>
            <span className="flex items-center gap-1.5 text-[12px] font-bold text-white">
              <Check className="h-3.5 w-3.5 shrink-0 text-emerald-300" strokeWidth={3} /> 9 / 10 · הצגה מצוינת
            </span>
          </div>
        </div>
      </div>
    </SceneFrame>
  );
}
