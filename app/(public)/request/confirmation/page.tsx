import { EmptyState } from "@/components/ui/empty-state";
import { ErrorState } from "@/components/ui/error-state";
import { TextLink } from "@/components/ui/text-link";
import { pageMetadata } from "@/lib/metadata";
import { findConfirmation, intakePersistenceMode } from "@/lib/server/intake-store";
import { Suspense } from "react";

export const metadata = pageMetadata({
  title: "Request received",
  description: "Confirmation for a saved construction review request.",
  path: "/request/confirmation",
  index: false,
});

export default function ConfirmationPage(props: {
  searchParams: Promise<{ ref?: string | string[] }>;
}) {
  return (
    <section className="section tone-limestone">
      <div className="container max-w-3xl">
        <Suspense fallback={<p className="meta">Checking the reference…</p>}>
          <Confirmation searchParams={props.searchParams} />
        </Suspense>
      </div>
    </section>
  );
}

async function Confirmation({
  searchParams,
}: {
  searchParams: Promise<{ ref?: string | string[] }>;
}) {
  const params = await searchParams;
  const reference = Array.isArray(params.ref) ? params.ref[0] : params.ref;
  if (!reference) {
    return (
      <EmptyState title="A reference appears after a request is saved.">
        <p>This page does not confirm a submission by itself.</p>
      </EmptyState>
    );
  }
  if (intakePersistenceMode() !== "file") {
    return (
      <ErrorState title="This reference cannot be confirmed.">
        <p className="m-0">Private storage is not configured, so there is no saved request to show.</p>
      </ErrorState>
    );
  }
  const saved = await findConfirmation(reference);
  if (!saved) {
    return (
      <EmptyState title="This reference is not in the saved requests.">
        <p>Check the reference, or return to the form if the save did not finish.</p>
        <div className="mt-4">
          <TextLink href="/start">Back to the form</TextLink>
        </div>
      </EmptyState>
    );
  }

  const savedAt = new Intl.DateTimeFormat("en-NG", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Africa/Lagos",
  }).format(new Date(saved.createdAt));

  return (
    <div>
      <p className="eyebrow">Request {saved.reference}</p>
      <h1 className="section-title mt-3">We’ll check your documents and email the proposed scope, fee, and turnaround.</h1>
      <p className="mt-5 text-[1.08rem]">
        If something is missing or unreadable, the question uses this same reference. Sending the form does not start a charge.
      </p>
      <p className="meta mt-6">
        Saved {savedAt}, Africa/Lagos. This page does not list your files or email address. The website does not send the proposal email itself; the saved request is the record until that message is written.
      </p>
      <div className="mt-8">
        <TextLink href="/">Return home</TextLink>
      </div>
    </div>
  );
}
