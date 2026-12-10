import { contactEmail, site } from "@/config/site";

export function JsonLd() {
  const email = contactEmail();
  const organization: Record<string, unknown> = {
    "@type": "Organization",
    name: site.name,
    url: site.url,
    description: site.description,
  };
  if (email) organization.email = email;
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      organization,
      {
        "@type": "WebSite",
        name: site.name,
        url: site.url,
        description: site.description,
        inLanguage: "en-NG",
        publisher: { "@type": "Organization", name: site.name, url: site.url },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, "\\u003c") }}
    />
  );
}
