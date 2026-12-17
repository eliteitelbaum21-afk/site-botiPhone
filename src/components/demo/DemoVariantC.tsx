"use client";

import { useState } from "react";
import { Bot, Check, PhoneIncoming } from "lucide-react";
import type { BotDemo } from "@/lib/demos";
import { Collapse, PlayButton, Transcript, TranscriptToggle, Waveform, demoIcon, formatTime, pauseAllDemos, splitTitle, useDemoAudio } from "./demoKit";

/** Variant C: the call plays inside a phone with live captions; results land beside it. */
export default function DemoVariantC({ demos }: { demos: BotDemo[] }) {
  const [sel, setSel] = useState(0);
  const [open, setOpen] = useState(false);

  return (
    <div className="mx-auto grid max-w-5xl gap-6 lg:grid-cols-[17rem_1fr] lg:items-center lg:gap-10">
      <div role="group" aria-label="בחירת שיחה" className="grid grid-cols-3 gap-2 lg:grid-cols-1 lg:gap-3">
        {demos.map((d, i) => {
          const Icon = demoIcon(d.id);
          const [name, sub] = splitTitle(d.title);
          const on = i === sel;
          return (
            <button
              key={d.id}
              type="button"
              aria-pressed={on}
              onClick={() => {
                pauseAllDemos();
                setSel(i);
              }}
              className={`flex flex-col items-center gap-2 rounded-2xl border p-3 text-center transition-all duration-300 lg:flex-row lg:gap-3.5 lg:p-4 lg:text-start focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent ${
                on
                  ? "border-brand-accent/50 bg-[linear-gradient(145deg,rgba(226,194,125,0.14),rgba(226,194,125,0.03))] shadow-[0_18px_40px_-24px_rgba(201,154,62,0.8)]"
                  : "border-white/8 bg-white/[0.03] hover:border-white/20"
              }`}
            >
              <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors lg:h-11 lg:w-11 ${on ? "bg-brand-accent text-brand-navy" : "bg-white/8 text-white/70"}`}>
                <Icon className="h-5 w-5" strokeWidth={1.8} />
              </span>
              <span className="min-w-0">
                <span className={`block text-[0.8125rem] font-bold leading-tight lg:text-base ${on ? "text-white" : "text-white/75"}`}>{d.business}</span>
                <span className="mt-0.5 hidden text-sm leading-snug text-white/50 lg:block">{sub || name}</span>
              </span>
            </button>
          );
        })}
      </div>

      <div className="grid">
        {demos.map((d, i) => (
          <div key={d.id} inert={i !== sel} className={`[grid-area:1/1] transition-opacity duration-300 ${i === sel ? "opacity-100" : "pointer-events-none invisible opacity-0"}`}>
            <Stage demo={d} open={open} setOpen={setOpen} />
          </div>
        ))}
      </div>
    </div>
  );
}

function Stage({ demo, open, setOpen }: { demo: BotDemo; open: boolean; setOpen: (v: boolean) => void }) {
  const a = useDemoAudio(demo);
  const [name] = splitTitle(demo.title);
  const panel = `demo-c-tr-${demo.id}`;
  const line = demo.lines[Math.max(a.active, 0)];
  const steps = demo.outcomeSteps ?? [];

  return (
    <div>
      {a.audio}
      <div className="grid items-center gap-6 sm:grid-cols-[auto_1fr] sm:gap-8 lg:gap-10">
        {/* phone */}
        <div className="relative mx-auto w-[17.5rem] max-w-full">
          <div aria-hidden className="absolute -inset-8 rounded-full bg-brand-secondary/25 blur-3xl" />
          <div className="relative rounded-[2.75rem] border border-white/15 bg-[linear-gradient(160deg,#1a2f52,#070f1d)] p-2.5 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(255,255,255,0.18)]">
            <div className="relative flex h-[30rem] flex-col overflow-hidden rounded-[2.25rem] bg-[radial-gradient(120%_70%_at_50%_0%,#17325c_0%,#0a1a33_55%,#06111f_100%)] px-5 pb-5 pt-9">
              <span aria-hidden className="absolute start-1/2 top-2.5 h-5 w-20 -translate-x-1/2 rounded-full bg-black/70 rtl:translate-x-1/2" />

              <p className="flex items-center justify-center gap-1.5 text-xs font-semibold text-emerald-300">
                <PhoneIncoming className="h-3.5 w-3.5" />
                {a.playing ? "שיחה פעילה" : "שיחה נכנסת"}
                <span dir="ltr" className="tabular-nums text-white/50">
                  {formatTime(a.current)}
                </span>
              </p>
              <p className="mt-1 text-center text-lg font-bold text-white">{name}</p>

              <div className="relative mx-auto mt-4 flex h-16 w-16 items-center justify-center">
                {a.playing && (
                  <span aria-hidden className="demo-anim absolute inset-0 rounded-full border border-brand-accent/60" style={{ animation: "demo-ring 1.8s ease-out infinite" }} />
                )}
                <span className="relative flex h-16 w-16 items-center justify-center rounded-full border border-brand-accent/40 bg-[linear-gradient(145deg,#2b55a0,#16305c)] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.25)]">
                  <Bot className="h-8 w-8" strokeWidth={1.6} />
                </span>
              </div>

              {/* live caption: fixed height so lines never move the layout */}
              <div className="mt-4 flex h-[8.25rem] items-center justify-center" aria-hidden>
                <p key={line.at} className="line-clamp-5 text-center text-[0.9375rem] font-medium leading-relaxed text-white/90">
                  <span className={`mb-1 block text-[0.6875rem] font-bold ${line.who === "caller" ? "text-white/50" : "text-brand-accent"}`}>
                    {line.who === "caller" ? "מתקשר" : line.who === "agent" ? "נציג" : "הבוט"}
                  </span>
                  {line.text}
                </p>
              </div>

              <Waveform a={a} id={demo.id} bars={28} className="mt-auto h-8" />
              <div className="mt-4 flex justify-center">
                <PlayButton a={a} title={demo.title} size="lg" ring />
              </div>
            </div>
          </div>
        </div>

        {/* results */}
        <div className="min-w-0">
          <p className="text-xs font-semibold tracking-wide text-white/50">ובינתיים, במערכת</p>
          <ul className="mt-3 space-y-2.5">
            {steps.map((s) => {
              const done = a.stepDone(s.at);
              return (
                <li
                  key={s.label}
                  className={`card-lux flex items-center gap-3 !rounded-2xl px-4 py-3.5 transition-all duration-500 ${done ? "opacity-100" : "translate-y-1 opacity-35"}`}
                >
                  <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors duration-500 ${done ? "bg-emerald-400 text-brand-deep" : "bg-white/10 text-transparent"}`}>
                    <Check className="h-4 w-4" strokeWidth={3.5} />
                  </span>
                  <span className="min-w-0 flex-1 font-bold leading-snug text-white">{s.label}</span>
                  <span dir="ltr" className="text-xs tabular-nums text-white/40">
                    {formatTime(s.at)}
                  </span>
                </li>
              );
            })}
          </ul>
          <TranscriptToggle open={open} onClick={() => setOpen(!open)} controls={panel} className="mt-5" />
        </div>
      </div>

      <Collapse open={open} id={panel}>
        <div className="card-lux mt-6 p-4 sm:p-6">
          <Transcript demo={demo} a={a} className="mx-auto max-w-2xl" />
        </div>
      </Collapse>
    </div>
  );
}
