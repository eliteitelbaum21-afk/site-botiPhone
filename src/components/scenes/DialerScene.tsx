"use client";

import { useRef } from "react";
import { Flame, Star } from "lucide-react";
import SceneFrame from "./SceneFrame";
import { useSceneClock } from "./useSceneClock";

/**
 * /campaigns: "מאות שיחות במקביל".
 * A grid of numbers dialed in parallel: each cell cycles idle → dialing →
 * answered → no-answer / interested, deterministically from (t + seed).
 * Hot leads slide into a 3-slot side column every 8 ticks. Loops.
 * Counters are demo animation values only.
 */

const END = 56;
const CELLS = 48;
const MOBILE_CELLS = 20;
// fixed pseudo-random seeds, one per cell
const SEED = [
  7, 2, 11, 5, 0, 9, 13, 3, 6, 10, 1, 12, 4, 8, 15, 20, 17, 25, 14, 30, 22, 19, 26, 16, 23, 29, 18, 21, 27, 24, 31, 28, 35, 33,
  40, 37, 32, 45, 39, 36, 34, 42, 38, 44, 41, 43, 46, 47,
];
const LEADS = [
  { name: "דני", num: "37", note: "ביקש שיחזרו אליו" },
  { name: "משה", num: "81", note: "מעוניין בפרטים" },
  { name: "רותי", num: "15", note: "לחזור היום" },
  { name: "אבי", num: "62", note: "ביקש הצעה" },
  { name: "נועה", num: "09", note: "מעוניינת בפגישה" },
  { name: "יעל", num: "44", note: "ביקשה פרטים" },
  { name: "רון", num: "28", note: "לחזור מחר" },
  { name: "שרה", num: "73", note: "מעוניינת בפרטים" },
  { name: "אורי", num: "50", note: "ביקש הצעה" },
  { name: "מיכל", num: "19", note: "לחזור בערב" },
];

type CellState = "idle" | "dialing" | "answered" | "none" | "hot";
function cellState(t: number, i: number): CellState {
  const phase = (t + SEED[i]) % 14;
  if (phase < 4) return "idle";
  if (phase < 7) return "dialing";
  if (phase < 10) return "answered";
  return SEED[i] % 5 === 0 ? "hot" : "none";
}

const fmt = (n: number) => n.toLocaleString("he-IL");

