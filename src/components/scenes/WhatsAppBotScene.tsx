"use client";

import { useRef } from "react";
import { BellRing, CalendarCheck, Check, CheckCheck, DatabaseZap, MessageCircle } from "lucide-react";
import SceneFrame from "./SceneFrame";
import { useSceneClock } from "./useSceneClock";

/**
 * /whatsapp-bot: a customer writes to the business on WhatsApp, the AI agent answers at once,
 * offers two times, books one, and the system opens a lead in the CRM and schedules a reminder.
 * Five fixed chat slots (new bubbles enter at the bottom, older ones shift up with transform only),
 * then a fixed-height lead card at the bottom. Loops.
 */

const END = 40;
const SLOTS = 5;

export type ChatMsg = { who: "bot" | "customer" | "system"; text: string; at: number; typing: number; icon?: "cal" | "crm" | "bell" };
const MSGS: ChatMsg[] = [
  { who: "customer", text: "היי, אפשר לקבוע פגישת ייעוץ השבוע?", at: 2, typing: 0 },
  { who: "bot", text: "בטח! יש מחר ב-12:00 או ביום ה׳ ב-16:30", at: 5, typing: 1.5 },
  { who: "customer", text: "מחר ב-12 מעולה", at: 9, typing: 0 },
  { who: "bot", text: "קבעתי. אשלח תזכורת יום לפני 🙂", at: 12, typing: 1.5 },
  { who: "system", text: "פגישה נקבעה ביומן", at: 15, typing: 0, icon: "cal" },
  { who: "system", text: "ליד חדש נפתח ב-CRM", at: 18.5, typing: 0, icon: "crm" },
  { who: "system", text: "תזכורת בוואטסאפ מתוזמנת", at: 22, typing: 0, icon: "bell" },
];

export type ChatField = { label: string; value: string; at: number };
const FIELDS: ChatField[] = [
  { label: "מקור", value: "וואטסאפ", at: 19 },
  { label: "נושא", value: "פגישת ייעוץ", at: 20 },
  { label: "פגישה", value: "מחר 12:00", at: 21 },
];

type Props = {
  msgs?: ChatMsg[];
  fields?: ChatField[];
  title?: string;
  subtitle?: string;
  cardTitle?: string;
  cardAt?: number;
  label?: string;
};

