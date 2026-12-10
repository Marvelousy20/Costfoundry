import { site } from "@/config/site";
import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/staff", "/api/", "/request/"],
    },
    sitemap: new URL("/sitemap.xml", site.url).toString(),
  };
}
