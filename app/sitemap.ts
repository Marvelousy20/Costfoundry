import { site } from "@/config/site";
import type { MetadataRoute } from "next";

const paths = ["/", "/sample-report", "/budget-tracking", "/start", "/about", "/contact", "/privacy", "/terms"];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => ({
    url: new URL(path, site.url).toString(),
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : 0.7,
  }));
}
