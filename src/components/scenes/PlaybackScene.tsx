"use client";

import { useRef } from "react";
import { ListChecks, Pause, Play, Sparkles } from "lucide-react";
import SceneFrame from "./SceneFrame";
import { useSceneClock } from "./useSceneClock";

/**
 * /call-recording: "ההקלטה הופכת לטקסט".
 * A recorded call plays: the playhead runs over a two-lane waveform, the
 * transcript fills 4 fixed slots in sync, then an AI summary rises with a task.
 * Loops. Demo data only.
 */

const END = 44;
const PLAY_END = 26;
const BARS = 56;
// fixed bar heights (0..1)
const H = [
  0.45, 0.7, 0.55, 0.9, 0.6, 0.35, 0.8, 0.5, 0.65, 0.95, 0.4, 0.7, 0.3, 0.6, 0.5, 0.85, 0.4, 0.65, 0.75, 0.3, 0.55, 0.9, 0.45, 0.6,
  0.35, 0.7, 0.8, 0.5, 0.95, 0.6, 0.4, 0.75, 0.55, 0.3, 0.85, 0.65, 0.45, 0.7, 0.5, 0.9, 0.6, 0.35, 0.8, 0.55, 0.7, 0.4, 0.65, 0.5,
  0.85, 0.3, 0.6, 0.75, 0.45, 0.9, 0.55, 0.4,
];
// caller talks above the mid-line, agent below
const speakerOf = (i: number): "caller" | "agent" => (i < 14 ? "caller" : i < 26 ? "agent" : i < 40 ? "caller" : "agent");

const LINES = [
  { at: 3, ts: "00:04", who: "לקוח", parts: ["שלום, ראיתי ", "חיוב כפול", " בחשבון"] },
  { at: 9, ts: "00:12", who: "נציגה", parts: ["רגע, אני בודקת. ", "אכן יש כפילות", ""] },
  { at: 15, ts: "00:31", who: "לקוח", parts: ["אפשר ", "לבטל", " את אחד מהם?"] },
  { at: 21, ts: "00:48", who: "נציגה", parts: ["כן, מבטלת ", "ושולחת אישור", " במייל"] },
] as const;
const BULLETS = ["הלקוח דיווח על חיוב כפול", "סוכם: ביטול ושליחת אישור במייל"];

