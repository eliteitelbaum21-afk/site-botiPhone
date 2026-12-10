"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion } from "framer-motion";
import { PhoneIncoming, UsersRound } from "lucide-react";
import SceneFrame from "./SceneFrame";
import { useSceneClock } from "./useSceneClock";

/**
 * /call-center: "לוח מוקד חי".
 * A live wallboard: callers join a 4-slot queue, the head of the queue flies
 * to a free agent, the agent turns gold and counts up, then frees up again.
 * The whole board is precomputed as 48 deterministic frames. Loops.
 */

const END = 48;
const BUSY_FOR = 14;
const AGENTS = [
  { name: "דנה", online: true },
  { name: "יוסי", online: true },
  { name: "מיכל", online: true },
  { name: "אבי", online: true },
  { name: "שירה", online: true },
  { name: "רון", online: false },
];
const CALLERS = [
  { initial: "מ", num: "41" },
  { initial: "ר", num: "07" },
  { initial: "ש", num: "93" },
  { initial: "א", num: "58" },
  { initial: "נ", num: "22" },
  { initial: "ד", num: "86" },
  { initial: "י", num: "35" },
  { initial: "ל", num: "64" },
];
// one cycle: 8 arrivals, 8 answers (every 6 ticks), fixed agent rota
const ARRIVALS = [0, 4, 8, 16, 20, 28, 36, 40];
const SERVES = [3, 9, 15, 21, 27, 33, 39, 45];
const ROTA = [0, 1, 2, 3, 4, 0, 1, 2];

type Frame = {
  queue: number[]; // caller ids, head first
  agents: (number | null)[]; // seconds-in-call ticks, null = free
  fly: { caller: number; agent: number } | null;
};

function buildFrames(): Frame[] {
  const out: Frame[] = [];
  // a small backlog so the lane always looks alive
  let queue: number[] = [0, 1];
  const start: (number | null)[] = AGENTS.map(() => null);
  let next = 2;
  for (let abs = 0; abs < END * 3; abs++) {
    const t = abs % END;
    start.forEach((s, a) => {
      if (s !== null && abs - s >= BUSY_FOR) start[a] = null;
    });
    if (ARRIVALS.includes(t) && queue.length < 4) queue = [...queue, next++ % CALLERS.length];
    let fly: Frame["fly"] = null;
    const si = SERVES.indexOf(t);
    if (si >= 0 && queue.length > 0) {
      const agent = ROTA[si];
      fly = { caller: queue[0], agent };
      queue = queue.slice(1);
      start[agent] = abs + 2;
    }
    if (abs >= END * 2) {
      out.push({ queue, agents: start.map((s) => (s === null ? null : abs - s)), fly });
    }
  }
  return out;
}
const FRAMES = buildFrames();

type Pt = { x: number; y: number };

