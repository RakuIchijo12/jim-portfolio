import type { MetadataRoute } from "next";
import { siteUrl } from "@/app/lib/data";

/** Everything is public except the contact form's endpoint. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