export default function WhatsAppBotScene({
  msgs: MSGS_ = MSGS,
  fields: FIELDS_ = FIELDS,
  title = "בוט וואטסאפ · סוכן AI",
  subtitle = "עונה מיד, גם בלילה",
  cardTitle = "כרטיס לקוח · ליד חדש",
  cardAt = 18.5,
  label = "הדגמה: לקוח כותב בוואטסאפ, סוכן ה-AI עונה, קובע פגישה ופותח ליד ב-CRM",
}: Props = {}) {
  const ref = useRef<HTMLDivElement>(null);
  const t = useSceneClock(END, 250, 24, ref);

  const shown = MSGS_.filter((m) => t >= m.at).length;
  const reset = t <= 1 || t >= 37;
  const cardOn = t >= cardAt;

  return (
    <SceneFrame ref={ref} label={label}>
      <div className="absolute inset-0 p-3 sm:p-4 flex flex-col gap-2">
        {/* chat header */}
        <div className="flex h-14 shrink-0 items-center gap-3 rounded-2xl border border-white/10 bg-black/20 px-3">
          <span className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-brand-primary/50 bg-gradient-to-b from-brand-card to-brand-deep shadow-[0_0_30px_-8px_rgba(201,154,62,0.6)]">
            <MessageCircle className="h-5 w-5 text-brand-accent" strokeWidth={1.7} />
            <span className="absolute -bottom-0.5 -left-0.5 h-3.5 w-3.5 rounded-full border-2 border-brand-deep bg-[#25d366]" />
          </span>
          <div className="min-w-0 flex-1">
            <div className="h-5 truncate text-sm font-bold text-white">{title}</div>
            <div className="h-4 truncate text-[10px] text-gray-400">{subtitle}</div>
          </div>
          <span className="shrink-0 rounded-full bg-white/5 px-2.5 py-1 text-[11px] font-bold text-brand-accent">מחובר</span>
        </div>

        {/* conversation: fixed slots */}
        <div className={`relative h-[220px] sm:h-[260px] shrink-0 overflow-hidden transition-opacity duration-500 ${reset ? "opacity-0" : "opacity-100"}`}>
          {MSGS_.map((m, i) => {
            const fromBottom = shown - 1 - i;
            const visible = i < shown && fromBottom < SLOTS;
            const slot = i < shown ? SLOTS - 1 - fromBottom : SLOTS - 1;
            const y = i < shown ? slot * 100 : (SLOTS - 1) * 100 + 30;
            const typing = m.who === "bot" && t >= m.at && t < m.at + m.typing;
            return (
              <div
                key={i}
                className={`absolute inset-x-0 top-0 h-1/5 flex items-center transition-[opacity,transform] duration-500 ease-out ${visible ? "opacity-100" : "opacity-0"}`}
                style={{ transform: `translateY(${fromBottom >= SLOTS ? -40 : y}%)` }}
              >
                {m.who === "system" ? (
                  <div className="mx-auto flex h-8 max-w-[92%] items-center gap-2 rounded-full border border-brand-primary/50 bg-brand-primary/15 px-3.5 shadow-[0_0_24px_-6px_rgba(201,154,62,0.5)]">
                    {m.icon === "cal" ? (
                      <CalendarCheck className="h-4 w-4 shrink-0 text-brand-accent" />
                    ) : m.icon === "bell" ? (
                      <BellRing className="h-4 w-4 shrink-0 text-brand-accent" />
                    ) : (
                      <DatabaseZap className="h-4 w-4 shrink-0 text-brand-accent" />
                    )}
                    <span className="truncate text-[11px] sm:text-xs font-bold text-white">{m.text}</span>
                  </div>
                ) : (
                  <div
                    className={`relative h-9 w-[80%] sm:w-[74%] rounded-2xl px-3 ${
                      m.who === "bot" ? "bg-brand-secondary/40 ms-auto rounded-bl-md" : "bg-white/10 rounded-br-md"
                    }`}
                  >
                    <span className={`absolute inset-0 flex items-center justify-center gap-1 transition-opacity duration-300 ${typing ? "opacity-100" : "opacity-0"}`}>
                      {[0, 0.15, 0.3].map((d) => (
                        <i key={d} className="block h-1.5 w-1.5 rounded-full bg-brand-accent animate-pulse" style={{ animationDelay: `${d}s` }} />
                      ))}
                    </span>
                    <span className={`absolute inset-x-3 inset-y-0 flex items-center gap-1.5 transition-opacity duration-300 ${typing ? "opacity-0" : "opacity-100"}`}>
                      <span className="truncate text-[12px] sm:text-[13px] text-white">{m.text}</span>
                      {m.who === "bot" && <CheckCheck className="h-3.5 w-3.5 shrink-0 text-sky-300 ms-auto" />}
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* CRM lead card: fixed height */}
        <div
          className={`mt-auto h-[104px] shrink-0 rounded-2xl border p-3 transition-[opacity,border-color] duration-500 ${
            cardOn && !reset ? "border-brand-primary/50 bg-brand-primary/[0.07] opacity-100" : "border-white/10 bg-white/[0.03] opacity-60"
          }`}
        >
          <div className="flex h-5 items-center justify-between">
            <span className="text-xs font-bold text-white">{cardTitle}</span>
            <span className={`flex items-center gap-1 text-[10px] font-bold text-brand-accent transition-opacity ${cardOn && !reset ? "opacity-100" : "opacity-0"}`}>
              <Check className="h-3 w-3" strokeWidth={3} /> נפתח אוטומטית
            </span>
          </div>
          <div className="mt-2 grid grid-cols-3 gap-2">
            {FIELDS_.map((f) => {
              const on = t >= f.at && !reset;
              return (
                <div key={f.label} className="h-12 rounded-xl border border-white/10 bg-black/20 px-2 py-1.5">
                  <div className="text-[9px] text-gray-400">{f.label}</div>
                  <div className={`truncate text-[11px] sm:text-xs font-bold text-white transition-opacity duration-300 ${on ? "opacity-100" : "opacity-0"}`}>{f.value}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </SceneFrame>
  );
}
