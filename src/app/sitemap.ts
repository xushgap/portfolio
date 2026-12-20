import type { MetadataRoute } from "next";
import { projects } from "@/content/data";
import { SITE_URL } from "@/lib/site";

const LAST_MODIFIED = new Date("2026-12-20");

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: { path: string; priority: number; changeFrequency: "weekly" | "monthly" }[] = [
    { path: "", priority: 1.0, changeFrequency: "weekly" },
    { path: "/about", priority: 0.9, changeFrequency: "monthly" },
    { path: "/projects", priority: 0.9, changeFrequency: "weekly" },
    { path: "/cv", priority: 0.9, changeFrequency: "monthly" },
    { path: "/order", priority: 0.8, changeFrequency: "monthly" },
    { path: "/comments", priority: 0.6, changeFrequency: "weekly" },
    ...projects.map((p) => ({
      path: `/projects/${p.slug}`,
      priority: 0.8,
      changeFrequency: "monthly" as const,
    })),
  ];

  return entries.map((e) => ({
    url: `${SITE_URL}${e.path}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: e.changeFrequency,
    priority: e.priority,
  }));
}
