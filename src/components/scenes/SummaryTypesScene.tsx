"use client";

import { useRef } from "react";
import { Check, Headset, Megaphone, UserCog, X } from "lucide-react";
import { useSceneClock } from "./useSceneClock";

/**
 * /call-summaries: the same kind of call, summarized three ways. Each team defines what its summary checks.
 * Cycles sales → service → manager. Fixed height, opacity-only swaps.
 */

const TYPES = [
  {
    key: "sales",
    tab: "מכירות",
    Icon: Megaphone,
    title: "סיכום לאיש מכירות",
    rows: [
      { q: "הצגת את היתרון המרכזי?", ok: true, a: "כן, הסברת שהכול במערכת אחת" },
      { q: "שאלת על תקציב ולוח זמנים?", ok: true, a: "כן, עד חודש הבא" },
      { q: "קבעת צעד הבא?", ok: false, a: "לא. כדאי לקבוע הדגמה" },
    ],
  },
  {
    key: "service",
    tab: "שירות",
    Icon: Headset,
    title: "סיכום לנציג שירות",
    rows: [
      { q: "הבעיה נפתרה?", ok: true, a: "כן, הוגדר מחדש מספר השלוחה" },
      { q: "הלקוח יצא מרוצה?", ok: true, a: "כן, הודה בסוף השיחה" },
      { q: "צריך לחזור אליו?", ok: false, a: "לא נדרש" },
    ],
  },
  {
    key: "manager",
    tab: "מנהל",
    Icon: UserCog,
    title: "סיכום למנהל",
    rows: [
      { q: "יש סיכון לאבד את הלקוח?", ok: false, a: "לא, הלקוח יציב" },
      { q: "יש הזדמנות למכירה נוספת?", ok: true, a: "כן, מתעניין בשלוחות נוספות" },
      { q: "הנציג עמד בנוהל?", ok: true, a: "כן" },
    ],
  },
];

const PER = 16; // ticks per type

export default function SummaryTypesScene() {
  const ref = useRef<HTMLDivElement>(null);
  const t = useSceneClock(PER * TYPES.length, 250, PER - 2, ref);
  const active = Math.floor(t / PER);
  const local = t % PER;

  return (
    <div
      ref={ref}
      dir="rtl"
      role="img"
      aria-label="הדגמה: אותה שיחה מסוכמת בשלוש דרכים: לאיש מכירות, לנציג שירות ולמנהל. כל צוות מגדיר מה הסיכום שלו בודק"
      className="relative w-full h-[360px] overflow-hidden rounded-[1.75rem] border border-white/10 bg-gradient-to-b from-[#0f2747] to-brand-deep p-4 select-none"
    >
      <div aria-hidden className="flex h-full flex-col gap-3">
        <div className="grid h-11 shrink-0 grid-cols-3 gap-2">
          {TYPES.map((ty, i) => (
            <div
              key={ty.key}
              className={`flex items-center justify-center gap-1.5 rounded-xl border text-[13px] font-bold transition-colors duration-500 ${
                i === active ? "border-brand-primary/60 bg-brand-primary/15 text-white" : "border-white/10 text-gray-400"
              }`}
            >
              <ty.Icon className="h-4 w-4" /> {ty.tab}
            </div>
          ))}
        </div>
        <div className="relative flex-1">
          {TYPES.map((ty, i) => (
            <div key={ty.key} className={`absolute inset-0 flex flex-col gap-2 transition-opacity duration-500 ${i === active && local < PER - 1 ? "opacity-100" : "opacity-0"}`}>
              <div className="h-6 text-sm font-bold text-brand-accent">{ty.title}</div>
              {ty.rows.map((r, j) => {
                const on = i === active && local >= 2 + j * 2;
                return (
                  <div
                    key={r.q}
                    className={`flex h-[72px] items-center gap-3 rounded-xl border border-white/10 bg-black/20 px-3 transition-[opacity,transform] duration-500 ${
                      on ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
                    }`}
                  >
                    <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${r.ok ? "bg-emerald-500/20 text-emerald-300" : "bg-amber-500/15 text-amber-300"}`}>
                      {r.ok ? <Check className="h-4 w-4" strokeWidth={3} /> : <X className="h-4 w-4" strokeWidth={3} />}
                    </span>
                    <div className="min-w-0">
                      <div className="truncate text-[13px] font-bold text-white">{r.q}</div>
                      <div className="truncate text-[12px] text-gray-400">{r.a}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
