import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "https://wondernestlearning.com";
  return [
    { url: base, lastModified: new Date(), changeFrequency: "weekly", priority: 1.0 },
    { url: `${base}/experiments`, lastModified: new Date(), changeFrequency: "daily", priority: 0.9 },
    { url: `${base}/printables`, lastModified: new Date(), changeFrequency: "daily", priority: 0.9 }
  ];
}