export default function PlaybackScene() {
  const ref = useRef<HTMLDivElement>(null);
  const t = useSceneClock(END, 250, 37, ref);

  const p = Math.min(1, t / PLAY_END);
  const playing = t < PLAY_END;
  const summary = t >= 27;
  const typed = (i: number, from: number) => {
    const len = BULLETS[i].length;
    return BULLETS[i].slice(0, Math.max(0, Math.min(len, Math.ceil(((t - from + 1) / 2) * len))));
  };
  const glow = t >= 36;

  return (
    <SceneFrame ref={ref} label="הדגמה: הקלטת שיחה מתנגנת, מתומללת לטקסט ומסוכמת אוטומטית עם משימה">
      <div className="absolute inset-0 p-3 sm:p-4">
        {/* player card */}
        <div className="h-[118px] rounded-2xl border border-white/10 bg-black/20 px-3 py-2.5">
          <div className="flex h-7 items-center gap-2">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-primary text-brand-navy">
              {playing ? <Pause className="h-3.5 w-3.5 fill-current" /> : <Play className="h-3.5 w-3.5 fill-current" />}
            </span>
            <span className="truncate text-xs sm:text-sm font-bold text-white">שיחת שירות · משה</span>
            <span className="ms-auto shrink-0 text-[10px] tabular-nums text-gray-400">04:37</span>
          </div>

          {/* waveform: fixed bars, two speaker lanes */}
          <div className={`relative mt-2 h-[62px] w-full transition-opacity duration-500 ${summary ? "opacity-50" : "opacity-100"}`}>
            <span className="absolute inset-x-0 top-1/2 h-px bg-white/10" />
            <div className="flex h-full justify-between gap-[2px]">
              {H.slice(0, BARS).map((h, i) => {
                const played = i / BARS < p;
                const up = speakerOf(i) === "caller";
                return (
                  <span key={i} className={`relative h-full w-[3px] shrink-0 ${i % 2 === 1 ? "hidden sm:block" : "block"}`}>
                    <i
                      className={`absolute left-0 w-full rounded-full ${played ? (up ? "bg-brand-accent" : "bg-brand-primary") : "bg-white/15"} ${
                        up ? "bottom-1/2" : "top-1/2"
                      }`}
                      style={{ height: `${h * 48}%` }}
                    />
                  </span>
                );
              })}
            </div>
            {/* playhead: starts at the right (RTL), moves with transform */}
            <div className="pointer-events-none absolute inset-0 transition-transform duration-250 ease-linear" style={{ transform: `translateX(${-p * 100}%)` }}>
              <span className="absolute -top-1 -bottom-1 right-0 w-px bg-white">
                <span className="absolute -top-[3px] -left-[2.5px] h-1.5 w-1.5 rounded-full bg-white" />
              </span>
            </div>
          </div>
          <div className="mt-1 flex h-3 items-center justify-center gap-3 text-[9px] text-gray-500">
            <span className="flex items-center gap-1">
              <i className="block h-1.5 w-1.5 rounded-full bg-brand-accent" />
              לקוח
            </span>
            <span className="flex items-center gap-1">
              <i className="block h-1.5 w-1.5 rounded-full bg-brand-primary" />
              נציגה
            </span>
          </div>
        </div>

        {/* transcript: 4 fixed slots */}
        <div className="mt-2 h-[150px] overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] px-3 py-1.5">
          {LINES.map((l) => {
            const on = t >= l.at;
            return (
              <div
                key={l.ts}
                className={`flex h-[34px] items-center gap-2 border-b border-white/5 last:border-b-0 transition-[opacity,transform] duration-500 ${
                  on ? "opacity-100 translate-y-0" : "opacity-0 translate-y-1.5"
                }`}
              >
                <span className="w-9 shrink-0 text-[10px] tabular-nums text-gray-500">{l.ts}</span>
                <span
                  className={`w-11 shrink-0 rounded-full px-1.5 py-0.5 text-center text-[9px] font-bold ${
                    l.who === "לקוח" ? "bg-white/10 text-gray-200" : "bg-brand-secondary/50 text-white"
                  }`}
                >
                  {l.who}
                </span>
                <span className="truncate text-[11px] sm:text-xs text-gray-200">
                  {l.parts[0]}
                  <span className="font-bold text-brand-accent">{l.parts[1]}</span>
                  {l.parts[2]}
                </span>
              </div>
            );
          })}
        </div>

        {/* AI summary: fixed box at the bottom */}
        <div className="absolute inset-x-3 sm:inset-x-4 bottom-3 sm:bottom-4 h-[118px] sm:h-[150px]">
          <div
            className={`relative h-full rounded-2xl border border-brand-primary/40 bg-brand-card/95 px-3 py-2.5 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.8)] transition-[opacity,transform] duration-500 ${
              summary ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            <div className="flex h-5 items-center gap-1.5 text-xs font-bold text-brand-accent">
              <Sparkles className="h-3.5 w-3.5" />
              סיכום AI
            </div>
            <ul className="mt-1 space-y-0.5">
              {BULLETS.map((b, i) => (
                <li key={b} className="flex h-5 items-center gap-1.5 text-[11px] sm:text-xs text-gray-100">
                  <span className="h-1 w-1 shrink-0 rounded-full bg-brand-accent" />
                  <span className="truncate">{typed(i, 30 + i * 2)}</span>
                </li>
              ))}
            </ul>
            <div className="relative mt-2 sm:mt-4 w-fit max-w-full">
              <span
                className={`absolute inset-0 rounded-full shadow-[0_0_24px_rgba(201,154,62,0.45)] transition-opacity duration-500 ${glow ? "opacity-100" : "opacity-0"}`}
              />
              <span className="relative flex h-7 items-center gap-1.5 rounded-full bg-brand-primary px-3 text-[11px] font-bold text-brand-navy">
                <ListChecks className="h-3.5 w-3.5 shrink-0" />
                <span className="truncate">משימה: לבטל חיוב · נציגה: דנה</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </SceneFrame>
  );
}
