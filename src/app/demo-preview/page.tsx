import type { Metadata } from "next";
import SectionHead from "@/components/blocks/SectionHead";
import DemoVariantA from "@/components/demo/DemoVariantA";
import DemoVariantB from "@/components/demo/DemoVariantB";
import DemoVariantC from "@/components/demo/DemoVariantC";
import { demosFor } from "@/lib/demos";

/** Temporary: the three candidate designs for the /voice-bot demo-calls section. */
export const metadata: Metadata = { title: "Demo section preview", robots: { index: false, follow: false } };

const variants = [
  { key: "a", C: DemoVariantA, bg: "bg-brand-dark" },
  { key: "b", C: DemoVariantB, bg: "bg-brand-deep" },
  { key: "c", C: DemoVariantC, bg: "bg-brand-dark" },
];

export default function DemoPreviewPage() {
  const list = demosFor("/voice-bot");
  return (
    <>
      {variants.map(({ key, C, bg }) => (
        <section key={key} id={`demo-${key}`} className={`section-pad ${bg} overflow-x-clip`} aria-labelledby={`demo-${key}-title`}>
          <div className="container-site">
            <SectionHead center eyebrow="שיחות לדוגמה" id={`demo-${key}-title`} title={<>תשמעו <span className="text-gradient">בעצמכם</span></>} lead="שלוש שיחות, שלושה עסקים. לחצו והקשיבו." />
            <C demos={list} />
          </div>
        </section>
      ))}
    </>
  );
}
