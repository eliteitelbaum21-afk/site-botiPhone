import { ogContentType, ogImage, ogSize } from "@/lib/og";
import { getAllPosts, getPostBySlug } from "@/lib/blog";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = "מאמר במרכז הידע של בוטיפון";

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

/** Greedy wrap of the article title into up to 3 lines for the share image. */
function wrapTitle(title: string, max = 26): string[] {
  const lines: string[] = [];
  for (const word of title.split(" ")) {
    const last = lines[lines.length - 1];
    if (last !== undefined && (last.length + 1 + word.length <= max || lines.length === 3)) {
      lines[lines.length - 1] = `${last} ${word}`;
    } else {
      lines.push(word);
    }
  }
  return lines;
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return ogImage(["מרכז ידע:", "בוט טלפוני AI, מרכזייה ו-CRM"]);
  return ogImage(wrapTitle(post.title), `מרכז ידע · ${post.category}`);
}
