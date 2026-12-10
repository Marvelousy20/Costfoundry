import { LegalDocument } from "@/components/legal/legal-document";
import { contactEmail } from "@/config/site";
import { privacySections } from "@/content/legal";
import { pageMetadata } from "@/lib/metadata";
import { connection } from "next/server";
import { Suspense } from "react";

export const metadata = pageMetadata({
  title: "Privacy notice",
  description:
    "What ScopeBuilt collects on the review and contact forms, how documents are stored, and how to ask for access or deletion.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <Suspense fallback={<p className="section container meta">Loading the privacy notice…</p>}>
      <PrivacyNotice />
    </Suspense>
  );
}

async function PrivacyNotice() {
  await connection();
  const email = contactEmail();
  return (
    <LegalDocument
      kicker="Privacy"
      title="Privacy notice"
      intro="How this website handles the details and documents you submit."
      sections={privacySections()}
      relatedHref="/terms"
      relatedLabel="Read the terms of service"
      supplement={
        email ? (
          <p className="measure m-0">
            You can also send a privacy request to{" "}
            <a className="underline underline-offset-4" href={`mailto:${email}`}>
              {email}
            </a>
            .
          </p>
        ) : null
      }
    />
  );
}
