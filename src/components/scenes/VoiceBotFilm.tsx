"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { motion, useMotionValue, useTransform, type MotionValue } from "framer-motion";
import { Phone } from "lucide-react";
import SceneFrame from "./SceneFrame";

/**
 * /voice-bot hero film: an 18s seamless motion piece, driven by ONE clock.
 *
 *  0.0  the phone rings, nobody is free
 *  2.4  the phone collapses into the glowing voice orb: the agent answers
 *  3.3  agent greets (gold wave) → caller talks (ivory wave), key words lift
 *       out of the subtitle and float around the orb
 *  8.0  the words are pulled into the orb: understood
 *  8.9  agent offers a meeting, caller agrees
 * 11.2  action: calendar draws itself, meeting booked, lead / SMS / summary
 * 15.0  calm: orb turns back into the quiet phone, loop
 *
 * Everything is a pure function of the clock `t` (seconds), animating only
 * transform + opacity. The clock stops off-screen / in a hidden tab, and
 * reduced-motion users get one finished still frame.
 */

const DUR = 18;
const STILL = 14.4;

const GOLD = "#c99a3e";
const GOLD_L = "#e2c27d";
const IVORY = "#f7f4ee";

/* ───────── timeline helpers ───────── */

type KF = readonly (readonly [number, number])[];
const ease = (p: number) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
const outBack = (p: number) => 1 + 2.2 * Math.pow(p - 1, 3) + 1.2 * Math.pow(p - 1, 2);

/** keyframe interpolation with cubic in-out between stops */
function kf(v: number, k: KF, e: (p: number) => number = ease): number {
  if (v <= k[0][0]) return k[0][1];
  for (let i = 1; i < k.length; i++) {
    if (v <= k[i][0]) {
      const [t0, a] = k[i - 1];
      const [t1, b] = k[i];
      return a + (b - a) * e((v - t0) / (t1 - t0));
    }
  }
  return k[k.length - 1][1];
}
/** smooth 0→1→0 window */
const win = (v: number, a: number, b: number, f = 0.3) => kf(v, [[a, 0], [a + f, 1], [b - f, 1], [b, 0]]);
/** speech-like flutter 0..1 */
const flutter = (v: number, seed = 0) =>
  0.35 + 0.65 * Math.abs(Math.sin(v * 5.3 + seed) * Math.sin(v * 1.9 + seed * 2.1 + 0.6));

// who is speaking
const botEnv = (v: number) => Math.max(win(v, 3.3, 4.8), win(v, 8.9, 10.5));
const callerEnv = (v: number) => Math.max(win(v, 4.9, 8.0), win(v, 10.5, 11.25, 0.2));
const ringEnv = (v: number) => Math.max(win(v, 0.3, 1.15, 0.12), win(v, 1.45, 2.3, 0.12));

// orb transport
const ORB_Y: KF = [[0, 195], [11.2, 195], [11.95, 96], [14.9, 96], [15.5, 195], [DUR, 195]];
const ORB_S: KF = [[0, 0.2], [2.45, 0.2], [3.15, 1], [8.45, 1], [8.62, 1.16], [9.0, 1], [11.2, 1], [11.95, 0.56], [14.9, 0.56], [15.5, 1], [15.75, 1], [16.4, 0.2], [DUR, 0.2]];
const ORB_O: KF = [[0, 0], [2.45, 0], [2.85, 1], [15.9, 1], [16.35, 0], [DUR, 0]];

type T = MotionValue<number>;

/** zero-size anchor at a stage coordinate; children are centred on it */
function At({ x, y, children, style }: { x: number; y: number; children: ReactNode; style?: CSSProperties }) {
  return (
    <div className="absolute flex h-0 w-0 items-center justify-center" style={{ left: x, top: y, ...style }}>
      {children}
    </div>
  );
}

/* ───────── pieces ───────── */

const WAVE_W = 960;
function wavePath(amp: number, phase: number) {
  let d = "";
  for (let x = 0; x <= WAVE_W; x += 4) {
    const y =
      40 +
      amp *
        (Math.sin((x / 160) * Math.PI * 2 + phase) * 0.55 +
          Math.sin((x / 64) * Math.PI * 2 + phase * 2.3) * 0.28 +
          Math.sin((x / 40) * Math.PI * 2 + phase * 0.7) * 0.17);
    d += `${x === 0 ? "M" : "L"}${x} ${y.toFixed(1)}`;
  }
  return d;
}
const WAVE_A = wavePath(30, 0);
const WAVE_B = wavePath(22, 1.9);

