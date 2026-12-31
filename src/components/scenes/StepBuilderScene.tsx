"use client";

import { useRef } from "react";
import { Mic, Plus, Volume2 } from "lucide-react";
import { useSceneClock } from "./useSceneClock";

/**
 * /phone-system: building the line on screen, step after step, in forms (no drag-and-drop map).
 * Two steps exist; the user clicks "add step", types a sentence, picks "the customer speaks",
 * and the line reads the sentence aloud. Loops.
 */

const END = 40;
const SENTENCE = "על איזה מוצר תרצו לדווח?";

export default function StepBuilderScene() {
  const ref = useRef<HTMLDivElement>(null);
  const t = useSceneClock(END, 250, 30, ref);

  const reset = t >= 38;
  const added = t >= 4;
  const typed = Math.max(0, Math.min(SENTENCE.length, Math.floor((t - 7) * 2.2)));
  const answerPicked = t >= 20;
  const playing = t >= 24 && t < 34;

  const steps = [
    { n: 1, say: "שלום, הגעתם לקו הדיווחים.", mode: "השמעה" },
    { n: 2, say: "מה מספר הסוכן שלכם?", mode: "הלקוח מדבר" },
  ];

  return (
    <div
      ref={ref}
      dir="rtl"
      role="img"
      aria-label="הדגמה: בונים את הקו על המסך שלב אחרי שלב: מוסיפים שלב, כותבים משפט, בוחרים שהלקוח עונה בדיבור, והקו מקריא את המשפט"
      className="relative w-full h-[380px] overflow-hidden rounded-[1.75rem] border border-white/10 bg-gradient-to-b from-[#0f2747] to-brand-deep p-4 select-none"
    >
      <div aria-hidden className={`flex h-full flex-col gap-2 transition-opacity duration-500 ${reset ? "opacity-0" : "opacity-100"}`}>
        {steps.map((s) => (
          <div key={s.n} className="flex h-14 shrink-0 items-center gap-3 rounded-xl border border-white/10 bg-black/20 px-3">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/10 text-xs font-bold text-white">{s.n}</span>
            <span className="min-w-0 flex-1 truncate text-[13px] text-white">{s.say}</span>
            <span className="shrink-0 rounded-full bg-white/5 px-2 py-0.5 text-[10px] text-gray-300">{s.mode}</span>
          </div>
        ))}

        {/* new step form */}
        <div
          className={`h-[176px] shrink-0 rounded-xl border p-3 transition-[opacity,transform,border-color] duration-500 ${
            added ? "border-brand-primary/60 bg-brand-primary/[0.07] opacity-100 translate-y-0" : "border-white/10 opacity-0 translate-y-2"
          }`}
        >
          <div className="flex h-6 items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-primary/30 text-[11px] font-bold text-white">3</span>
            <span className="text-xs font-bold text-white">שלב חדש</span>
          </div>
          <div className="mt-2 text-[10px] text-gray-400">מה הלקוח שומע</div>
          <div className="mt-1 flex h-10 items-center rounded-lg border border-white/15 bg-black/30 px-3">
            <span className="truncate text-[13px] text-white">{SENTENCE.slice(0, typed)}</span>
            {typed < SENTENCE.length && added && <i className="ms-0.5 inline-block h-4 w-px animate-pulse bg-brand-accent" />}
          </div>
          <div className="mt-2 text-[10px] text-gray-400">איך הלקוח עונה</div>
          <div className="mt-1 grid h-9 grid-cols-2 gap-2">
            <span className={`flex items-center justify-center gap-1.5 rounded-lg border text-[12px] font-bold transition-colors duration-300 ${answerPicked ? "border-brand-primary/60 bg-brand-primary/20 text-white" : "border-white/10 text-gray-400"}`}>
              <Mic className="h-3.5 w-3.5" /> בדיבור
            </span>
            <span className="flex items-center justify-center rounded-lg border border-white/10 text-[12px] font-bold text-gray-400">בהקשה</span>
          </div>
        </div>

        {/* actions */}
        <div className="mt-auto grid h-11 shrink-0 grid-cols-2 gap-2">
          <span className={`flex items-center justify-center gap-1.5 rounded-xl border text-[13px] font-bold transition-colors duration-300 ${t >= 2 && t < 5 ? "border-brand-primary/60 bg-brand-primary/20 text-white" : "border-white/10 text-gray-300"}`}>
            <Plus className="h-4 w-4" /> הוספת שלב
          </span>
          <span className={`flex items-center justify-center gap-1.5 rounded-xl border text-[13px] font-bold transition-colors duration-300 ${playing ? "border-emerald-400/50 bg-emerald-500/15 text-white" : "border-white/10 text-gray-300"}`}>
            <Volume2 className={`h-4 w-4 ${playing ? "text-emerald-300 animate-pulse" : ""}`} /> {playing ? "מקריא..." : "השמעה"}
          </span>
        </div>
      </div>
    </div>
  );
}
