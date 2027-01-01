"use client";

import { useRef } from "react";
import { Check, Mic, PhoneIncoming, Plug, Plus, Volume2 } from "lucide-react";
import SceneFrame from "./SceneFrame";
import { useSceneClock } from "./useSceneClock";

/**
 * /phone-system hero: the system's own screen at work. Add an extension, pick "speech",
 * add an API connection (forms, no drag-and-drop), then an incoming call runs through exactly
 * those steps. Loops. Fixed heights; only opacity, colour and transform animate.
 */

const END = 52;

const FLOW = [
  { Icon: PhoneIncoming, text: "שיחה נכנסת", at: 26 },
  { Icon: Mic, text: "דיבור: \"20 ארגזים\"", at: 29 },
  { Icon: Plug, text: "API: נשמר בתוכנה", at: 32.5 },
  { Icon: Volume2, text: "הקראה: \"רשמתי\"", at: 36 },
];

export default function SystemConsoleScene() {
  const ref = useRef<HTMLDivElement>(null);
  const t = useSceneClock(END, 250, 40, ref);

  const reset = t <= 1 || t >= 49;
  const ext = t >= 3;
  const speech = t >= 8;
  const api = t >= 13;
  const apiFilled = t >= 17;
  const saved = t >= 21;
  const live = t >= 25;

  const btn = (on: boolean) =>
    `flex h-8 items-center justify-center gap-1 rounded-lg border px-2.5 text-[11px] font-bold transition-colors duration-300 ${
      on ? "border-brand-primary/60 bg-brand-primary/20 text-white" : "border-white/10 text-gray-400"
    }`;

  return (
    <SceneFrame ref={ref} label="הדגמה: במסך המערכת מוסיפים שלוחה, בוחרים זיהוי דיבור ומוסיפים חיבור API, ואז נכנסת שיחה שעוברת בדיוק בשלבים האלה">
      <div className={`absolute inset-0 p-3 sm:p-4 flex flex-col gap-2 transition-opacity duration-500 ${reset ? "opacity-0" : "opacity-100"}`}>
        {/* top bar */}
        <div className="flex h-10 shrink-0 items-center gap-2 rounded-xl border border-white/10 bg-black/20 px-3">
          <span className="text-xs font-bold text-white">ניהול המערכת · קו דיווחים</span>
          <span className={`ms-auto flex items-center gap-1 text-[10px] font-bold transition-colors ${saved ? "text-emerald-300" : "text-gray-500"}`}>
            <Check className="h-3 w-3" strokeWidth={3} /> {saved ? "נשמר" : "טיוטה"}
          </span>
        </div>

        {/* extension form */}
        <div
          className={`h-[130px] shrink-0 rounded-xl border p-3 transition-[opacity,transform,border-color] duration-500 ${
            ext ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
          } ${speech && !api ? "border-brand-primary/50 bg-brand-primary/[0.06]" : "border-white/10 bg-white/[0.03]"}`}
        >
          <div className="flex h-5 items-center gap-2">
            <Plus className="h-3.5 w-3.5 text-brand-accent" />
            <span className="text-[12px] font-bold text-white">שלוחה 3 · דיווח מכירות</span>
          </div>
          <div className="mt-2 flex h-9 items-center rounded-lg border border-white/10 bg-black/30 px-3 text-[12px] text-white">
            &quot;על איזה מוצר ובאיזו כמות?&quot;
          </div>
          <div className="mt-2 grid grid-cols-3 gap-1.5">
            <span className={btn(false)}>הקשה</span>
            <span className={btn(speech)}>
              <Mic className="h-3 w-3" /> דיבור
            </span>
            <span className={btn(false)}>גם וגם</span>
          </div>
        </div>

        {/* API form */}
        <div
          className={`h-[116px] shrink-0 rounded-xl border p-3 transition-[opacity,transform,border-color] duration-500 ${
            api ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
          } ${api && !live ? "border-brand-primary/50 bg-brand-primary/[0.06]" : "border-white/10 bg-white/[0.03]"}`}
        >
          <div className="flex h-5 items-center gap-2">
            <Plug className="h-3.5 w-3.5 text-brand-accent" />
            <span className="text-[12px] font-bold text-white">חיבור API</span>
          </div>
          <div className="mt-2 flex h-8 items-center rounded-lg border border-white/10 bg-black/30 px-3" dir="ltr">
            <span className={`truncate text-[11px] text-gray-200 transition-opacity duration-300 ${apiFilled ? "opacity-100" : "opacity-0"}`}>
              https://your-software.co.il/api/sales
            </span>
          </div>
          <div className={`mt-2 flex h-6 items-center gap-1.5 text-[11px] text-gray-300 transition-opacity duration-300 ${apiFilled ? "opacity-100" : "opacity-0"}`}>
            שולחים: <b className="text-white">מספר מתקשר</b>·<b className="text-white">מוצר</b>·<b className="text-white">כמות</b>
          </div>
        </div>

        {/* live call through the same steps */}
        <div
          className={`flex-1 rounded-xl border p-2.5 transition-[border-color,background-color] duration-500 ${
            live ? "border-emerald-400/40 bg-emerald-500/[0.05]" : "border-white/10 bg-white/[0.02]"
          }`}
        >
          <div className="grid h-full grid-cols-2 gap-1.5">
            {FLOW.map((f) => {
              const on = t >= f.at;
              return (
                <div
                  key={f.text}
                  className={`flex items-center gap-2 rounded-lg border px-2 transition-[opacity,border-color] duration-500 ${
                    on ? "border-emerald-400/40 bg-black/20 opacity-100" : "border-white/5 opacity-30"
                  }`}
                >
                  <f.Icon className={`h-4 w-4 shrink-0 ${on ? "text-emerald-300" : "text-gray-500"}`} />
                  <span className="truncate text-[11px] sm:text-[12px] font-bold text-white">{f.text}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </SceneFrame>
  );
}