function Wave({ t, color, env, dir, seed }: { t: T; color: string; env: (v: number) => number; dir: 1 | -1; seed: number }) {
  const opacity = useTransform(t, (v) => env(v));
  const scaleY = useTransform(t, (v) => 0.12 + 0.88 * env(v) * flutter(v, seed));
  const xa = useTransform(t, (v) => (dir === 1 ? -320 + ((v * 150) % 320) : -((v * 150) % 320)));
  const xb = useTransform(t, (v) => (dir === 1 ? -320 + ((v * 95 + 90) % 320) : -((v * 95 + 90) % 320)));
  return (
    <motion.div
      className="absolute left-1/2 top-[195px] -ml-[320px] -mt-10 h-20 w-[640px] overflow-hidden"
      style={{
        opacity,
        WebkitMaskImage: "linear-gradient(90deg,transparent,#000 22%,#000 78%,transparent)",
        maskImage: "linear-gradient(90deg,transparent,#000 22%,#000 78%,transparent)",
      }}
    >
      <motion.div className="absolute inset-0" style={{ scaleY }}>
        <motion.svg width={WAVE_W} height={80} className="absolute left-0 top-0" style={{ x: xa }} fill="none">
          <path d={WAVE_A} stroke={color} strokeWidth={2} strokeLinecap="round" />
        </motion.svg>
        <motion.svg width={WAVE_W} height={80} className="absolute left-0 top-0" style={{ x: xb, opacity: 0.4 }} fill="none">
          <path d={WAVE_B} stroke={color} strokeWidth={1.25} strokeLinecap="round" />
        </motion.svg>
      </motion.div>
    </motion.div>
  );
}

function RingPulse({ t, i }: { t: T; i: number }) {
  const scale = useTransform(t, (v) => 0.55 + ((v * 0.85 + i / 3) % 1) * 1.7);
  const opacity = useTransform(t, (v) => (1 - ((v * 0.85 + i / 3) % 1)) * 0.6 * kf(v, [[0.2, 0], [0.5, 1], [2.2, 1], [2.6, 0]]));
  return <motion.span className="absolute h-[150px] w-[150px] rounded-full border" style={{ scale, opacity, borderColor: GOLD_L }} />;
}

/** thin rings falling INTO the orb while the caller speaks: the agent listens */
function ListenRing({ t, i }: { t: T; i: number }) {
  const scale = useTransform(t, (v) => 2.3 - ((v * 0.7 + i / 2) % 1) * 1.3);
  const opacity = useTransform(t, (v) => {
    const p = (v * 0.7 + i / 2) % 1;
    return Math.sin(p * Math.PI) * 0.35 * callerEnv(v);
  });
  return <motion.span className="absolute h-[104px] w-[104px] rounded-full border" style={{ scale, opacity, borderColor: IVORY }} />;
}

