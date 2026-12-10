"use client";

import { useRef, type ReactNode } from "react";
import { motion } from "framer-motion";
import { Moon, PhoneIncoming, Sun, Voicemail } from "lucide-react";
import SceneFrame from "./SceneFrame";
import { useSceneClock } from "./useSceneClock";

/**
 * /ivr: "כל שיחה מגיעה למקום הנכון".
 * Two acts. Day: the greeting plays, the caller presses 2, the call travels
 * to sales and Dana answers. Night: the clock flips, the office-closed
 * greeting plays and the call goes to voicemail. Loops. Demo data only.
 */

const END = 56;
const DAY_GREETING = "שלום! למכירות הקישו 2";
const NIGHT_GREETING = "המשרד סגור. השאירו הודעה";

// edges in a 0..100 box (preserveAspectRatio="none")
const E = {
  rootGreet: "M 50 13.5 C 50 17, 40 16, 40 20",
  rootSide: "M 50 13.5 C 50 17, 84 14, 84 19.5",
  g1: "M 40 32 C 40 39, 80 38, 80 44.5",
  g2: "M 40 32 C 40 39, 50 38, 50 44.5",
  g3: "M 40 32 C 40 39, 20 38, 20 44.5",
  dana: "M 50 55.5 C 50 61, 58 60, 58 66",
  yossi: "M 50 55.5 C 50 61, 33 60, 33 66",
} as const;
type EdgeKey = keyof typeof E;

const KEYS = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "*", "0", "#"];

function typeIn(text: string, t: number, from: number, to: number) {
  if (t < from) return "";
  return text.slice(0, Math.min(text.length, Math.ceil(((t - from + 1) / (to - from)) * text.length)));
}

