"use client";

import { useState } from "react";
import type { BotDemo } from "@/lib/demos";
import { Collapse, OutcomeChips, PlayButton, Transcript, TranscriptToggle, Waveform, demoIcon, formatTime, splitTitle, useDemoAudio } from "./demoKit";

/** Variant A: three call cards; side by side on desktop, swipe carousel on mobile. */
export default function DemoVariantA({ demos }: { demos: BotDemo[] }) {
  return (
    <div className="demo-scroll -mx-5 flex snap-x snap-mandatory items-start gap-4 overflow-x-auto px-5 pb-2 sm:-mx-8 sm:px-8 lg:mx-0 lg:grid lg:grid-cols-3 lg:gap-6 lg:overflow-visible lg:px-0 lg:pb-0">
      {demos.map((d, i) => (
        <CallCard key={d.id} demo={d} index={i} />
      ))}
    </div>
  );
}

function CallCard({ demo, index }: { demo: BotDemo; index: number }) {
  const a = useDemoAudio(demo);
  const [open, setOpen] = useState(false);
  const Icon = demoIcon(demo.id);
  const [name, sub] = splitTitle(demo.title);
  const panel = `demo-a-tr-${demo.id}`;

  return (
    <article className="card-lux group w-[84%] max-w-[22rem] shrink-0 snap-center overflow-hidden p-5 sm:p-6 lg:w-auto lg:max-w-none">
      {a.audio}
      <div aria-hidden className="pointer-events-none absolute -top-24 start-1/2 h-48 w-48 -translate-x-1/2 rounded-full bg-brand-primary/20 blur-3xl rtl:translate-x-1/2" />
      <span aria-hidden className="absolute top-5 end-5 text-xs font-semibold tabular-nums tracking-widest text-white/25">
        0{index + 1}
      </span>

      <div className="relative flex items-center gap-3.5">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-brand-accent/30 bg-[linear-gradient(145deg,rgba(226,194,125,0.22),rgba(226,194,125,0.04))] text-brand-accent shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]">
          <Icon className="h-6 w-6" strokeWidth={1.6} />
        </span>
        <div className="min-w-0">
          <h3 className="text-lg font-bold leading-tight text-white">{name}</h3>
          <p className="mt-0.5 truncate text-sm text-white/55">{sub}</p>
        </div>
      </div>

      <div className="relative mt-6 flex items-center gap-4 rounded-2xl border border-white/8 bg-brand-deep/60 p-3.5">
        <PlayButton a={a} title={demo.title} />
        <div className="min-w-0 flex-1">
          <Waveform a={a} id={demo.id} bars={30} className="h-11" />
          <div dir="ltr" className="mt-1.5 flex justify-between text-xs tabular-nums text-white/45">
            <span>{formatTime(a.current)}</span>
            <span>{formatTime(a.duration)}</span>
          </div>
        </div>
      </div>

      <p className="mt-5 mb-2.5 text-xs font-semibold tracking-wide text-white/45">במערכת, אחרי השיחה</p>
      <OutcomeChips demo={demo} a={a} />

      <div className="mt-5 border-t border-white/8 pt-4">
        <TranscriptToggle open={open} onClick={() => setOpen(!open)} controls={panel} />
        <Collapse open={open} id={panel}>
          <div className="demo-scroll mt-4 max-h-[19rem] overflow-y-auto overscroll-contain rounded-xl [mask-image:linear-gradient(to_bottom,black_82%,transparent)] pb-6">
            <Transcript demo={demo} a={a} />
          </div>
        </Collapse>
      </div>
    </article>
  );
}