export default function DialerScene() {
  const ref = useRef<HTMLDivElement>(null);
  const t = useSceneClock(END, 250, 40, ref);

  const dialed = 1240 + t * 23;
  const answered = Math.round(dialed * 0.36);
  const interested = Math.round(dialed * 0.052);
  const progress = 0.41 + (0.22 * t) / (END - 1);
  const leadCount = Math.floor(t / 8) + 3; // leads 0..leadCount-1 have arrived (3 already waiting)
  const reset = t === 0 || t === END - 1;

  return (
    <SceneFrame ref={ref} label="הדגמה: מערכת חיוג שמחייגת לרשימה במקביל ומעבירה לידים חמים לנציג">
      <div className="absolute inset-0 p-3 sm:p-4 flex flex-col gap-2.5">
        {/* list progress */}
        <div className="flex h-4 shrink-0 items-center gap-2">
          <span className="text-[10px] text-gray-400 shrink-0">התקדמות הרשימה</span>
          <div className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
            <div
              className="absolute inset-0 origin-right rounded-full bg-gradient-to-l from-brand-primary to-brand-accent transition-transform duration-300 ease-linear"
              style={{ transform: `scaleX(${progress})` }}
            />
          </div>
          <span className="w-8 shrink-0 text-[10px] font-bold tabular-nums text-brand-accent">{Math.round(progress * 100)}%</span>
        </div>

        {/* KPI row */}
        <div className="grid h-14 shrink-0 grid-cols-3 gap-2">
          <Kpi label="חויגו" value={fmt(dialed)} suffix={`/ ${fmt(3000)}`} />
          <Kpi label="ענו" value={fmt(answered)} />
          <Kpi label="מעוניינים" value={fmt(interested)} gold />
        </div>

        {/* grid + hot leads */}
        <div className="flex min-h-0 flex-1 flex-col gap-2.5 sm:flex-row">
          {/* hot leads column (start side) */}
          <div className="order-2 sm:order-1 flex h-[96px] sm:h-auto w-full sm:w-[34%] shrink-0 flex-col rounded-xl border border-white/10 bg-black/20 p-2">
            <div className="flex h-4 shrink-0 items-center gap-1 text-[10px] font-bold text-brand-accent">
              <Flame className="h-3 w-3" />
              חמים לנציג
            </div>
            <div className={`relative mt-1 min-h-0 flex-1 overflow-hidden transition-opacity duration-300 ${reset ? "opacity-0" : "opacity-100"}`}>
              {LEADS.map((l, i) => {
                const pos = leadCount - 1 - i; // 0 = newest (top)
                const visible = pos >= 0 && pos < 3;
                const y = pos < 0 ? -60 : Math.min(pos, 3) * 100;
                return (
                  <div
                    key={l.name}
                    className={`absolute inset-x-0 top-0 h-1/3 p-px transition-[opacity,transform] duration-500 ease-out ${
                      visible ? "opacity-100" : "opacity-0"
                    }`}
                    style={{ transform: `translateY(${y}%)` }}
                  >
                    <div
                      className={`flex h-full items-center gap-2 rounded-lg px-2 ${
                        pos === 0 ? "bg-brand-primary/20 border border-brand-primary/40" : "bg-white/5 border border-white/5"
                      }`}
                    >
                      <Flame className="h-3.5 w-3.5 shrink-0 text-brand-primary" />
                      <span className="flex min-w-0 items-baseline gap-2 sm:flex-col sm:gap-0.5">
                        <span className="shrink-0 text-[11px] sm:text-xs font-bold text-white">{l.name}</span>
                        <span className="truncate text-[10px] text-gray-400">{l.note}</span>
                      </span>
                      <span dir="ltr" className="ms-auto shrink-0 text-[9px] tabular-nums text-gray-500">
                        …{l.num}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* number grid */}
          <div className="order-1 sm:order-2 grid h-[184px] sm:h-[222px] shrink-0 grid-cols-4 grid-rows-5 gap-1.5 sm:flex-1 sm:grid-cols-8 sm:grid-rows-6">
            {SEED.slice(0, CELLS).map((s, i) => {
              const st = cellState(t, i);
              return (
                <div
                  key={i}
                  className={`relative h-8 items-center justify-center overflow-hidden rounded-md bg-white/5 ${
                    i >= MOBILE_CELLS ? "hidden sm:flex" : "flex"
                  }`}
                >
                  <span className={`absolute inset-0 rounded-md border border-brand-primary/60 transition-opacity duration-200 ${st === "dialing" ? "opacity-100" : "opacity-0"}`} />
                  <span className={`absolute inset-0 bg-brand-secondary/40 transition-opacity duration-200 ${st === "answered" ? "opacity-100" : "opacity-0"}`} />
                  <span className={`absolute inset-0 bg-brand-primary transition-opacity duration-200 ${st === "hot" ? "opacity-100" : "opacity-0"}`} />
                  {st === "dialing" && (
                    <span className="absolute top-0.5 left-0.5 h-1 w-1">
                      <span className="absolute inset-0 rounded-full bg-brand-accent" />
                      <span className="absolute -inset-1 rounded-full border border-brand-accent hero-ring" />
                    </span>
                  )}
                  <span
                    dir="ltr"
                    className={`relative flex items-center gap-0.5 whitespace-nowrap text-[10px] sm:text-[9px] tabular-nums transition-opacity duration-200 ${
                      st === "hot" ? "text-brand-navy font-bold" : "text-gray-300"
                    } ${st === "none" ? "opacity-30" : "opacity-100"}`}
                  >
                    {st === "hot" && <Star className="h-2 w-2 shrink-0 fill-current" />}
                    <span className={st === "hot" ? "sm:hidden" : ""}>054-</span>…{String((s * 37 + 11) % 100).padStart(2, "0")}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </SceneFrame>
  );
}

function Kpi({ label, value, suffix, gold = false }: { label: string; value: string; suffix?: string; gold?: boolean }) {
  return (
    <div className={`flex flex-col justify-center rounded-xl border px-2.5 ${gold ? "border-brand-primary/40 bg-brand-primary/10" : "border-white/10 bg-white/5"}`}>
      <span className="h-4 truncate text-[10px] text-gray-400">{label}</span>
      <span className="flex h-6 items-baseline gap-1 overflow-hidden whitespace-nowrap">
        <span className={`text-base sm:text-lg font-black tabular-nums ${gold ? "text-brand-accent" : "text-white"}`}>{value}</span>
        {suffix && <span className="hidden min-[380px]:inline text-[9px] tabular-nums text-gray-500">{suffix}</span>}
      </span>
    </div>
  );
}
