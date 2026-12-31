import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/blog";
import { absoluteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = [
    { url: absoluteUrl("/"), changeFrequency: "weekly", priority: 1 },
    { url: absoluteUrl("/cloud-pbx"), changeFrequency: "monthly", priority: 0.9 },
    { url: absoluteUrl("/virtual-number"), changeFrequency: "monthly", priority: 0.9 },
    { url: absoluteUrl("/ivr"), changeFrequency: "monthly", priority: 0.9 },
    { url: absoluteUrl("/phone-system"), changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/call-center"), changeFrequency: "monthly", priority: 0.9 },
    { url: absoluteUrl("/call-recording"), changeFrequency: "monthly", priority: 0.9 },
    { url: absoluteUrl("/call-transcription"), changeFrequency: "monthly", priority: 0.9 },
    { url: absoluteUrl("/call-summaries"), changeFrequency: "monthly", priority: 0.9 },
    { url: absoluteUrl("/office-phones"), changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/business-automation"), changeFrequency: "monthly", priority: 0.9 },
    { url: absoluteUrl("/pbx-migration"), changeFrequency: "monthly", priority: 0.9 },
    { url: absoluteUrl("/examples"), changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/crm"), changeFrequency: "monthly", priority: 0.9 },
    { url: absoluteUrl("/leads"), changeFrequency: "monthly", priority: 0.9 },
    { url: absoluteUrl("/voice-bot"), changeFrequency: "monthly", priority: 0.9 },
    { url: absoluteUrl("/voice-bot/real-estate"), changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/voice-bot/law-firm"), changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/voice-bot/clinic"), changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/whatsapp-bot"), changeFrequency: "monthly", priority: 0.9 },
    { url: absoluteUrl("/ai-assistant"), changeFrequency: "monthly", priority: 0.9 },
    { url: absoluteUrl("/appointments"), changeFrequency: "monthly", priority: 0.9 },
    { url: absoluteUrl("/ai-secretary"), changeFrequency: "monthly", priority: 0.9 },
    { url: absoluteUrl("/ai-agents"), changeFrequency: "monthly", priority: 0.9 },
    { url: absoluteUrl("/campaigns"), changeFrequency: "monthly", priority: 0.9 },
    { url: absoluteUrl("/privacy"), changeFrequency: "yearly", priority: 0.2 },
    { url: absoluteUrl("/data-deletion"), changeFrequency: "yearly", priority: 0.2 },
    { url: absoluteUrl("/blog"), changeFrequency: "weekly", priority: 0.7 },
    { url: absoluteUrl("/about"), changeFrequency: "monthly", priority: 0.6 },
    { url: absoluteUrl("/contact"), changeFrequency: "yearly", priority: 0.6 },
  ];

  const blogPages: MetadataRoute.Sitemap = getAllPosts().map((post) => ({
    url: absoluteUrl(`/blog/${post.slug}`),
    lastModified: new Date(post.updated ?? post.date),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticPages, ...blogPages];
}
