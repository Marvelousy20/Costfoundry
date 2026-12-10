import { LegalDocument } from "@/components/legal/legal-document";
import { termsSections } from "@/content/legal";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Terms of service",
  description:
    "The scope of a ScopeBuilt review, your responsibilities, how cost figures should be read, and what this website does not do.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <LegalDocument
      kicker="Terms"
      title="Terms of service"
      intro="The terms that apply to using this website and to requesting a review."
      sections={termsSections()}
      relatedHref="/privacy"
      relatedLabel="Read the privacy notice"
    />
  );
}
