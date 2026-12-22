import type { ReactNode } from "react";
import type { ContentBlock } from "@/lib/blog";
import Reveal from "./Reveal";
import RichText from "./RichText";

interface SeoGuideProps {
  /** anchor id of the section */
  id?: string;
  eyebrow?: string;
  title: ReactNode;
  /** one or two lines under the heading */
  intro?: string;
  /** direct answer shown as a highlighted box (the "what is X" definition) */
  answer?: { label: string; text: string };
  blocks: ContentBlock[];
  /** small print under the guide (e.g. a disclaimer) */
  note?: string;
}

const LINKS =
  "[&_a]:font-semibold [&_a]:text-brand-accent [&_a]:underline [&_a]:decoration-brand-primary/40 [&_a]:underline-offset-4 hover:[&_a]:text-white [&_strong]:font-bold [&_strong]:text-white";

function Block({ block }: { block: ContentBlock }) {
  switch (block.type) {
    case "h2":
    case "h3":
      return (
        <h3 className="mt-12 mb-4 flex items-center gap-3 text-xl sm:text-2xl font-extrabold tracking-tight text-white first:mt-0">
          <span aria-hidden className="h-6 w-1 shrink-0 rounded-full bg-gradient-to-b from-[#f1dda6] to-brand-primary" />
          <RichText text={block.text} />
        </h3>
      );
    case "ul":
      return (
        <ul className="mb-6 space-y-3">
          {block.items.map((item, i) => (
            <li key={i} className="flex gap-3">
              <span aria-hidden className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-brand-primary" />
              <span className="min-w-0">
                <RichText text={item} />
              </span>
            </li>
          ))}
        </ul>
      );
    case "ol":
      return (
        <ol start={block.start} className="mb-6 grid gap-2.5">
          {block.items.map((item, i) => (
            <li
              key={i}
              className="flex items-start gap-3.5 rounded-xl border border-white/[0.07] bg-white/[0.03] px-4 py-3.5"
            >
              <span
                aria-hidden
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-primary/15 text-sm font-bold text-brand-accent"
              >
                {(block.start ?? 1) + i}
              </span>
              <span className="min-w-0">
                <RichText text={item} />
              </span>
            </li>
          ))}
        </ol>
      );
    case "table":
      return (
        <div className="mb-6 overflow-x-auto rounded-xl border border-white/10 bg-white/[0.02]">
          <table className="w-full min-w-[34rem] border-collapse text-start text-[15px] leading-relaxed">
            <thead>
              <tr>
                {block.head.map((cell, i) => (
                  <th key={i} scope="col" className="bg-white/[0.06] px-4 py-3 text-start font-bold text-white">
                    <RichText text={cell} />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, r) => (
                <tr key={r} className="border-t border-white/[0.08]">
                  {row.map((cell, c) =>
                    c === 0 ? (
                      <th key={c} scope="row" className="px-4 py-3 text-start align-top font-bold text-brand-accent">
                        <RichText text={cell} />
                      </th>
                    ) : (
                      <td key={c} className="px-4 py-3 align-top">
                        <RichText text={cell} />
                      </td>
                    )
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    default:
      return (
        <p className="mb-5">
          <RichText text={block.text} />
        </p>
      );
  }
}

/**
 * Long-form guide inside a product page: heading, short intro, an optional
 * highlighted direct answer and article-style blocks. All text is in the HTML
 * (no collapse), in a readable column.
 */
export default function SeoGuide({ id = "guide", eyebrow, title, intro, answer, blocks, note }: SeoGuideProps) {
  return (
    <section id={id} className="section-pad scroll-mt-24 border-t border-white/[0.06] bg-brand-deep">
      <div className="container-site">
        <div className="mx-auto max-w-3xl">
          <Reveal>
            {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
            <h2 className="text-[1.75rem] leading-[1.15] sm:text-4xl font-extrabold tracking-tight text-white">{title}</h2>
            {intro && <p className="mt-4 text-base sm:text-lg leading-relaxed text-white/70">{intro}</p>}
          </Reveal>

          {answer && (
            <Reveal>
              <div className={`card-lux mt-8 !border-brand-primary/30 p-5 sm:p-7 ${LINKS}`}>
                <h3 className="mb-2 text-lg sm:text-xl font-extrabold text-brand-accent">{answer.label}</h3>
                <p className="text-base sm:text-lg leading-relaxed text-white/85">
                  <RichText text={answer.text} />
                </p>
              </div>
            </Reveal>
          )}

          <div className={`mt-10 text-base sm:text-[17px] leading-[1.8] text-white/75 ${LINKS}`}>
            {blocks.map((block, i) => (
              <Block key={i} block={block} />
            ))}
          </div>

          {note && <p className="mt-6 text-[13px] text-white/50">{note}</p>}
        </div>
      </div>
    </section>
  );
}
