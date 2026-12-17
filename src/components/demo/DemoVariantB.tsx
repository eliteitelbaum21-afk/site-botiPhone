"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { Check } from "lucide-react";
import type { BotDemo } from "@/lib/demos";
import { Collapse, PlayButton, Transcript, TranscriptToggle, Waveform, demoIcon, formatTime, pauseAllDemos, splitTitle, useDemoAudio } from "./demoKit";

/** Variant B: one featured player, segmented control, "what happened in the system" timeline. */
export default function DemoVariantB({ demos }: { demos: BotDemo[] }) {
  const [sel, setSel] = useState(0);
  const [open, setOpen] = useState(false);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const select = (i: number) => {
    pauseAllDemos();
    setSel(i);
    tabs.current[i]?.focus();
  };
  const onKey = (e: KeyboardEvent) => {
    const last = demos.length - 1;
    const next: Record<string, number> = { ArrowLeft: sel === last ? 0 : sel + 1, ArrowRight: sel === 0 ? last : sel - 1, Home: 0, End: last };
    if (e.key in next) {
      e.preventDefault();
      select(next[e.key]);
    }
  };

  return (
    <div className="card-lux relative mx-auto max-w-5xl overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute -top-40 start-1/2 h-80 w-[36rem] max-w-full -translate-x-1/2 rounded-full bg-brand-primary/15 blur-3xl rtl:translate-x-1/2" />
      <div aria-hidden className="hairline-gold absolute inset-x-0 top-0" />

      <div className="relative flex justify-center px-4 pt-6 sm:pt-8">
        <div role="tablist" aria-label="שיחות לפי סוג עסק" onKeyDown={onKey} className="grid w-full max-w-md grid-cols-3 gap-1 rounded-full border border-white/10 bg-brand-deep/70 p-1">
          {demos.map((d, i) => {
            const Icon = demoIcon(d.id);
            const on = i === sel;
            return (
              <button
                key={d.id}
                ref={(el) => void (tabs.current[i] = el)}
                type="button"
                role="tab"
                id={`demo-b-tab-${d.id}`}
                aria-selected={on}
                aria-controls={`demo-b-panel-${d.id}`}
                tabIndex={on ? 0 : -1}
                onClick={() => select(i)}
                className={`inline-flex h-10 items-center justify-center gap-1.5 rounded-full px-2 text-[0.8125rem] font-bold transition-colors sm:h-11 sm:text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent ${
                  on ? "bg-[linear-gradient(180deg,#e9cf92,#c99a3e)] text-brand-navy shadow-[0_6px_20px_-6px_rgba(201,154,62,0.7)]" : "text-white/65 hover:text-white"
                }`}
              >
                <Icon className="hidden h-4 w-4 min-[400px]:block" strokeWidth={2} />
                <span className="truncate">{d.business}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="relative grid">
        {demos.map((d, i) => (
          <div
            key={d.id}
            role="tabpanel"
            id={`demo-b-panel-${d.id}`}
            aria-labelledby={`demo-b-tab-${d.id}`}
            inert={i !== sel}
            className={`[grid-area:1/1] transition-opacity duration-300 ${i === sel ? "opacity-100" : "pointer-events-none invisible opacity-0"}`}
          >
            <Panel demo={d} open={open} setOpen={setOpen} />
          </div>
        ))}
      </div>
    </div>
  );
}

function Panel({ demo, open, setOpen }: { demo: BotDemo; open: boolean; setOpen: (v: boolean) => void }) {
  const a = useDemoAudio(demo);
  const [name, sub] = splitTitle(demo.title);
  const panel = `demo-b-tr-${demo.id}`;
  const steps = demo.outcomeSteps ?? [];

  return (
    <div>
      {a.audio}
      <div className="grid gap-8 px-5 pb-6 pt-8 sm:px-10 sm:pt-10 lg:grid-cols-[1.45fr_1fr] lg:gap-12">
        <div className="min-w-0">
          <p className="text-sm font-semibold text-brand-accent">{name}</p>
          <h3 className="mt-1 text-2xl font-extrabold leading-tight tracking-tight text-white sm:text-3xl">{sub}</h3>

          <Waveform a={a} id={demo.id} bars={56} className="mt-7 h-20 sm:h-28" />

          <div className="mt-6 flex items-center gap-4">
            <PlayButton a={a} title={demo.title} size="lg" ring />
            <div>
              <p className="text-sm font-semibold text-white">{a.playing ? "מתנגן עכשיו" : "הקשיבו לשיחה"}</p>
              <p dir="ltr" className="text-end text-sm tabular-nums text-white/50">
                {formatTime(a.current)} / {formatTime(a.duration)}
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-center rounded-2xl border border-white/8 bg-brand-deep/55 p-5 sm:p-7">
          <p className="text-xs font-semibold tracking-wide text-white/50">מה קרה במערכת</p>
          <ol className="mt-4">
            {steps.map((s, i) => {
              const done = a.stepDone(s.at);
              return (
                <li key={s.label} className="relative flex gap-3.5 pb-5 last:pb-0">
                  {i < steps.length - 1 && (
                    <span aria-hidden className={`absolute start-[0.8125rem] top-7 bottom-0 w-px transition-colors duration-500 ${a.stepDone(steps[i + 1].at) ? "bg-emerald-400/50" : "bg-white/10"}`} />
                  )}
                  <span
                    className={`relative flex h-[1.6875rem] w-[1.6875rem] shrink-0 items-center justify-center rounded-full border transition-all duration-500 ${
                      done ? "border-emerald-300/60 bg-emerald-400 text-brand-deep shadow-[0_0_18px_rgba(52,211,153,0.45)]" : "border-white/15 bg-white/5 text-transparent"
                    }`}
                  >
                    <Check className="h-3.5 w-3.5" strokeWidth={3.5} />
                  </span>
                  <div className={`transition-opacity duration-500 ${done ? "opacity-100" : "opacity-40"}`}>
                    <p className="font-bold leading-snug text-white">{s.label}</p>
                    <p dir="ltr" className="text-end text-xs tabular-nums text-white/45">
                      {formatTime(s.at)}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>

      <div className="border-t border-white/8 bg-white/[0.02] px-5 sm:px-10">
        <div className="flex justify-center py-4">
          <TranscriptToggle open={open} onClick={() => setOpen(!open)} controls={panel} />
        </div>
        <Collapse open={open} id={panel}>
          <Transcript demo={demo} a={a} className="mx-auto max-w-2xl pb-7" />
        </Collapse>
      </div>
    </div>
  );
}