function PhoneBody({ t }: { t: T }) {
  const opacity = useTransform(t, (v) => kf(v, [[0, 1], [2.4, 1], [2.85, 0], [15.95, 0], [16.5, 1], [DUR, 1]]));
  const scale = useTransform(t, (v) => kf(v, [[0, 1], [2.3, 1.04], [2.9, 0.45], [15.9, 0.45], [16.6, 1], [DUR, 1]]));
  const rotateY = useTransform(t, (v) => kf(v, [[0, -24], [2.3, -16], [2.9, 0], [15.9, 0], [16.7, -24], [DUR, -24]]) + Math.sin((v / DUR) * Math.PI * 2) * 3);
  const rotateX = useTransform(t, (v) => kf(v, [[0, 12], [2.3, 8], [2.9, 0], [15.9, 0], [16.7, 12], [DUR, 12]]));
  const rotateZ = useTransform(t, (v) => Math.sin(v * 46) * 3.2 * ringEnv(v));
  const x = useTransform(t, (v) => Math.sin(v * 46 + 1) * 1.6 * ringEnv(v));
  const y = useTransform(t, (v) => Math.sin((v / DUR) * Math.PI * 4) * 3);
  const screenGlow = useTransform(t, (v) => 0.25 + 0.75 * Math.max(ringEnv(v), kf(v, [[2.3, 0], [2.6, 1], [2.9, 0]])));
  const callUi = useTransform(t, (v) => kf(v, [[0, 0.35], [0.3, 1], [2.5, 1], [2.8, 0.35], [DUR, 0.35]]));
  const shadow = useTransform(t, (v) => 0.55 * kf(v, [[0, 1], [2.4, 1], [2.85, 0], [15.95, 0], [16.5, 1], [DUR, 1]]));

  return (
    <At x={160} y={195} style={{ perspective: 700 }}>
      <motion.span
        className="absolute top-[98px] h-5 w-36 rounded-[50%]"
        style={{ opacity: shadow, background: "radial-gradient(closest-side,rgba(201,154,62,.45),transparent)" }}
      />
      <motion.div
        className="relative h-[176px] w-[92px] shrink-0 rounded-[24px]"
        style={{
          opacity,
          scale,
          rotateX,
          rotateY,
          rotateZ,
          x,
          y,
          background: "linear-gradient(155deg,#2a4f86 0%,#12294b 38%,#081629 100%)",
          boxShadow:
            "0 0 0 1px rgba(226,194,125,.5), inset 0 1px 0 rgba(255,255,255,.35), 14px 22px 40px -12px rgba(0,0,0,.8), 0 0 60px -10px rgba(201,154,62,.45)",
        }}
      >
        <div className="absolute inset-[5px] overflow-hidden rounded-[19px] bg-[#040b16]">
          <motion.span
            className="absolute inset-0"
            style={{ opacity: screenGlow, background: "radial-gradient(circle at 50% 46%,rgba(226,194,125,.55),rgba(201,154,62,.12) 45%,transparent 70%)" }}
          />
          <span className="absolute left-1/2 top-[7px] h-[5px] w-7 -translate-x-1/2 rounded-full bg-black/80" />
          <motion.div className="absolute inset-0 flex flex-col items-center justify-center gap-2" style={{ opacity: callUi }}>
            <span
              className="flex h-10 w-10 items-center justify-center rounded-full"
              style={{ background: `linear-gradient(180deg,${GOLD_L},${GOLD})`, boxShadow: "0 0 22px rgba(226,194,125,.7)" }}
            >
              <Phone className="h-[18px] w-[18px] text-[#0e2240]" strokeWidth={2.2} />
            </span>
            <span dir="rtl" className="text-[9px] font-bold tracking-wide text-white/90">שיחה נכנסת</span>
          </motion.div>
          {/* glass reflection */}
          <span className="absolute -left-6 -top-4 h-28 w-16 rotate-[24deg] bg-gradient-to-b from-white/[0.14] to-transparent" />
        </div>
      </motion.div>
    </At>
  );
}

function EqBar({ t, i }: { t: T; i: number }) {
  const scaleY = useTransform(t, (v) => {
    const speak = botEnv(v);
    const listen = callerEnv(v) * 0.35;
    const m = [0.55, 0.85, 1, 0.8, 0.5][i];
    return 0.16 + m * (speak * (0.25 + 0.75 * Math.abs(Math.sin(v * (7 + i * 1.3) + i * 1.7))) + listen * Math.abs(Math.sin(v * 3 + i)));
  });
  return <motion.span className="h-9 w-[5px] rounded-full bg-[#0e2240]" style={{ scaleY }} />;
}

