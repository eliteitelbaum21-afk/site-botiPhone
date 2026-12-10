"use client";

import { useRef } from "react";
import { Bot, CalendarCheck, Check, DatabaseZap } from "lucide-react";
import SceneFrame from "./SceneFrame";
import { useSceneClock } from "./useSceneClock";

/**
 * /voice-bot: "בוט שמדבר עברית".
 * The AI agent answers, talks with the caller in Hebrew, offers two slots,
 * books 10:00 and updates the CRM. Four fixed chat slots: new bubbles enter
 * the bottom slot and older ones shift up with transform only. Loops.
 */

const END = 40;
const SLOTS = 4;

type Msg = { who: "bot" | "caller" | "system"; text: string; at: number; talk: number; icon?: "cal" | "crm" };
const MSGS: Msg[] = [
  { who: "bot", text: "שלום, כאן מרפאת שן-טוב. איך אפשר לעזור?", at: 2, talk: 2 },
  { who: "caller", text: "אפשר תור לניקוי אבנית מחר?", at: 6, talk: 2 },
  { who: "bot", text: "יש מחר ב-10:00 או ב-11:30", at: 10, talk: 2 },
  { who: "caller", text: "10:00 מעולה", at: 14, talk: 1 },
  { who: "system", text: "פגישה נקבעה · נשלח SMS", at: 17, talk: 0, icon: "cal" },
  { who: "system", text: "עודכן בכרטיס הלקוח ב-CRM", at: 22, talk: 0, icon: "crm" },
];

const DAYS = ["א׳", "ב׳", "ג׳", "ד׳", "ה׳"];
const TOMORROW = 1; // ב׳
// which cells are already taken (demo)
const BUSY: Record<number, [boolean, boolean]> = { 0: [true, true], 1: [false, false], 2: [true, false], 3: [false, true], 4: [true, true] };
const EQ = [0.1, 0.35, 0.2, 0.5, 0.15, 0.4, 0.25, 0.55, 0.05, 0.3, 0.45, 0.2, 0.6, 0.35];

