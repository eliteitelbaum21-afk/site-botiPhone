import { Headphones, Phone } from "lucide-react";
import Reveal from "./Reveal";
import DemoPlayer, { DemoTabs } from "./DemoPlayer";
import { demos, demosFor } from "@/lib/demos";
import { absoluteUrl, site } from "@/lib/site";
import JsonLd from "./JsonLd";
import DemoVariantB from "./demo/DemoVariantB";

interface DemoSectionProps {
  page: string;
  id?: string;
  className?: string;
  title?: string;
  subtitle?: string;
  /** "featured": one large player with a business switcher and a system timeline */
  variant?: "tabs" | "featured";
  /** ids of more demos to offer after this page's own (e.g. related niches), so the arrows have somewhere to go */
  more?: string[];
}

/** Recorded calls with the bot; renders nothing until recordings exist. */
export default function DemoSection({ page, id, className = "", title, subtitle, variant = "featured", more = [] }: DemoSectionProps) {
  const own = demosFor(page);
  const list = [...own, ...demos.filter((d) => more.includes(d.id) && !own.includes(d))];
  if (list.length === 0) return null;

  const headingId = `demo-title-${page.replace(/\W/g, "") || "home"}`;

  const audioJsonLd = list.map((d) => ({
    "@context": "https://schema.org",
    "@type": "AudioObject",
    name: d.title,
    contentUrl: absoluteUrl(d.audio),
    encodingFormat: "audio/mpeg",
    duration: `PT${d.duration.split(":")[0]}M${d.duration.split(":")[1]}S`,
    inLanguage: "he",
    transcript: d.lines.map((l) => `${l.who === "caller" ? "מתקשר" : l.who === "bot" ? (d.botLabel ?? "בוט") : "נציג"}: ${l.text}`).join("\n"),
  }));

  return (
    <section id={id} className={`py-24 scroll-mt-20 ${className}`} aria-labelledby={headingId}>
      {audioJsonLd.map((d, i) => (
        <JsonLd key={i} data={d} />
      ))}
      <div className={`${variant === "featured" ? "max-w-6xl" : "max-w-3xl"} mx-auto px-4 sm:px-6 lg:px-8`}>
        <Reveal>
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 text-brand-accent font-semibold mb-3">
              <Headphones className="w-5 h-5" /> {list.length > 1 ? "שיחות לדוגמה" : "שיחה לדוגמה"}
            </div>
            <h2 id={headingId} className="text-3xl md:text-4xl font-bold mb-4">
              {title ?? "תשמעו איך זה נשמע"}
            </h2>
            <p className="text-lg text-gray-400 leading-relaxed">
              {subtitle ?? "לחצו ושמעו. בצד רואים מה קרה במערכת תוך כדי השיחה."}
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          {variant === "featured" ? (
            <DemoVariantB demos={list} />
          ) : list.length > 1 ? (
            <DemoTabs demos={list} />
          ) : (
            <DemoPlayer demo={list[0]} />
          )}
        </Reveal>

        {site.demoPhone && (
          <p className="mt-6 text-center text-gray-300">
            או חייגו עכשיו:{" "}
            <a
              data-track="demo"
                  href={`tel:${site.demoPhone.replace(/[^\d+]/g, "")}`}
              dir="ltr"
              className="inline-flex items-center gap-1.5 font-bold text-brand-accent hover:text-white transition-colors"
            >
              <Phone className="w-4 h-4" />
              {site.demoPhone}
            </a>
          </p>
        )}
      </div>
    </section>
  );
}
