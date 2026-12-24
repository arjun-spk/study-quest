import type { MetadataRoute } from "next";
import { SITE_CONFIG, SITE_ROUTES } from "@/lib/brand";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_CONFIG.url.replace(/\/$/, "");
  const lastModified = new Date();

  return SITE_ROUTES.map((route) => ({
    url: `${baseUrl}${route.href}`,
    lastModified,
    changeFrequency: route.href === "/" ? "weekly" : "monthly",
    priority:
      route.href === "/"
        ? 1
        : route.href.startsWith("/destinations")
          ? 0.9
          : 0.8,
  }));
}
