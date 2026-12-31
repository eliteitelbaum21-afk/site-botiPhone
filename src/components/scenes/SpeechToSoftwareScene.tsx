"use client";

import { useRef } from "react";
import { Check, Mic, MonitorSmartphone, PhoneCall } from "lucide-react";
import SceneFrame from "./SceneFrame";
import { useSceneClock } from "./useSceneClock";

/**
 * /phone-system hero: a sales agent calls the line and reports a sale by voice. As he speaks,
 * the business's own software fills field by field, then the line reads back a confirmation. Loops.
 * Fixed heights; only opacity and transform animate.
 */

const END = 44;

const WORDS = [
  { text: "אני רוצה לדווח על מכירה.", at: 3 },
  { text: "לקוח: מאפיית השקד,", at: 7 },
  { text: "20 ארגזים של לחמניות,", at: 10.5 },
  { text: "אספקה ביום שלישי.", at: 14 },
];

const FIELDS = [
  { label: "סוג", value: "דיווח מכירה", at: 5 },
  { label: "לקוח", value: "מאפיית השקד", at: 9 },
  { label: "מוצר וכמות", value: "לחמניות · 20 ארגזים", at: 12.5 },
  { label: "אספקה", value: "יום שלישי", at: 16 },
];

const WAVE = [6, 11, 16, 9, 18, 12, 7, 14, 19, 10, 8, 15];

export default function SpeechToSoftwareScene() {
  const ref = useRef<HTMLDivElement>(null);
  const t = useSceneClock(END, 250, 30, ref);

  const reset = t <= 1 || t >= 41;
  const speaking = t >= 3 && t < 17;
  const saved = t >= 19;
  const reply = t >= 22;

  return (
    <SceneFrame ref={ref} label="הדגמה: סוכן מתקשר ומדווח על מכירה בדיבור, והשדות בתוכנה של העסק מתמלאים תוך כדי, ואז הקו מקריא אישור">
      <div className={`absolute inset-0 p-3 sm:p-4 flex flex-col gap-2 sm:gap-2.5 transition-opacity duration-500 ${reset ? "opacity-0" : "opacity-100"}`}>
        {/* phone side */}
        <div className="h-[136px] sm:h-[168px] shrink-0 rounded-2xl border border-white/10 bg-black/20 p-3">
          <div className="flex h-9 items-center gap-2.5">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-300">
              <PhoneCall className="h-4 w-4" />
            </span>
            <div className="min-w-0 flex-1">
              <div className="truncate text-sm font-bold text-white">סוכן מכירות · בשיחה</div>
            </div>
            <span className="flex h-6 items-end gap-[3px]">
              {WAVE.map((h, i) => (
                <i
                  key={i}
                  className={`block w-[3px] rounded-full transition-[transform,background-color] duration-200 ${speaking ? "bg-emerald-300/80" : "bg-white/15"}`}
                  style={{ height: `${h}px`, transform: `scaleY(${speaking ? 0.35 + (((t * 7 + i * 3) % 10) / 10) * 0.75 : 0.25})`, transformOrigin: "bottom" }}
                />
              ))}
            </span>
          </div>
          <div className="mt-2 flex h-[74px] sm:h-[100px] flex-wrap content-start gap-x-1.5 gap-y-1 overflow-hidden">
            {WORDS.map((w) => (
              <span
                key={w.text}
                className={`text-[13px] sm:text-[15px] leading-snug text-white transition-[opacity,transform] duration-500 ${
                  t >= w.at ? "opacity-100 translate-y-0" : "opacity-0 translate-y-1"
                }`}
              >
                {w.text}
              </span>
            ))}
          </div>
        </div>

        {/* connector */}
        <div className="flex h-6 shrink-0 items-center justify-center gap-2 text-[11px] font-bold text-brand-accent">
          <Mic className="h-3.5 w-3.5" /> הקו מבין ומעדכן את התוכנה שלכם
        </div>

        {/* software side */}
        <div
          className={`flex-1 rounded-2xl border p-3 transition-[border-color] duration-500 ${
            saved ? "border-brand-primary/50 bg-brand-primary/[0.06]" : "border-white/10 bg-white/[0.03]"
          }`}
        >
          <div className="flex h-6 items-center gap-2">
            <MonitorSmartphone className="h-4 w-4 text-gray-300" />
            <span className="text-xs font-bold text-white">התוכנה של העסק · מכירה חדשה</span>
            <span className={`ms-auto flex items-center gap-1 text-[10px] font-bold text-emerald-300 transition-opacity ${saved ? "opacity-100" : "opacity-0"}`}>
              <Check className="h-3 w-3" strokeWidth={3} /> נשמר
            </span>
          </div>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {FIELDS.map((f) => {
              const on = t >= f.at;
              return (
                <div key={f.label} className="h-[48px] sm:h-[54px] rounded-xl border border-white/10 bg-black/20 px-2.5 py-1.5">
                  <div className="text-[10px] text-gray-400">{f.label}</div>
                  <div className={`truncate text-[12px] sm:text-[13px] font-bold text-white transition-opacity duration-300 ${on ? "opacity-100" : "opacity-0"}`}>{f.value}</div>
                </div>
              );
            })}
          </div>
          <div
            className={`mt-2 flex h-9 sm:h-10 items-center gap-2 rounded-xl border border-white/10 bg-brand-secondary/30 px-3 transition-[opacity,transform] duration-500 ${
              reply ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
            }`}
          >
            <PhoneCall className="h-3.5 w-3.5 shrink-0 text-brand-accent" />
            <span className="truncate text-[12px] text-white">הקו: &quot;רשמתי 20 ארגזים למאפיית השקד, לשלישי.&quot;</span>
          </div>
        </div>
      </div>
    </SceneFrame>
  );
}
