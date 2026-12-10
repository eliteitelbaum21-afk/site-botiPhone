import JsonLd from "./JsonLd";
import Reveal from "./Reveal";

export interface FaqItem {
  question: string;
  answer: string;
}

interface FaqSectionProps {
  items: FaqItem[];
  title?: string;
  id?: string;
}

export default function FaqSection({ items, title = "שאלות נפוצות", id }: FaqSectionProps) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <section id={id} className="section-pad bg-brand-deep">
      <JsonLd data={jsonLd} />
      <div className="container-site max-w-3xl">
        <Reveal>
          <h2 className="text-[1.75rem] leading-[1.15] sm:text-4xl font-extrabold tracking-tight mb-10 text-center">{title}</h2>
        </Reveal>
        <div className="space-y-3">
          {items.map((item, idx) => (
            <Reveal key={idx} delay={idx * 0.04}>
              <details className="group rounded-xl border border-white/[0.08] bg-white/[0.03] overflow-hidden">
                <summary className="flex justify-between items-center gap-4 cursor-pointer px-4 py-4 sm:px-5 text-[15px] sm:text-base font-bold text-white list-none [&::-webkit-details-marker]:hidden">
                  {item.question}
                  <span className="text-brand-accent text-2xl font-light leading-none transition-transform group-open:rotate-45 shrink-0">+</span>
                </summary>
                <div className="px-4 sm:px-5 pb-5 text-sm sm:text-[15px] text-white/65 leading-relaxed">{item.answer}</div>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