export default function QueueBoardScene() {
  const ref = useRef<HTMLDivElement>(null);
  const t = useSceneClock(END, 250, 30, ref);
  const f = FRAMES[t];

  // measured centres (px, relative to the board) for the travelling chip
  const boardRef = useRef<HTMLDivElement>(null);
  const headRef = useRef<HTMLDivElement>(null);
  const agentRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [pts, setPts] = useState<{ head: Pt; agents: Pt[] } | null>(null);

  useEffect(() => {
    const board = boardRef.current;
    if (!board) return;
    const measure = () => {
      const b = board.getBoundingClientRect();
      const c = (el: Element | null): Pt => {
        if (!el) return { x: 0, y: 0 };
        const r = el.getBoundingClientRect();
        return { x: r.left - b.left + r.width / 2, y: r.top - b.top + r.height / 2 };
      };
      setPts({ head: c(headRef.current), agents: agentRefs.current.map((el) => c(el)) });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(board);
    return () => ro.disconnect();
  }, []);

  const waiting = f.queue.length;
  const avgWait = 12 + waiting * 3;
  const gauge = t < 24 ? 93 : 94;
  const R = 15.9;
  const C = 2 * Math.PI * R;

  return (
    <SceneFrame ref={ref} label="הדגמה: לוח מוקד חי, שיחות נכנסות לתור ומנותבות לנציג פנוי">
      <div ref={boardRef} className="absolute inset-0 p-3 sm:p-5 flex flex-col gap-3 sm:gap-5 sm:justify-between">
        {/* KPI tiles */}
        <div className="grid h-[72px] sm:h-[80px] shrink-0 grid-cols-3 gap-2">
          <Tile label="בתור">
            <span className="text-2xl font-black tabular-nums text-white">{waiting}</span>
          </Tile>
          <Tile label="המתנה ממוצעת">
            <span className="text-2xl font-black tabular-nums text-white">0:{String(avgWait).padStart(2, "0")}</span>
          </Tile>
          <Tile label="נענו היום" gold>
            <span className="flex items-center gap-1.5">
              <svg viewBox="0 0 36 36" className="h-8 w-8 -rotate-90" aria-hidden>
                <circle cx="18" cy="18" r={R} fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="3.5" />
                <circle
                  cx="18"
                  cy="18"
                  r={R}
                  fill="none"
                  stroke="#c99a3e"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeDasharray={`${(C * gauge) / 100} ${C}`}
                />
              </svg>
              <span className="text-lg font-black tabular-nums text-brand-accent">{gauge}%</span>
            </span>
          </Tile>
        </div>

        {/* queue lane: 4 fixed slots, head at the end edge */}
        <div className="shrink-0">
          <div className="mb-1.5 flex h-4 items-center gap-1.5 text-[11px] font-bold text-gray-400">
            <PhoneIncoming className="h-3.5 w-3.5 text-brand-accent" />
            תור נכנס
          </div>
          <div dir="ltr" className="relative h-11 overflow-hidden rounded-xl border border-white/10 bg-black/25">
            {[0, 1, 2, 3].map((s) => (
              <div key={s} ref={s === 0 ? headRef : undefined} className="absolute inset-y-1 w-1/4 px-1" style={{ left: `${s * 25}%` }}>
                <div className="h-full rounded-lg border border-dashed border-white/[0.06]" />
              </div>
            ))}
            {CALLERS.map((c, id) => {
              const pos = f.queue.indexOf(id);
              const leaving = f.fly?.caller === id;
              const x = pos >= 0 ? pos * 100 : leaving ? -40 : 400;
              return (
                <div
                  key={id}
                  className={`absolute inset-y-1 left-0 w-1/4 px-1 transition-[opacity,transform] duration-500 ease-out ${
                    pos >= 0 ? "opacity-100" : "opacity-0"
                  }`}
                  style={{ transform: `translateX(${x}%)` }}
                >
                  <div className="flex h-full items-center justify-center gap-1.5 rounded-lg border border-white/10 bg-brand-card px-1.5">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-secondary/50 text-[11px] font-bold text-white">
                      {c.initial}
                    </span>
                    <span className="hidden min-[400px]:inline truncate text-[10px] tabular-nums text-gray-300">…{c.num}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* agent grid: 6 fixed tiles */}
        <div className="shrink-0">
          <div className="mb-1.5 flex h-4 items-center gap-1.5 text-[11px] font-bold text-gray-400">
            <UsersRound className="h-3.5 w-3.5 text-brand-accent" />
            נציגים
          </div>
          <div className="grid grid-cols-3 grid-rows-2 gap-2">
            {AGENTS.map((a, i) => {
              const busyTicks = f.agents[i];
              const inCall = busyTicks !== null && busyTicks >= 0;
              const secs = inCall ? Math.floor((busyTicks * 250) / 1000) + 1 : 0;
              return (
                <div
                  key={a.name}
                  ref={(el) => {
                    agentRefs.current[i] = el;
                  }}
                  className="relative h-[72px] sm:h-[84px] overflow-hidden rounded-xl border border-white/10 bg-white/5 px-2 py-2 sm:px-3 sm:py-3"
                >
                  <span className={`absolute inset-0 bg-gradient-to-b from-brand-primary/30 to-brand-primary/10 transition-opacity duration-300 ${inCall ? "opacity-100" : "opacity-0"}`} />
                  <div className={`relative flex h-full flex-col justify-between ${a.online ? "" : "opacity-40"}`}>
                    <div className="flex items-center gap-1.5">
                      <span
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-card text-xs font-bold text-white ring-2 ${
                          !a.online ? "ring-white/15" : inCall ? "ring-brand-primary" : "ring-emerald-400"
                        }`}
                      >
                        {a.name[0]}
                      </span>
                      <span className="truncate text-xs font-bold text-white">{a.name}</span>
                    </div>
                    <span
                      className={`h-4 w-full truncate text-[10px] tabular-nums ${
                        !a.online ? "text-gray-500" : inCall ? "font-bold text-brand-accent" : "text-emerald-300"
                      }`}
                    >
                      {!a.online ? "לא מחובר" : inCall ? `בשיחה 00:${String(secs).padStart(2, "0")}` : "פנוי"}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* travelling chip (transform only) */}
        {f.fly && pts && (
          <motion.div
            key={`fly-${t}`}
            className="pointer-events-none absolute left-0 top-0 z-10 -ml-4 -mt-4 flex h-8 w-8 items-center justify-center rounded-full bg-brand-primary text-xs font-bold text-brand-navy shadow-[0_0_24px_rgba(201,154,62,0.6)]"
            initial={{ x: pts.head.x, y: pts.head.y, opacity: 1, scale: 1 }}
            animate={{ x: pts.agents[f.fly.agent].x, y: pts.agents[f.fly.agent].y, opacity: [1, 1, 0], scale: [1, 1.1, 0.8] }}
            transition={{ duration: 0.45, ease: "easeInOut" }}
          >
            {CALLERS[f.fly.caller].initial}
          </motion.div>
        )}
      </div>
    </SceneFrame>
  );
}

function Tile({ label, gold = false, children }: { label: string; gold?: boolean; children: ReactNode }) {
  return (
    <div className={`flex flex-col justify-center rounded-xl border px-3 ${gold ? "border-brand-primary/40 bg-brand-primary/10" : "border-white/10 bg-white/5"}`}>
      <span className="h-4 truncate text-[10px] text-gray-400">{label}</span>
      <span className="flex h-9 items-center">{children}</span>
    </div>
  );
}
