import type { MetadataRoute } from "next";
import { projects, siteUrl } from "@/app/lib/data";

/** The home page and every case study, for search engines. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl, changeFrequency: "monthly", priority: 1 },
    ...projects.map((project) => ({
      url: `${siteUrl}/projects/${project.id}`,
      changeFrequency: "yearly" as const,
      priority: 0.8,
    })),
  ];
}
