"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";
import { Bot, BookOpen, Building2, Car, Check, ChevronDown, Calculator, FileAudio, Headset, ListTree, Smartphone, Voicemail, Pause, Play, PhoneOutgoing, Scale, Stethoscope, Truck, Wrench, Headphones, type LucideIcon } from "lucide-react";
import type { BotDemo, DemoLine } from "@/lib/demos";

/** Same event name as DemoPlayer, so every player on a page pauses the others. */
const PLAY_EVENT = "botiphone:demo-play";

export const pauseAllDemos = () => window.dispatchEvent(new CustomEvent(PLAY_EVENT, { detail: null }));

const icons: Record<string, LucideIcon> = {
  "realestate-viewing": Building2,
  "law-intake": Scale,
  "clinic-appointment": Stethoscope,
  "after-hours-service": Wrench,
  "recorded-voice": BookOpen,
  "outbound-scheduling": PhoneOutgoing,
  "garage-service": Car,
  "accountant-docs": Calculator,
  "movers-quote": Truck,
  "crm-assistant": Bot,
  "ivr-menu": ListTree,
  "cloud-pbx-ring": Smartphone,
  "call-center-queue": Headset,
  "call-recording-summary": FileAudio,
  "after-hours-voicemail": Voicemail,
};
export const demoIcon = (id: string): LucideIcon => icons[id] ?? Headphones;

/** "משרד תיווך: פנייה על מודעה" → ["משרד תיווך", "פנייה על מודעה"] */
export const splitTitle = (title: string): [string, string] => {
  const i = title.indexOf(":");
  return i < 0 ? [title, ""] : [title.slice(0, i).trim(), title.slice(i + 1).trim()];
};

export function formatTime(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) sec = 0;
  return `${Math.floor(sec / 60)}:${String(Math.floor(sec % 60)).padStart(2, "0")}`;
}

function parseDuration(d: string): number {
  const [m, s] = d.split(":").map(Number);
  return (m || 0) * 60 + (s || 0);
}

export function useDemoAudio(demo: BotDemo) {
  const ref = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);
  const [current, setCurrent] = useState(0);
  const [duration, setDuration] = useState(() => parseDuration(demo.duration));

  useEffect(() => {
    const onOther = (e: Event) => {
      if ((e as CustomEvent<string | null>).detail !== demo.id) ref.current?.pause();
    };
    window.addEventListener(PLAY_EVENT, onOther);
    return () => window.removeEventListener(PLAY_EVENT, onOther);
  }, [demo.id]);

  useEffect(() => {
    if (!playing) return;
    let raf = 0;
    const tick = () => {
      if (ref.current) setCurrent(ref.current.currentTime);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing]);

  const play = useCallback(() => {
    const a = ref.current;
    if (!a) return;
    window.dispatchEvent(new CustomEvent(PLAY_EVENT, { detail: demo.id }));
    setStarted(true);
    a.play().catch(() => setPlaying(false));
  }, [demo.id]);

  const toggle = useCallback(() => {
    const a = ref.current;
    if (!a) return;
    if (a.paused) play();
    else a.pause();
  }, [play]);

  const seek = useCallback(
    (sec: number) => {
      const t = Math.min(Math.max(sec, 0), duration || sec);
      setStarted(true);
      setCurrent(t);
      if (ref.current) ref.current.currentTime = t;
    },
    [duration],
  );

  const jump = useCallback(
    (line: DemoLine) => {
      seek(line.at);
      play();
    },
    [seek, play],
  );

  const audio = (
    <audio
      ref={ref}
      src={demo.audio}
      preload="none"
      onPlay={() => setPlaying(true)}
      onPause={() => setPlaying(false)}
      onEnded={() => setPlaying(false)}
      onTimeUpdate={(e) => setCurrent(e.currentTarget.currentTime)}
      onLoadedMetadata={(e) => Number.isFinite(e.currentTarget.duration) && setDuration(e.currentTarget.duration)}
    />
  );

  const active = demo.lines.reduce((acc, l, i) => (l.at <= current + 0.05 ? i : acc), -1);
  const progress = duration > 0 ? Math.min(current / duration, 1) : 0;
  /** before the first play every result shows as done; while playing they light up in order */
  const stepDone = (at: number) => !started || current >= at;

  return { audio, playing, started, current, duration, progress, active, toggle, seek, jump, stepDone };
}

