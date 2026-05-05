import type { MetadataRoute } from "next";
import { services } from "@/lib/services";
import { serviceAreas } from "@/lib/serviceAreas";
import { business } from "@/lib/business";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = business.url.replace(/\/$/, "");
  const now = new Date();

  const staticPaths = ["/", "/about", "/contact", "/reviews", "/service-area"];

  const staticEntries: MetadataRoute.Sitemap = staticPaths.map((p) => ({
    url: `${base}${p}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: p === "/" ? 1.0 : 0.8,
  }));

  const serviceEntries: MetadataRoute.Sitemap = services.map((s) => ({
    url: `${base}/services/${s.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.9,
  }));

  const cityEntries: MetadataRoute.Sitemap = serviceAreas.map((a) => ({
    url: `${base}/service-area/${a.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  return [...staticEntries, ...serviceEntries, ...cityEntries];
}
