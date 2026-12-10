import { absoluteUrl, site } from "@/config/site";
import type { Metadata } from "next";

export function pageMetadata({
  title,
  description,
  path,
  index = true,
}: {
  title: string;
  description: string;
  path: string;
  index?: boolean;
}): Metadata {
  const url = absoluteUrl(path).toString();
  return {
    title,
    description,
    alternates: { canonical: url },
    robots: index ? { index: true, follow: true } : { index: false, follow: false },
    openGraph: {
      title,
      description,
      url,
      siteName: site.name,
      locale: "en_NG",
      type: "website",
    },
    twitter: {
      card: "summary",
      title,
      description,
    },
  };
}