function Orb({ t }: { t: T }) {
  const y = useTransform(t, (v) => kf(v, ORB_Y) + Math.sin(v * 1.4) * 2.5);
  const scale = useTransform(t, (v) => kf(v, ORB_S, v > 2.4 && v < 3.2 ? outBack : ease) * (1 + 0.05 * botEnv(v) * flutter(v, 1)));
  const opacity = useTransform(t, (v) => kf(v, ORB_O));
  const halo = useTransform(t, (v) => 0.85 + 0.25 * botEnv(v) * flutter(v, 1) + kf(v, [[8.4, 0], [8.62, 0.7], [9.3, 0], [12.3, 0], [12.5, 0.5], [13.2, 0]]));
  const haloO = useTransform(t, (v) => 0.55 + 0.45 * Math.max(botEnv(v), kf(v, [[8.4, 0], [8.62, 1], [9.4, 0]])));
  const flash = useTransform(t, (v) => kf(v, [[2.5, 0], [2.75, 0.9], [3.3, 0], [8.45, 0], [8.62, 0.85], [9.2, 0]]));
  const burstS = useTransform(t, (v) => kf(v, [[8.5, 0.9], [9.5, 3]]));
  const burstO = useTransform(t, (v) => kf(v, [[8.5, 0], [8.62, 0.8], [9.5, 0]]));

  return (
    <motion.div className="absolute left-[160px] top-0 flex h-0 w-0 items-center justify-center" style={{ y, opacity }}>
      <motion.div className="relative flex h-0 w-0 items-center justify-center" style={{ scale }}>
        <motion.span
          className="absolute h-[300px] w-[300px] rounded-full"
          style={{ scale: halo, opacity: haloO, background: "radial-gradient(closest-side,rgba(226,194,125,.42),rgba(201,154,62,.14) 45%,transparent 72%)" }}
        />
        <ListenRing t={t} i={0} />
        <ListenRing t={t} i={1} />
        <motion.span className="absolute h-[104px] w-[104px] rounded-full border-2" style={{ scale: burstS, opacity: burstO, borderColor: GOLD_L }} />

        {/* orbit rings: flat discs tipped in 3D */}
        <span className="absolute flex h-0 w-0 items-center justify-center" style={{ transform: "rotateX(72deg) rotateY(-14deg)" }}>
          <span className="vbf-anim vbf-spin absolute h-[176px] w-[176px] rounded-full border border-[#e2c27d]/45">
            <span className="absolute -top-[4px] left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[#fff3cf] shadow-[0_0_10px_3px_rgba(226,194,125,.8)]" />
          </span>
        </span>
        <span className="absolute flex h-0 w-0 items-center justify-center" style={{ transform: "rotateX(66deg) rotateY(38deg)" }}>
          <span className="vbf-anim vbf-spin-rev absolute h-[214px] w-[214px] rounded-full border border-white/15">
            <span className="absolute -bottom-[3px] left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-white/80" />
          </span>
        </span>

        {/* core sphere */}
        <span
          className="absolute flex h-[104px] w-[104px] items-center justify-center gap-[5px] rounded-full"
          style={{
            background: "radial-gradient(circle at 34% 28%,#fff8e3 0%,#f1dda6 16%,#dcb664 38%,#c99a3e 60%,#7a5417 100%)",
            boxShadow: "0 0 46px rgba(226,194,125,.55), inset -10px -14px 26px rgba(60,36,4,.55), inset 6px 8px 16px rgba(255,255,255,.35)",
          }}
        >
          {[0, 1, 2, 3, 4].map((i) => (
            <EqBar key={i} t={t} i={i} />
          ))}
        </span>
        <motion.span
          className="absolute h-[180px] w-[180px] rounded-full"
          style={{ opacity: flash, background: "radial-gradient(closest-side,#fffdf5,rgba(255,244,214,.6) 40%,transparent 75%)" }}
        />
      </motion.div>
    </motion.div>
  );
}

/** title card: gold kicker + headline, rising in and out */
function Title({ t, a, b, kicker, children }: { t: T; a: number; b: number; kicker: string; children: ReactNode }) {
  const opacity = useTransform(t, (v) => win(v, a, b, 0.4));
  const y = useTransform(t, (v) => kf(v, [[a, 14], [a + 0.5, 0], [b - 0.4, 0], [b, -10]]));
  const ky = useTransform(t, (v) => kf(v, [[a, 8], [a + 0.4, 0]]));
  const line = useTransform(t, (v) => kf(v, [[a + 0.1, 0], [a + 0.7, 1]]));
  return (
    <At x={160} y={52}>
      <motion.div dir="rtl" className="flex shrink-0 flex-col items-center whitespace-nowrap text-center" style={{ opacity }}>
        <motion.span className="text-[10.5px] font-bold tracking-[0.22em]" style={{ y: ky, color: GOLD_L }}>
          {kicker}
        </motion.span>
        <motion.span className="mt-1 text-[23px] font-extrabold leading-tight text-white" style={{ y }}>
          {children}
        </motion.span>
        <motion.span className="mt-2 h-px w-12" style={{ scaleX: line, background: `linear-gradient(90deg,transparent,${GOLD},transparent)` }} />
      </motion.div>
    </At>
  );
}

type SubWord = { w: string; hot?: number };
function Word({ t, at, word, end }: { t: T; at: number; word: SubWord; end: number }) {
  const opacity = useTransform(t, (v) => kf(v, [[at, 0], [at + 0.22, 1], [end - 0.3, 1], [end, 0]]));
  const y = useTransform(t, (v) => kf(v, [[at, 7], [at + 0.28, 0]]));
  const color = useTransform(t, (v) => (word.hot !== undefined && v >= word.hot ? GOLD_L : "rgba(255,255,255,.92)"));
  return (
    <motion.span className="inline-block" style={{ opacity, y, color, fontWeight: word.hot !== undefined ? 800 : 500 }}>
      {word.w}
    </motion.span>
  );
}