export default function IvrTreeScene() {
  const ref = useRef<HTMLDivElement>(null);
  const t = useSceneClock(END, 250, 19, ref);

  const night = t >= 28;
  const rootRinging = t < 3 || (t >= 28 && t < 31);
  const greeting = night ? typeIn(NIGHT_GREETING, t, 31, 36) : typeIn(DAY_GREETING, t, 3, 9);
  const keyFlash = t >= 10 && t < 12;
  const danaRing = t >= 15 && t < 19;
  const answered = t >= 19 && t < 24;
  const secs = Math.min(9, Math.floor(((Math.max(t, 19) - 19) * 250) / 1000) + 1);
  const voicemail = t >= 42 && t < 52;

  const drawn: Record<EdgeKey, boolean> = {
    rootGreet: (t >= 2 && t < 24) || (t >= 30 && t < 37),
    g2: t >= 11 && t < 24,
    dana: t >= 15 && t < 24,
    rootSide: t >= 37 && t < 52,
    g1: false,
    g3: false,
    yossi: false,
  };
  // draw time per edge (ms)
  const drawMs: Record<EdgeKey, number> = { rootGreet: 400, g2: 900, dana: 900, rootSide: 1100, g1: 0, g3: 0, yossi: 0 };

  const active = {
    root: rootRinging || t < 24 || (night && t < 52),
    greet: (t >= 3 && t < 24) || (t >= 31 && t < 52),
    sales: t >= 14 && t < 24,
    dana: t >= 18 && t < 24,
    side: t >= 41 && t < 52,
  };

  return (
    <SceneFrame ref={ref} label="הדגמה: מענה קולי שמנתב כל שיחה ליעד הנכון, ביום לנציג ובלילה לתא קולי">
      <div className="absolute inset-0">
        {/* edges */}
        <svg className="absolute inset-0 h-full w-full pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
          {(Object.keys(E) as EdgeKey[]).map((k) => (
            <path key={`base-${k}`} d={E[k]} fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
          ))}
          {(Object.keys(E) as EdgeKey[]).map((k) => (
            <path
              key={`gold-${k}`}
              d={E[k]}
              pathLength={100}
              fill="none"
              stroke="#c99a3e"
              strokeWidth="0.55"
              strokeLinecap="butt"
              strokeDasharray="100 100"
              style={{
                strokeDashoffset: drawn[k] ? 0 : 100,
                transition: `stroke-dashoffset ${drawn[k] ? drawMs[k] : 700}ms ease-in-out`,
                filter: "drop-shadow(0 0 3px rgba(201,154,62,0.6))",
              }}
            />
          ))}
        </svg>

        {/* clock chip (top end corner) */}
        <div className="absolute top-3 left-3 sm:top-4 sm:left-4 h-8 w-[84px] rounded-full border border-white/10 bg-black/30">
          <span className={`absolute inset-0 flex items-center justify-center gap-1.5 transition-opacity duration-500 ${night ? "opacity-0" : "opacity-100"}`}>
            <Sun className="h-3.5 w-3.5 text-brand-accent" />
            <span className="text-xs font-bold tabular-nums text-white">10:24</span>
          </span>
          <span className={`absolute inset-0 flex items-center justify-center gap-1.5 transition-opacity duration-500 ${night ? "opacity-100" : "opacity-0"}`}>
            <Moon className="h-3.5 w-3.5 text-gray-300" />
            <span className="text-xs font-bold tabular-nums text-white">19:40</span>
          </span>
        </div>

        {/* root */}
        <Node x={50} y={9} w="w-[34%] max-w-[150px]" active={active.root} ring={rootRinging}>
          <PhoneIncoming className="h-3.5 w-3.5 shrink-0 text-brand-accent" />
          <span className="truncate text-[11px] sm:text-xs font-bold text-white">שיחה נכנסת</span>
        </Node>

        {/* greeting */}
        <Node x={40} y={26} w="w-[52%]" h="h-12" active={active.greet} col>
          <span className="h-4 text-[9px] sm:text-[10px] text-gray-400">ברכה</span>
          <span className="h-5 w-full truncate text-center text-[11px] sm:text-xs text-gray-100">
            {greeting ? `״${greeting}${greeting.length < (night ? NIGHT_GREETING : DAY_GREETING).length ? "" : "״"}` : "…"}
          </span>
        </Node>

        {/* side leaf: after hours */}
        <Node x={84} y={26} w="w-[28%]" h="h-12" active={active.side} col>
          <span className="h-4 truncate text-[10px] sm:text-[11px] font-bold text-white">מחוץ לשעות</span>
          <span className="h-4 w-full truncate text-center text-[9px] sm:text-[10px] text-gray-400">הודעה ותא קולי</span>
        </Node>

        {/* branches */}
        <Node x={80} y={50} w="w-[28%]" dim={active.sales}>
          <Digit>1</Digit>
          <span className="truncate text-[10px] sm:text-xs text-white">שירות</span>
        </Node>
        <Node x={50} y={50} w="w-[28%]" active={active.sales}>
          <Digit gold={active.sales}>2</Digit>
          <span className="truncate text-[10px] sm:text-xs font-bold text-white">מכירות</span>
        </Node>
        <Node x={20} y={50} w="w-[28%]" dim={active.sales}>
          <Digit>3</Digit>
          <span className="line-clamp-2 text-center text-[10px] leading-tight sm:text-xs text-white">הנהלת חשבונות</span>
        </Node>

        {/* agent leaves under sales */}
        <Node x={58} y={71} w="w-[22%]" active={active.dana} ring={danaRing}>
          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-secondary/60 text-[10px] font-bold text-white">ד</span>
          <span className="truncate text-[11px] sm:text-xs font-bold text-white">דנה</span>
          <span className={`absolute top-1 left-1 h-2 w-2 rounded-full bg-emerald-500 transition-opacity duration-300 ${answered ? "opacity-100" : "opacity-0"}`} />
        </Node>
        <Node x={33} y={71} w="w-[22%]" dim={active.sales}>
          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-secondary/60 text-[10px] font-bold text-white">י</span>
          <span className="truncate text-[11px] sm:text-xs text-white">יוסי</span>
        </Node>

        {/* status chips (bottom end corner), cross-faded in one fixed box */}
        <div className="absolute bottom-3 left-3 sm:bottom-4 sm:left-4 h-8 w-[66%] max-w-[300px]">
          <span
            className={`absolute inset-0 flex items-center gap-1.5 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-3 transition-[opacity,transform] duration-300 ${
              answered ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
            }`}
          >
            <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-500" />
            <span className="truncate text-[11px] font-bold text-white">נענה · דנה, מכירות · 00:0{secs}</span>
          </span>
          <span
            className={`absolute inset-0 flex items-center gap-1.5 rounded-full border border-brand-primary/50 bg-brand-primary/15 px-3 shadow-[0_0_24px_-6px_rgba(201,154,62,0.5)] transition-[opacity,transform] duration-300 ${
              voicemail ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
            }`}
          >
            <Voicemail className="h-3.5 w-3.5 shrink-0 text-brand-accent" />
            <span className="truncate text-[11px] font-bold text-white">הודעה נשמרה · נשלחה למייל</span>
          </span>
        </div>

        {/* mini phone with keypad (bottom start corner) */}
        <div className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4 w-[22%] max-w-[112px] rounded-[1.1rem] border-[3px] border-[#1d3557] bg-brand-deep p-1.5 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.8)]">
          <div className="mx-auto mb-1 h-1 w-6 rounded-full bg-white/10" />
          <div className="mb-1 h-3 truncate text-center text-[8px] text-gray-500">{night ? "19:40" : "בשיחה"}</div>
          <div className="grid grid-cols-3 gap-1">
            {KEYS.map((k) => (
              <span key={k} className="relative flex aspect-square items-center justify-center rounded-full bg-white/5 text-[9px] font-bold text-gray-300">
                {k === "2" && (
                  <motion.span
                    className="absolute inset-0 rounded-full bg-brand-primary"
                    initial={false}
                    animate={{ opacity: keyFlash ? 1 : 0, scale: keyFlash ? 1.08 : 1 }}
                    transition={{ duration: 0.2 }}
                  />
                )}
                <span className={`relative ${k === "2" && keyFlash ? "text-brand-navy" : ""}`}>{k}</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </SceneFrame>
  );
}

function Node({
  x,
  y,
  w,
  h = "h-9",
  active = false,
  dim = false,
  ring = false,
  col = false,
  children,
}: {
  x: number;
  y: number;
  w: string;
  h?: string;
  active?: boolean;
  dim?: boolean;
  ring?: boolean;
  col?: boolean;
  children: ReactNode;
}) {
  return (
    <div
      className={`absolute -translate-x-1/2 -translate-y-1/2 ${w} ${h} transition-opacity duration-500 ${dim ? "opacity-45" : "opacity-100"}`}
      style={{ left: `${x}%`, top: `${y}%` }}
    >
      {ring && <span className="absolute inset-0 rounded-xl border-2 border-brand-primary hero-ring" />}
      <div className="relative h-full overflow-hidden rounded-xl border border-white/10 bg-brand-card">
        <span className={`absolute inset-0 rounded-xl border border-brand-primary bg-brand-primary/15 transition-opacity duration-500 ${active ? "opacity-100" : "opacity-0"}`} />
        <div className={`relative flex h-full items-center justify-center px-1.5 sm:px-2 ${col ? "flex-col gap-0" : "gap-1 sm:gap-1.5"}`}>{children}</div>
      </div>
    </div>
  );
}

function Digit({ children, gold = false }: { children: ReactNode; gold?: boolean }) {
  return (
    <span
      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md text-[10px] font-black ${
        gold ? "bg-brand-primary text-brand-navy" : "bg-white/10 text-gray-200"
      }`}
    >
      {children}
    </span>
  );
}