export type DemoAudio = ReturnType<typeof useDemoAudio>;

function barHeights(seed: string, n: number): number[] {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) h = Math.imul(h ^ seed.charCodeAt(i), 16777619);
  const rnd = () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return ((h ^= h >>> 16) >>> 0) / 4294967296;
  };
  const phrase = 3 + Math.floor(rnd() * 3);
  return Array.from({ length: n }, (_, i) => {
    const env = 0.35 + 0.65 * Math.abs(Math.sin((i / n) * Math.PI * phrase + 0.6));
    return Math.round(Math.max(14, Math.min(100, (0.3 + 0.7 * rnd()) * env * 100)));
  });
}

/** Seekable waveform. Media timelines stay LTR on RTL pages. */
export function Waveform({
  a,
  id,
  bars = 44,
  className = "h-12",
  label = "מיקום בהקלטה",
}: {
  a: DemoAudio;
  id: string;
  bars?: number;
  className?: string;
  label?: string;
}) {
  const heights = useMemo(() => barHeights(id, bars), [id, bars]);
  const ref = useRef<HTMLDivElement>(null);
  const drag = useRef(false);
  const at = (x: number) => {
    const r = ref.current!.getBoundingClientRect();
    return Math.min(Math.max((x - r.left) / r.width, 0), 1) * a.duration;
  };
  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const map: Record<string, number> = {
      ArrowRight: a.current + 5,
      ArrowUp: a.current + 5,
      ArrowLeft: a.current - 5,
      ArrowDown: a.current - 5,
      Home: 0,
      End: a.duration,
    };
    if (e.key in map) {
      e.preventDefault();
      a.seek(map[e.key]);
    }
  };
  return (
    <div
      ref={ref}
      dir="ltr"
      role="slider"
      tabIndex={0}
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={Math.round(a.duration)}
      aria-valuenow={Math.round(a.current)}
      aria-valuetext={`${formatTime(a.current)} מתוך ${formatTime(a.duration)}`}
      onKeyDown={onKey}
      onPointerDown={(e: PointerEvent<HTMLDivElement>) => {
        drag.current = true;
        e.currentTarget.setPointerCapture(e.pointerId);
        a.seek(at(e.clientX));
      }}
      onPointerMove={(e) => drag.current && a.seek(at(e.clientX))}
      onPointerUp={() => (drag.current = false)}
      onPointerCancel={() => (drag.current = false)}
      className={`flex items-center gap-[3px] cursor-pointer touch-none rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-accent ${className}`}
    >
      {heights.map((h, i) => {
        const played = a.started && i / bars < a.progress;
        return (
          <span
            key={i}
            className={`demo-anim flex-1 min-w-0 rounded-full transition-colors duration-200 ${
              !a.started ? "bg-gradient-to-b from-brand-accent/80 to-brand-primary/45" : played ? "bg-brand-accent" : "bg-white/18"
            }`}
            style={{
              height: `${h}%`,
              animation: a.playing ? `demo-wave ${900 + (i % 5) * 140}ms ease-in-out ${-(i % 7) * 120}ms infinite` : undefined,
            }}
          />
        );
      })}
    </div>
  );
}

export function PlayButton({ a, title, size = "md", ring = false }: { a: DemoAudio; title: string; size?: "md" | "lg" | "xl"; ring?: boolean }) {
  const box = { md: "w-14 h-14", lg: "w-16 h-16", xl: "w-[4.5rem] h-[4.5rem]" }[size];
  const icon = { md: "w-6 h-6", lg: "w-7 h-7", xl: "w-8 h-8" }[size];
  return (
    <span className={`relative inline-flex shrink-0 ${box}`}>
      {ring && !a.playing && (
        <span
          aria-hidden
          className="demo-anim absolute inset-0 rounded-full border border-brand-accent/60"
          style={{ animation: "demo-ring 2.2s ease-out infinite" }}
        />
      )}
      <button
        type="button"
        onClick={a.toggle}
        aria-label={a.playing ? `השהיית ההקלטה: ${title}` : `השמעת ההקלטה: ${title}`}
        className="relative w-full h-full rounded-full flex items-center justify-center text-brand-navy bg-[linear-gradient(180deg,#f1dda6,#c99a3e)] shadow-[0_12px_32px_-8px_rgba(201,154,62,0.7),inset_0_1px_0_rgba(255,255,255,0.55)] ring-4 ring-brand-primary/15 hover:brightness-110 active:translate-y-px transition focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-accent"
      >
        {a.playing ? <Pause className={`${icon} fill-current`} /> : <Play className={`${icon} fill-current translate-x-0.5`} />}
      </button>
    </span>
  );
}