/** a spoken line, as film subtitles: speaker tag + words arriving in rhythm */
function Sub({ t, a, b, who, words, step = 0.13 }: { t: T; a: number; b: number; who: "bot" | "caller"; words: SubWord[]; step?: number }) {
  const tag = useTransform(t, (v) => win(v, a, b, 0.25));
  return (
    <At x={160} y={352}>
      <div dir="rtl" className="flex w-[290px] shrink-0 flex-col items-center text-center">
        <motion.span
          className="mb-1.5 flex items-center gap-1.5 text-[10px] font-bold tracking-[0.18em]"
          style={{ opacity: tag, color: who === "bot" ? GOLD_L : "rgba(255,255,255,.6)" }}
        >
          <span className="h-1.5 w-1.5 rounded-full" style={{ background: who === "bot" ? GOLD_L : "rgba(255,255,255,.7)" }} />
          {who === "bot" ? "הסוכן" : "הלקוח"}
        </motion.span>
        <span className="flex h-[46px] flex-wrap content-start justify-center gap-x-[5px] text-[15.5px] leading-[23px]">
          {words.map((word, i) => (
            <Word key={i} t={t} at={a + 0.12 + i * step} word={word} end={b} />
          ))}
        </span>
      </div>
    </At>
  );
}

/** a key word that lifts out of the subtitle, floats by the orb, then is pulled in */
function Keyword({ t, at, sx, sy, text, seed }: { t: T; at: number; sx: number; sy: number; text: string; seed: number }) {
  const IN = 8.0 + seed * 0.08;
  const x = useTransform(t, (v) => kf(v, [[at, 160], [at + 0.75, sx], [IN, sx], [IN + 0.55, 160]]) + Math.sin(v * 1.3 + seed * 2) * 3 * win(v, at + 0.5, IN + 0.2));
  const y = useTransform(t, (v) => kf(v, [[at, 356], [at + 0.75, sy], [IN, sy], [IN + 0.55, 195]]) + Math.cos(v * 1.7 + seed * 3) * 3 * win(v, at + 0.5, IN + 0.2));
  const scale = useTransform(t, (v) => kf(v, [[at, 0.7], [at + 0.75, 1], [IN, 1], [IN + 0.55, 0.15]]));
  const opacity = useTransform(t, (v) => kf(v, [[at + 0.2, 0], [at + 0.5, 1], [IN + 0.3, 1], [IN + 0.55, 0]]));
  return (
    <motion.div className="absolute left-0 top-0 flex h-0 w-0 items-center justify-center" style={{ x, y, scale, opacity }}>
      <span
        dir="rtl"
        className="flex shrink-0 items-center gap-2 whitespace-nowrap text-[16px] font-extrabold"
        style={{ color: "#f6e3ae", textShadow: "0 0 18px rgba(226,194,125,.55), 0 2px 10px rgba(4,11,22,.9)" }}
      >
        <span className="h-[5px] w-[5px] rotate-45" style={{ background: GOLD_L }} />
        {text}
      </span>
    </motion.div>
  );
}

function Tick({ t, at, end, children }: { t: T; at: number; end: number; children: ReactNode }) {
  const opacity = useTransform(t, (v) => kf(v, [[at, 0], [at + 0.3, 1], [end - 0.4, 1], [end, 0]]));
  const y = useTransform(t, (v) => kf(v, [[at, 8], [at + 0.35, 0]]));
  const draw = useTransform(t, (v) => kf(v, [[at + 0.1, 1], [at + 0.45, 0]]));
  return (
    <motion.span className="flex items-center gap-1 whitespace-nowrap" style={{ opacity, y }}>
      <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
        <motion.path d="M2 6.4 4.8 9 10 3.2" stroke={GOLD_L} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1" style={{ strokeDashoffset: draw }} />
      </svg>
      {children}
    </motion.span>
  );
}

