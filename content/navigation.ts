export const navigation = [
  { href: "/#how-it-works", label: "How it works" },
  { href: "/sample-report", label: "Sample report" },
  { href: "/budget-tracking", label: "Budget tracking" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export const primaryAction = {
  href: "/start",
  label: "Submit documents",
} as const;

export const footerExplore = [
  { href: "/", label: "Home" },
  { href: "/sample-report", label: "Sample report" },
  { href: "/budget-tracking", label: "Budget tracking" },
  { href: "/start", label: "Submit documents" },
] as const;

export const footerCompany = [
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
] as const;
