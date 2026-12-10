"use client";

import { useRef, type ReactNode } from "react";
import { motion } from "framer-motion";
import { Cloud, FileText, Laptop, Mic, Phone, PhoneIncoming, Smartphone, UserRound } from "lucide-react";
import SceneFrame from "./SceneFrame";
import { useSceneClock } from "./useSceneClock";

/**
 * /cloud-pbx: "השיחה מגיעה לכל מכשיר".
 * A call lands in the cloud, the greeting plays, every device rings at once,
 * the mobile answers, the call is recorded and saved. Loops. Demo data only.
 */

const END = 36;
const GREETING = "שלום, הגעתם לבוטיפון…";
// Connector paths in a 0..100 box (frame coordinates, preserveAspectRatio="none").
const IN_PATH = "M 50 13 L 50 27";
const PATHS = [
  "M 50 44 C 58 52, 82 54, 83 64", // desk phone (start / right)
  "M 50 44 C 50 52, 50 56, 50 64", // laptop (centre)
  "M 50 44 C 42 52, 18 54, 17 64", // mobile (end / left)
];

export default function RingAllScene() {
  const ref = useRef<HTMLDivElement>(null);
  const t = useSceneClock(END, 250, 20, ref);

  const incoming = t < 4;
  const typed = t < 4 ? 0 : Math.min(GREETING.length, Math.ceil(((t - 4 + 1) / 4) * GREETING.length));
  const ringing = t >= 8 && t < 14;
  const answered = t >= 14;
  const recording = t >= 14 && t < 28;
  const saved = t >= 28 && t < 35;
  const secs = answered ? Math.min(Math.floor(((t - 14) * 250) / 1000) + 1, 4) : 0;

  const status = incoming
    ? "שיחה נכנסת לענן"
    : !ringing && !answered
      ? "ברכה מושמעת למתקשר"
      : ringing
        ? "מצלצל בכל המכשירים יחד"
        : `נענה מהנייד · דנה, מהבית · 00:0${secs}`;

  return (
    <SceneFrame ref={ref} label="הדגמה: שיחה נכנסת מגיעה לענן, מצלצלת בכל המכשירים יחד ונענית מהנייד">
      <div className="absolute inset-0">
        {/* connectors */}
        <svg className="absolute inset-0 h-full w-full pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
          <path d={IN_PATH} fill="none" stroke="rgba(226,194,125,0.25)" strokeWidth="1.5" strokeDasharray="3 4" vectorEffect="non-scaling-stroke" />
          {PATHS.map((d, i) => (
            <path
              key={d}
              d={d}
              fill="none"
              stroke={answered && i === 2 ? "rgba(201,154,62,0.7)" : "rgba(255,255,255,0.14)"}
              strokeWidth="1.5"
              strokeDasharray="3 4"
              vectorEffect="non-scaling-stroke"
              className={`transition-opacity duration-500 ${answered && i !== 2 ? "opacity-20" : "opacity-100"}`}
            />
          ))}
          {incoming && (
            <motion.circle
              r="0.9"
              fill="#e2c27d"
              initial={{ offsetDistance: "0%" }}
              animate={{ offsetDistance: "100%" }}
              transition={{ duration: 0.9, repeat: Infinity, ease: "easeInOut" }}
              style={{ offsetPath: `path('${IN_PATH}')` }}
            />
          )}
          {ringing &&
            PATHS.map((d, i) => (
              <motion.circle
                key={d}
                r="0.9"
                fill="#e2c27d"
                initial={{ offsetDistance: "0%" }}
                animate={{ offsetDistance: "100%" }}
                transition={{ duration: 0.8, repeat: Infinity, ease: "easeInOut", delay: i * 0.08 }}
                style={{ offsetPath: `path('${d}')` }}
              />
            ))}
        </svg>

        {/* caller pill */}
        <div className="absolute top-[4%] inset-x-0 flex justify-center">
          <motion.div
            animate={incoming ? { scale: [1, 1.05, 1] } : { scale: 1 }}
            transition={incoming ? { duration: 0.8, repeat: Infinity } : { duration: 0.3 }}
            className="relative flex h-10 items-center gap-2 rounded-full border border-brand-primary/30 bg-brand-card/90 px-4 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.7)]"
          >
            {incoming && <span className="absolute inset-0 rounded-full border border-brand-primary/60 hero-ring" />}
            <PhoneIncoming className="h-4 w-4 text-brand-accent shrink-0" />
            <span className="text-xs font-bold text-white whitespace-nowrap">
              שיחה נכנסת · <span dir="ltr" className="tabular-nums">03-930-6454</span>
            </span>
          </motion.div>
        </div>

        {/* cloud node */}
        <div className="absolute top-[28%] left-1/2 -translate-x-1/2 h-[72px] w-[72px]">
          <span className="absolute -inset-4 rounded-full bg-brand-primary/15 blur-xl" />
          <span className="absolute inset-0 rounded-full border-2 border-brand-primary/60 hero-ring" />
          <span className="absolute inset-0 rounded-full border border-brand-accent/40 hero-ring [animation-delay:1.4s]" />
          <span className="absolute inset-0 rounded-full border-2 border-brand-primary bg-gradient-to-b from-brand-card to-brand-deep flex items-center justify-center shadow-[0_0_40px_-8px_rgba(201,154,62,0.6)]">
            <Cloud className="h-8 w-8 text-brand-accent" strokeWidth={1.6} />
          </span>
        </div>

        {/* greeting chip */}
        <div className="absolute top-[47%] inset-x-0 flex justify-center">
          <div
            className={`flex h-7 w-[64%] max-w-[230px] items-center justify-center rounded-full border border-white/10 bg-brand-deep px-3 transition-opacity duration-300 ${
              typed > 0 ? "opacity-100" : "opacity-0"
            }`}
          >
            <span className="truncate text-[11px] text-gray-200">
              {GREETING.slice(0, typed)}
              {typed > 0 && typed < GREETING.length && <span className="text-brand-accent">|</span>}
            </span>
          </div>
        </div>

        {/* devices row */}
        <div className="absolute inset-x-[3%] top-[64%] h-[26%] flex justify-between">
          {/* desk phone */}
          <Device ringing={ringing} dim={answered} label="שולחני">
            <div className="relative h-[72px] w-[96px] max-w-full rounded-xl border border-white/10 bg-gradient-to-b from-brand-card to-brand-deep flex items-center justify-center">
              <Phone className="h-6 w-6 text-gray-200" />
              <span className="absolute bottom-2 inset-x-4 grid grid-cols-4 gap-1">
                {Array.from({ length: 4 }).map((_, i) => (
                  <i key={i} className="block h-1 rounded-full bg-white/15" />
                ))}
              </span>
            </div>
          </Device>
          {/* laptop */}
          <Device ringing={ringing} dim={answered} label="מחשב">
            <div className="relative h-[72px] w-[96px] max-w-full">
              <div className="absolute inset-x-1 top-0 bottom-3 rounded-t-lg border border-white/10 bg-brand-deep overflow-hidden">
                <div className="flex h-3 items-center gap-0.5 px-1 bg-white/5">
                  <i className="block h-1 w-1 rounded-full bg-white/20" />
                  <i className="block h-1 w-1 rounded-full bg-white/20" />
                  <i className="ms-1 block h-1 flex-1 rounded-full bg-white/10" />
                </div>
                <div className="flex h-[calc(100%-0.75rem)] items-center justify-center">
                  <Laptop className="h-5 w-5 text-gray-200" />
                </div>
              </div>
              <div className="absolute inset-x-0 bottom-1 h-2 rounded-b-md bg-white/15" />
            </div>
          </Device>
          {/* mobile */}
          <Device ringing={ringing} dim={false} label="נייד" gold={answered}>
            <div className="relative h-[112px] w-[64px] -mt-5 rounded-[1rem] border-2 border-[#1d3557] bg-brand-deep overflow-hidden">
              <span
                className={`absolute inset-0 bg-gradient-to-b from-brand-primary/35 to-brand-primary/5 transition-opacity duration-500 ${
                  answered ? "opacity-100" : "opacity-0"
                }`}
              />
              <div className="relative mx-auto mt-1 h-1 w-5 rounded-full bg-white/15" />
              <div className="relative flex h-[calc(100%-0.5rem)] flex-col items-center justify-between py-2">
                <Smartphone className="h-4 w-4 text-gray-300" />
                <span className="h-3 text-[9px] font-bold tabular-nums text-white">{answered ? `00:0${secs}` : ""}</span>
                <span
                  className={`flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500 transition-opacity duration-300 ${
                    ringing || answered ? "opacity-100" : "opacity-30"
                  }`}
                >
                  <Phone className="h-3 w-3 text-white" />
                </span>
              </div>
            </div>
          </Device>
        </div>

        {/* status line + recording chip */}
        <div className="absolute bottom-[3%] inset-x-4 flex h-6 items-center justify-center gap-2">
          <span className="truncate text-[11px] sm:text-xs font-bold text-white">{status}</span>
          <span
            className={`flex h-5 shrink-0 items-center gap-1 rounded-full bg-red-500/15 px-2 text-[10px] font-bold text-red-300 transition-opacity duration-300 ${
              recording ? "opacity-100" : "opacity-0"
            }`}
          >
            <span className={`h-1.5 w-1.5 rounded-full bg-red-500 ${recording && t % 4 < 2 ? "opacity-100" : "opacity-30"}`} />
            מקליט
          </span>
        </div>

        {/* saved card slides over the device row */}
        <div
          className={`absolute inset-x-[6%] top-[66%] h-[22%] rounded-2xl border border-brand-primary/40 bg-brand-card px-4 py-3 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.8)] transition-[opacity,transform] duration-500 ${
            saved ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <div className="text-[11px] font-bold text-brand-accent mb-2">נשמר אוטומטית</div>
          <div className="grid grid-cols-3 gap-2">
            {[
              { icon: Mic, label: "הקלטה" },
              { icon: FileText, label: "תמלול" },
              { icon: UserRound, label: "כרטיס לקוח" },
            ].map(({ icon: Icon, label }) => (
              <div key={label} className="flex h-9 items-center justify-center gap-1.5 rounded-lg bg-white/5 border border-white/10">
                <Icon className="h-3.5 w-3.5 text-brand-accent shrink-0" />
                <span className="truncate text-[10px] sm:text-[11px] text-white">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SceneFrame>
  );
}

function Device({
  ringing,
  dim,
  gold = false,
  label,
  children,
}: {
  ringing: boolean;
  dim: boolean;
  gold?: boolean;
  label: string;
  children: ReactNode;
}) {
  return (
    <div className={`relative flex w-[30%] flex-col items-center transition-opacity duration-500 ${dim ? "opacity-40" : "opacity-100"}`}>
      <motion.div
        animate={ringing ? { rotate: [0, -10, 10, -6, 6, 0] } : { rotate: 0 }}
        transition={ringing ? { duration: 0.6, repeat: Infinity, repeatDelay: 0.2 } : { duration: 0.2 }}
        className="relative flex h-[72px] w-full items-center justify-center"
      >
        {ringing && <span className="absolute left-1/2 top-1/2 -ml-9 -mt-9 h-[72px] w-[72px] rounded-full border-2 border-brand-primary/70 hero-ring" />}
        {children}
      </motion.div>
      <span className={`mt-2 h-4 text-[11px] font-bold ${gold ? "text-brand-accent" : "text-gray-400"}`}>{label}</span>
    </div>
  );
}
