export const site = {
  name: "ScopeBuilt",
  nameStatus: "Working name. Not presented as a registered trademark.",
  positioning: "AI-powered construction intelligence. Build with clarity.",
  eyebrow: "AI-powered construction intelligence",
  description:
    "AI-powered construction intelligence for homeowners. Understand contractor quotations, uncover potential hidden costs, and keep a quantity surveyor responsible for every report.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  locale: "en-NG",
} as const;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Public company email. Returns null until CONTACT_EMAIL is a real address. */
export function contactEmail() {
  const value = process.env.CONTACT_EMAIL?.trim() ?? "";
  if (!emailPattern.test(value) || value.length > 200) return null;
  return value;
}

export function absoluteUrl(pathname: string) {
  return new URL(pathname, site.url);
}