export default function BotTalkScene() {
  const ref = useRef<HTMLDivElement>(null);
  const t = useSceneClock(END, 250, 23, ref);

  const ringing = t < 2;
  const shown = MSGS.filter((m) => t >= m.at).length;
  const offered = t >= 10 && t < 17;
  const booked = t >= 17;
  const secs = t >= 2 ? Math.floor(((t - 2) * 250) / 1000) : 0;
  const reset = t <= 1 || t >= 37;

  return (
    <SceneFrame ref={ref} label="הדגמה: סוכן AI עונה לשיחה בעברית, קובע תור ומעדכן את ה-CRM">
      <div className="absolute inset-0 p-3 sm:p-4 flex flex-col gap-2">
        {/* header strip */}
        <div className="flex h-14 shrink-0 items-center gap-3 rounded-2xl border border-white/10 bg-black/20 px-3">
          <div className="relative h-11 w-11 shrink-0">
            <span className="absolute -inset-[20%] rounded-full bg-brand-primary/10 blur-xl" />
            <span className={`absolute inset-0 rounded-full border border-brand-primary/60 hero-ring transition-opacity ${ringing ? "opacity-100" : "opacity-40"}`} />
            <span className="absolute inset-[6%] rounded-full border border-brand-primary/50 bg-gradient-to-b from-brand-card to-brand-deep shadow-[0_0_30px_-8px_rgba(201,154,62,0.6)] flex items-center justify-center">
              <Bot className="h-5 w-5 text-brand-accent" strokeWidth={1.6} />
            </span>
          </div>
          <div className="min-w-0 flex-1">
            <div className="h-5 truncate text-sm font-bold text-white">{ringing ? "שיחה נכנסת…" : "סוכן AI · בשיחה"}</div>
            <div className="h-4 truncate text-[10px] text-gray-400">עונה 24/7 · עברית טבעית</div>
          </div>
          <span className="shrink-0 rounded-full bg-white/5 px-2.5 py-1 text-[11px] font-bold tabular-nums text-brand-accent">
            00:{String(secs).padStart(2, "0")}
          </span>
        </div>

        {/* conversation: 4 fixed slots */}
        <div className={`relative h-[250px] sm:h-[290px] shrink-0 overflow-hidden transition-opacity duration-500 ${reset ? "opacity-0" : "opacity-100"}`}>
          {MSGS.map((m, i) => {
            const fromBottom = shown - 1 - i; // 0 = newest
            const visible = i < shown && fromBottom < SLOTS;
            const slot = i < shown ? SLOTS - 1 - fromBottom : SLOTS - 1;
            const y = i < shown ? slot * 100 : (SLOTS - 1) * 100 + 30;
            const talking = t >= m.at && t < m.at + m.talk;
            return (
              <div
                key={i}
                className={`absolute inset-x-0 top-0 h-1/4 flex items-center transition-[opacity,transform] duration-500 ease-out ${
                  visible ? "opacity-100" : "opacity-0"
                }`}
                style={{ transform: `translateY(${fromBottom >= SLOTS ? -40 : y}%)` }}
              >
                {m.who === "system" ? (
                  <div className="mx-auto flex h-9 max-w-[92%] items-center gap-2 rounded-full border border-brand-primary/50 bg-brand-primary/15 px-3.5 shadow-[0_0_24px_-6px_rgba(201,154,62,0.5)]">
                    {m.icon === "cal" ? (
                      <CalendarCheck className="h-4 w-4 shrink-0 text-brand-accent" />
                    ) : (
                      <DatabaseZap className="h-4 w-4 shrink-0 text-brand-accent" />
                    )}
                    <span className="truncate text-[11px] sm:text-xs font-bold text-white">{m.text}</span>
                  </div>
                ) : (
                  <div
                    className={`relative h-10 w-[78%] sm:w-[72%] rounded-2xl px-3 ${
                      m.who === "bot" ? "bg-brand-secondary/40 ms-auto rounded-bl-md" : "bg-white/10 rounded-br-md"
                    }`}
                  >
                    {/* waveform while speaking, then text (cross-fade) */}
                    <span
                      className={`hero-eq absolute inset-x-3 inset-y-2.5 flex items-center justify-center gap-[3px] transition-opacity duration-300 ${
                        talking ? "opacity-100" : "opacity-0"
                      }`}
                    >
                      {EQ.map((d, k) => (
                        <i
                          key={k}
                          className={`block w-[3px] h-full rounded-full ${m.who === "bot" ? "bg-brand-accent" : "bg-gray-300"}`}
                          style={{ animationDelay: `${d}s` }}
                        />
                      ))}
                    </span>
                    <span
                      className={`absolute inset-x-3 inset-y-0 flex items-center transition-opacity duration-300 ${
                        talking ? "opacity-0" : "opacity-100"
                      }`}
                    >
                      <span className="truncate text-[12px] sm:text-[13px] text-white">{m.text}</span>
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* mini calendar: 5 fixed slots */}
        <div className="grid grid-cols-5 gap-1.5 shrink-0">
          {DAYS.map((d, di) => (
            <div key={d} className="flex flex-col items-center gap-1">
              <span className={`text-[10px] font-bold ${di === TOMORROW ? "text-brand-accent" : "text-gray-500"}`}>{d}</span>
              {(["10:00", "11:30"] as const).map((h, hi) => {
                const busy = BUSY[di][hi];
                const glow = di === TOMORROW && offered;
                const fill = di === TOMORROW && hi === 0 && booked;
                return (
                  <span
                    key={h}
                    className={`relative flex h-5 w-full items-center justify-center overflow-hidden rounded-md border text-[9px] sm:text-[10px] tabular-nums ${
                      busy ? "border-white/5 bg-white/[0.03] text-gray-600 line-through" : "border-white/10 bg-white/5 text-gray-300"
                    }`}
                  >
                    <span
                      className={`absolute inset-0 rounded-md border border-brand-primary bg-brand-primary/20 shadow-[inset_0_0_12px_rgba(201,154,62,0.5)] transition-opacity duration-300 ${
                        glow ? "opacity-100" : "opacity-0"
                      }`}
                    />
                    <span className={`absolute inset-0 bg-brand-primary transition-opacity duration-300 ${fill ? "opacity-100" : "opacity-0"}`} />
                    <span className={`relative flex items-center gap-0.5 ${fill ? "text-brand-navy font-bold" : ""}`}>
                      {fill && <Check className="h-2.5 w-2.5" strokeWidth={3} />}
                      {h}
                    </span>
                  </span>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </SceneFrame>
  );
}
