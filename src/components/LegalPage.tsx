import type { ContentBlock } from "@/lib/blog";
import RichText from "./RichText";

function Block({ block }: { block: ContentBlock }) {
  switch (block.type) {
    case "h2":
      return <h2 className="text-2xl font-bold text-white mt-10 mb-3">{block.text}</h2>;
    case "h3":
      return <h3 className="text-xl font-bold text-white mt-8 mb-2">{block.text}</h3>;
    case "ul":
      return (
        <ul className="list-disc ps-6 space-y-2 my-4">
          {block.items.map((item, i) => (
            <li key={i}>
              <RichText text={item} />
            </li>
          ))}
        </ul>
      );
    case "ol":
      return (
        <ol className="list-decimal ps-6 space-y-2 my-4" start={block.start}>
          {block.items.map((item, i) => (
            <li key={i}>
              <RichText text={item} />
            </li>
          ))}
        </ol>
      );
    case "table":
      return null;
    default:
      return (
        <p className="my-4">
          <RichText text={block.text} />
        </p>
      );
  }
}

/** Plain, readable page for legal texts (privacy, data deletion). */
export default function LegalPage({ title, updated, blocks }: { title: string; updated: string; blocks: ContentBlock[] }) {
  return (
    <section className="pt-28 pb-20 lg:pt-36">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 text-gray-300 leading-relaxed text-[16px] [&_a]:text-brand-accent [&_a:hover]:underline">
        <h1 className="text-3xl sm:text-4xl font-black text-white mb-2">{title}</h1>
        <p className="text-sm text-gray-500 mb-8">עודכן לאחרונה: {updated}</p>
        {blocks.map((block, i) => (
          <Block key={i} block={block} />
        ))}
      </div>
    </section>
  );
}
