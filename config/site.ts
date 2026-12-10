export const site = {
  name: "quuantora",
  nameStatus: "Public name.",
  positioning: "AI-powered construction intelligence. Build with clarity.",
  eyebrow: "AI-powered construction intelligence",
  description:
    "AI-powered construction intelligence for homeowners. Understand contractor quotations, uncover potential hidden costs, and keep a quantity surveyor responsible for every report.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  locale: "en-NG",
} as const;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const officialEmail = "contact@quuantora.com";

/** Public company email. CONTACT_EMAIL overrides the official address when it is valid. */
export function contactEmail() {
  const override = process.env.CONTACT_EMAIL?.trim() ?? "";
  const value = emailPattern.test(override) ? override : officialEmail;
  if (!emailPattern.test(value) || value.length > 200) return null;
  return value;
}

export function absoluteUrl(pathname: string) {
  return new URL(pathname, site.url);
}