/** the action beat: a calendar that draws itself + the booked meeting */
function Action({ t }: { t: T }) {
  const A = 11.55;
  const END = 15.2;
  const out = useTransform(t, (v) => kf(v, [[END - 0.45, 1], [END, 0]]));
  const iconO = useTransform(t, (v) => kf(v, [[A, 0], [A + 0.2, 1]]));
  const iconS = useTransform(t, (v) => kf(v, [[A, 0.8], [A + 0.7, 1], [12.35, 1], [12.5, 1.1], [12.8, 1]]));
  const frame = useTransform(t, (v) => kf(v, [[A, 1], [A + 0.75, 0]]));
  const bar = useTransform(t, (v) => kf(v, [[A + 0.35, 1], [A + 0.8, 0]]));
  const check = useTransform(t, (v) => kf(v, [[12.25, 1], [12.6, 0]]));
  const fill = useTransform(t, (v) => kf(v, [[12.2, 0], [12.5, 1]]));
  const glow = useTransform(t, (v) => kf(v, [[A, 0], [12.5, 1]]));
  const ringS = useTransform(t, (v) => kf(v, [[12.35, 0.6], [13.3, 2.2]]));
  const ringO = useTransform(t, (v) => kf(v, [[12.35, 0], [12.5, 0.8], [13.3, 0]]));
  const hO = useTransform(t, (v) => kf(v, [[12.4, 0], [12.8, 1]]));
  const hY = useTransform(t, (v) => kf(v, [[12.4, 16], [12.9, 0]]));
  const dO = useTransform(t, (v) => kf(v, [[12.75, 0], [13.1, 1]]));
  const dY = useTransform(t, (v) => kf(v, [[12.75, 10], [13.15, 0]]));
  // link from the orb down to the action
  const link = useTransform(t, (v) => kf(v, [[11.5, 0], [11.9, 1]]));

  return (
    <motion.div className="absolute inset-0" style={{ opacity: out }}>
      <motion.span
        className="absolute left-[160px] top-[126px] h-[32px] w-px origin-top"
        style={{ scaleY: link, opacity: iconO, background: `linear-gradient(180deg,${GOLD_L},transparent)` }}
      />
      <At x={160} y={208}>
        <motion.span
          className="absolute h-[230px] w-[230px] rounded-full"
          style={{ opacity: glow, background: "radial-gradient(closest-side,rgba(201,154,62,.3),transparent 70%)" }}
        />
        <motion.span className="absolute h-[104px] w-[104px] rounded-full border" style={{ scale: ringS, opacity: ringO, borderColor: GOLD_L }} />
        <motion.svg width="108" height="108" viewBox="0 0 84 84" fill="none" className="absolute" style={{ opacity: iconO, scale: iconS }}>
          <motion.rect x="12" y="16" width="60" height="56" rx="13" fill="rgba(226,194,125,.14)" style={{ opacity: fill }} />
          <motion.rect x="12" y="16" width="60" height="56" rx="13" stroke={GOLD_L} strokeWidth="2.6" pathLength={1} strokeDasharray="1" style={{ strokeDashoffset: frame }} />
          <motion.path d="M12 33h60M28 9v13M56 9v13" stroke={GOLD_L} strokeWidth="2.6" strokeLinecap="round" pathLength={1} strokeDasharray="1" style={{ strokeDashoffset: bar }} />
          <motion.path d="M30 52.5 38.5 61 55 43.5" stroke="#fff6dc" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1" style={{ strokeDashoffset: check }} />
        </motion.svg>
      </At>
      <At x={160} y={290}>
        <motion.span dir="rtl" className="shrink-0 whitespace-nowrap text-[30px] font-extrabold leading-none text-white" style={{ opacity: hO, y: hY }}>
          נקבעה פגישה
        </motion.span>
      </At>
      <At x={160} y={324}>
        <motion.span
          dir="rtl"
          className="shrink-0 whitespace-nowrap text-[17px] font-bold tabular-nums tracking-wide"
          style={{ opacity: dO, y: dY, color: GOLD_L }}
        >
          מחר · 10:00 · בית שמש
        </motion.span>
      </At>
      <At x={160} y={366}>
        <div dir="rtl" className="flex shrink-0 items-center gap-3 text-[12.5px] font-semibold text-white/85">
          <Tick t={t} at={13.3} end={END}>הליד נשמר</Tick>
          <Tick t={t} at={13.65} end={END}>SMS ללקוח</Tick>
          <Tick t={t} at={14.0} end={END}>סיכום לנציג</Tick>
        </div>
      </At>
    </motion.div>
  );
}

// deterministic dust field (no Math.random: identical on server and client)
const DUST = Array.from({ length: 22 }, (_, i) => {
  const r = (n: number) => {
    const s = Math.sin((i + 1) * n) * 43758.5453;
    return s - Math.floor(s);
  };
  return { x: r(12.9898) * 100, y: r(78.233) * 100, s: 1 + r(39.425) * 2.2, d: 6 + r(7.31) * 9, delay: -r(3.7) * 12, gold: r(5.1) > 0.45 };
});

