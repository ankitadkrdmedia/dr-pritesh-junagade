import type { MetadataRoute } from "next";
import { articles } from "@/lib/articles";
import { conditions } from "@/lib/conditions";
import { site } from "@/lib/site";
import { specialities } from "@/lib/specialisations";

const base = `https://${site.domain}`;

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: { path: string; priority: number }[] = [
    { path: "", priority: 1 },
    { path: "/about", priority: 0.9 },
    { path: "/specialisations", priority: 0.9 },
    { path: "/conditions", priority: 0.9 },
    { path: "/patient-care", priority: 0.8 },
    { path: "/testimonials", priority: 0.6 },
    { path: "/blog", priority: 0.8 },
    { path: "/appointment", priority: 0.9 },
    { path: "/location", priority: 0.7 },
    { path: "/referrals", priority: 0.7 },
    { path: "/privacy-policy", priority: 0.2 },
    { path: "/terms", priority: 0.2 },
    { path: "/disclaimer", priority: 0.3 },
  ];

  const now = new Date();

  return [
    ...staticRoutes.map((r) => ({
      url: `${base}${r.path}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: r.priority,
    })),
    ...specialities.map((s) => ({
      url: `${base}/specialisations/${s.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...conditions.map((c) => ({
      url: `${base}/conditions/${c.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...articles.map((a) => ({
      url: `${base}/blog/${a.slug}`,
      lastModified: new Date(a.reviewed),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