export function OutcomeChips({ demo, a, className = "" }: { demo: BotDemo; a: DemoAudio; className?: string }) {
  if (!demo.outcomeSteps?.length) return null;
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`} aria-label="מה קרה במערכת אחרי השיחה">
      {demo.outcomeSteps.map((s) => {
        const done = a.stepDone(s.at);
        return (
          <li
            key={s.label}
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[0.8125rem] font-medium transition-all duration-500 ${
              done ? "border-emerald-300/25 bg-emerald-400/10 text-emerald-50" : "border-white/8 bg-white/[0.03] text-white/35"
            }`}
          >
            <span className={`flex h-4 w-4 items-center justify-center rounded-full transition-colors duration-500 ${done ? "bg-emerald-400 text-brand-deep" : "bg-white/10 text-transparent"}`}>
              <Check className="h-3 w-3" strokeWidth={3.5} />
            </span>
            {s.label}
          </li>
        );
      })}
    </ul>
  );
}

const whoLabel: Record<DemoLine["who"], string> = { bot: "הבוט", caller: "מתקשר", agent: "נציג" };

/** Chat-bubble transcript. Always rendered (SEO); the wrapper decides whether it is visible. */
export function Transcript({ demo, a, className = "" }: { demo: BotDemo; a: DemoAudio; className?: string }) {
  return (
    <ol className={`space-y-2 ${className}`} aria-label={`תמלול השיחה: ${demo.title}`}>
      {demo.lines.map((line, i) => {
        const on = a.started && i === a.active;
        const tone =
          line.who === "bot"
            ? "rounded-ss-md bg-brand-primary/12 border-brand-primary/25"
            : line.who === "agent"
              ? "rounded-ss-md bg-emerald-400/10 border-emerald-300/20"
              : "rounded-se-md bg-white/[0.06] border-white/10";
        return (
          <li key={i} className={`flex ${line.who === "caller" ? "justify-end" : "justify-start"}`}>
            <button
              type="button"
              onClick={() => a.jump(line)}
              aria-current={on ? "true" : undefined}
              className={`max-w-[88%] rounded-2xl border px-3.5 py-2 text-right transition-shadow focus-visible:outline-2 focus-visible:outline-brand-accent ${tone} ${on ? "shadow-[0_0_0_1px_rgba(226,194,125,0.7)]" : ""}`}
            >
              <span className={`block text-[0.6875rem] font-semibold mb-0.5 ${line.who === "bot" ? "text-brand-accent" : line.who === "agent" ? "text-emerald-200" : "text-white/50"}`}>
                {line.who === "bot" && demo.botLabel ? demo.botLabel : whoLabel[line.who]}
              </span>
              <span className="block text-sm leading-relaxed text-white/90">{line.text}</span>
            </button>
          </li>
        );
      })}
    </ol>
  );
}

export function TranscriptToggle({ open, onClick, controls, className = "" }: { open: boolean; onClick: () => void; controls: string; className?: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-expanded={open}
      aria-controls={controls}
      className={`inline-flex items-center gap-1.5 text-sm font-semibold text-brand-accent hover:text-white transition-colors rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-accent ${className}`}
    >
      {open ? "הסתרת התמלול" : "לתמלול השיחה"}
      <ChevronDown className={`h-4 w-4 transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
    </button>
  );
}

/** Animated collapse; children stay in the DOM when closed (inert, so not focusable). */
export function Collapse({ open, id, children }: { open: boolean; id: string; children: ReactNode }) {
  return (
    <div id={id} className={`grid transition-[grid-template-rows] duration-300 ease-out ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
      <div className="min-h-0 overflow-hidden" inert={!open}>
        {children}
      </div>
    </div>
  );
}