const CSS = `
@keyframes vbf-spin{to{transform:rotate(360deg)}}
@keyframes vbf-float{0%{transform:translate3d(0,14px,0);opacity:0}25%{opacity:.85}75%{opacity:.5}100%{transform:translate3d(8px,-34px,0);opacity:0}}
.vbf-spin{animation:vbf-spin 9s linear infinite}
.vbf-spin-rev{animation:vbf-spin 14s linear infinite reverse}
.vbf-dust{animation:vbf-float linear infinite}
[data-film]:not([data-film="play"]) .vbf-anim{animation-play-state:paused}
[data-film="still"] .vbf-dust{animation:none;opacity:.5}
`;

export default function VoiceBotFilm() {
  const ref = useRef<HTMLDivElement>(null);
  const t = useMotionValue(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.dataset.film = "still";
      t.set(STILL);
      return;
    }

    let raf = 0;
    let last = 0;
    let onScreen = true;
    const frame = (now: number) => {
      const d = Math.min(now - last, 250);
      last = now;
      t.set((t.get() + d / 1000) % DUR);
      raf = requestAnimationFrame(frame);
    };
    const sync = () => {
      const run = onScreen && !document.hidden;
      if (run && !raf) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      } else if (!run && raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
      el.dataset.film = run ? "play" : "pause";
    };

    let io: IntersectionObserver | null = null;
    if ("IntersectionObserver" in window) {
      io = new IntersectionObserver(
        ([e]) => {
          onScreen = e.isIntersecting;
          sync();
        },
        { threshold: 0.15 },
      );
      io.observe(el);
    }
    document.addEventListener("visibilitychange", sync);
    sync();
    return () => {
      document.removeEventListener("visibilitychange", sync);
      io?.disconnect();
      if (raf) cancelAnimationFrame(raf);
    };
  }, [t]);

  // camera: slow push-ins, a punch when the agent answers and when it understands
  const cam = useTransform(t, (v) =>
    kf(v, [[0, 1], [2.4, 1.05], [2.75, 1.12], [3.5, 1], [8.0, 1.05], [8.62, 1.1], [9.2, 1.02], [11.2, 1.04], [11.95, 1], [14.9, 1.04], [16.5, 1], [DUR, 1]]),
  );
  const bgGold = useTransform(t, (v) => 0.35 + 0.65 * Math.max(botEnv(v), kf(v, [[11.4, 0], [12.5, 1], [14.8, 1], [15.4, 0]]), ringEnv(v) * 0.6));
  const bgBlue = useTransform(t, (v) => 0.25 + 0.75 * callerEnv(v));
  const sweepX = useTransform(t, (v) => (v < 6 ? kf(v, [[2.35, -130], [3.25, 130]]) : kf(v, [[11.15, -130], [12.05, 130]])) + "%");
  const sweepO = useTransform(t, (v) => Math.max(win(v, 2.35, 3.25, 0.3), win(v, 11.15, 12.05, 0.3)) * 0.55);
  const progress = useTransform(t, (v) => v / DUR);

  return (
    <SceneFrame
      ref={ref}
      className="!bg-none !bg-[#050d1a]"
      label="סרטון הדגמה: הטלפון מצלצל כשאין נציג פנוי, סוכן ה-AI עונה בעברית, מבין שהלקוח מחפש דירת 4 חדרים בבית שמש עד 2 מיליון, קובע פגישה למחר ב-10:00, שומר את הליד ומעביר סיכום לנציג"
    >
      <style>{CSS}</style>

      {/* set: deep backdrop, two light sources, horizon */}
      <div className="absolute inset-0" style={{ background: "radial-gradient(120% 90% at 50% 42%,#10294c 0%,#081629 48%,#040a14 100%)" }} />
      <motion.div className="absolute inset-0" style={{ opacity: bgGold, background: "radial-gradient(52% 46% at 50% 46%,rgba(201,154,62,.26),transparent 70%)" }} />
      <motion.div className="absolute inset-0" style={{ opacity: bgBlue, background: "radial-gradient(60% 40% at 50% 100%,rgba(59,99,167,.5),transparent 72%)" }} />
      <div
        className="absolute inset-x-[-30%] bottom-0 h-[42%] opacity-[0.16]"
        style={{
          backgroundImage: "linear-gradient(rgba(226,194,125,.9) 1px,transparent 1px),linear-gradient(90deg,rgba(226,194,125,.9) 1px,transparent 1px)",
          backgroundSize: "44px 44px",
          transform: "perspective(420px) rotateX(64deg)",
          transformOrigin: "50% 100%",
          WebkitMaskImage: "linear-gradient(180deg,transparent 5%,#000 90%)",
          maskImage: "linear-gradient(180deg,transparent 5%,#000 90%)",
        }}
      />
      {DUST.map((p, i) => (
        <span
          key={i}
          className="vbf-anim vbf-dust absolute rounded-full"
          style={{ left: `${p.x}%`, top: `${p.y}%`, width: p.s, height: p.s, opacity: 0, background: p.gold ? GOLD_L : "#fff", animationDuration: `${p.d}s`, animationDelay: `${p.delay}s` }}
        />
      ))}

      {/* stage: 320×420 design space, centred, scaled up from sm */}
      <div dir="ltr" className="absolute left-1/2 top-1/2 -ml-[160px] -mt-[210px] h-[420px] w-[320px] sm:scale-[1.18]">
        <motion.div className="absolute inset-0" style={{ scale: cam }}>
          <Wave t={t} color={IVORY} env={callerEnv} dir={-1} seed={0.4} />
          <Wave t={t} color={GOLD_L} env={botEnv} dir={1} seed={1.3} />

          <At x={160} y={195}>
            <RingPulse t={t} i={0} />
            <RingPulse t={t} i={1} />
            <RingPulse t={t} i={2} />
          </At>
          <PhoneBody t={t} />
          <Orb t={t} />

          <Keyword t={t} at={6.0} sx={76} sy={126} text="דירה 4 חדרים" seed={0} />
          <Keyword t={t} at={6.7} sx={250} sy={150} text="בית שמש" seed={1} />
          <Keyword t={t} at={7.3} sx={84} sy={268} text="עד 2 מיליון" seed={2} />

          <Action t={t} />
        </motion.div>

        <Title t={t} a={0.35} b={2.5} kicker="21:47 · אין נציג פנוי">הטלפון מצלצל</Title>
        <Title t={t} a={2.75} b={4.9} kicker="אחרי צלצול אחד">הסוכן עונה. בעברית.</Title>
        <Title t={t} a={5.1} b={8.1} kicker="מקשיב">מבין עברית חופשית</Title>
        <Title t={t} a={8.5} b={11.2} kicker="הבין">ויודע מה הצעד הבא</Title>
        <Title t={t} a={15.6} b={17.6} kicker="24/7">אף שיחה לא הולכת לאיבוד</Title>

        <Sub t={t} a={3.3} b={4.85} who="bot" words={[{ w: "שלום," }, { w: "כאן" }, { w: "נדל״ן" }, { w: "כהן." }, { w: "במה" }, { w: "אפשר" }, { w: "לעזור?" }]} step={0.1} />
        <Sub
          t={t}
          a={4.95}
          b={8.1}
          who="caller"
          step={0.24}
          words={[{ w: "מחפש" }, { w: "דירה," }, { w: "4", hot: 5.95 }, { w: "חדרים,", hot: 5.95 }, { w: "בבית", hot: 6.65 }, { w: "שמש,", hot: 6.65 }, { w: "עד", hot: 7.25 }, { w: "2", hot: 7.25 }, { w: "מיליון", hot: 7.25 }]}
        />
        <Sub t={t} a={8.9} b={10.5} who="bot" step={0.1} words={[{ w: "יש" }, { w: "3" }, { w: "דירות" }, { w: "מתאימות." }, { w: "נקבע" }, { w: "פגישה" }, { w: "מחר" }, { w: "ב-10:00?" }]} />
        <Sub t={t} a={10.5} b={11.3} who="caller" step={0.1} words={[{ w: "כן," }, { w: "מעולה." }]} />
      </div>

      {/* light sweep + lens vignette + film progress hairline */}
      <motion.div
        className="absolute inset-y-[-20%] left-0 w-[60%] -skew-x-12"
        style={{ x: sweepX, opacity: sweepO, background: "linear-gradient(90deg,transparent 0%,rgba(255,244,214,.06) 25%,rgba(255,250,235,.26) 50%,rgba(255,244,214,.06) 75%,transparent 100%)" }}
      />
      <div className="absolute inset-0" style={{ background: "radial-gradient(110% 85% at 50% 48%,transparent 55%,rgba(2,6,12,.75) 100%)" }} />
      <div className="absolute inset-x-6 bottom-3 h-px bg-white/10">
        <motion.span className="absolute inset-0 origin-right" style={{ scaleX: progress, background: `linear-gradient(270deg,${GOLD},${GOLD_L})` }} />
      </div>
    </SceneFrame>
  );
}
