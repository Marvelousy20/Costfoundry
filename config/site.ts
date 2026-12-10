export const site = {
  name: "ScopeBuilt",
  nameStatus: "Working name. Not presented as a registered trademark.",
  eyebrow: "Independent construction budget review",
  description:
    "Send your drawings and quote. A quantity surveyor checks what’s included and what still needs pricing.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  locale: "en-NG",
} as const;

export function absoluteUrl(pathname: string) {
  return new URL(pathname, site.url);
}
