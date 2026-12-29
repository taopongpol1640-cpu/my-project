import type { MetadataRoute } from "next";
import { articles } from "./articles/data";
import { channel } from "./channel";

// แผนผังเว็บสำหรับ Google: เพิ่มบทความใหม่ใน articles/data.ts แล้วจะขึ้นที่นี่เอง
export default function sitemap(): MetadataRoute.Sitemap {
  const base = channel.siteUrl;
  const latest = articles.map((a) => a.date).sort().at(-1);

  return [
    { url: base, lastModified: latest, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/articles`, lastModified: latest, changeFrequency: "weekly", priority: 0.8 },
    ...articles.map((a) => ({
      url: `${base}/articles/${a.slug}`,
      lastModified: a.date,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    { url: `${base}/gear`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${base}/contact`, changeFrequency: "yearly", priority: 0.5 },
  ];
}
