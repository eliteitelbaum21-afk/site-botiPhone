import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getPostBySlug } from "@/lib/blog";

/** "קראו עוד": a small row of related articles at the bottom of a product page. */
export default function ReadMoreRow({ slugs }: { slugs: string[] }) {
  const posts = slugs.map(getPostBySlug).filter((p) => p !== undefined);
  if (posts.length === 0) return null;
  return (
    <section className="bg-brand-deep pb-10" aria-label="קראו עוד">
      <div className="container-site">
        <h2 className="text-sm font-semibold tracking-[0.14em] text-white/50 mb-4">קראו עוד</h2>
        <div className="grid gap-3 md:grid-cols-2">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group card-lux !rounded-xl px-4 py-3.5 flex items-center justify-between gap-4 hover:border-brand-primary/35 transition-colors"
            >
              <div className="min-w-0">
                <div className="font-bold text-white leading-snug">{post.title}</div>
                <div className="text-[13px] text-white/55">
                  {post.category} · {post.readTime}
                </div>
              </div>
              <ArrowLeft className="w-5 h-5 text-brand-accent shrink-0" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
