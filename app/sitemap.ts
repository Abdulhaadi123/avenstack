import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo";
import { services } from "@/lib/services";

/** Every public page. The contact page appears once: its query-string variants are the same page. */
export default function sitemap(): MetadataRoute.Sitemap {
  const top = [
    { path: "/", priority: 1 },
    { path: "/services", priority: 0.9 },
    { path: "/work", priority: 0.9 },
    { path: "/contact", priority: 0.9 },
    { path: "/industries", priority: 0.7 },
    { path: "/process", priority: 0.7 },
    { path: "/about", priority: 0.7 },
    { path: "/privacy", priority: 0.2 },
    { path: "/terms", priority: 0.2 },
  ];
  return [
    ...top.map((p) => ({ url: absoluteUrl(p.path), changeFrequency: "monthly" as const, priority: p.priority })),
    ...services.map((s) => ({ url: absoluteUrl(`/services/${s.slug}`), changeFrequency: "monthly" as const, priority: 0.8 })),
  ];
}
