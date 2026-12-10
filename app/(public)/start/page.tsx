import { IntakeWizard } from "@/components/intake/intake-wizard";
import { stageFromQuery } from "@/content/project-options";
import { pageMetadata } from "@/lib/metadata";
import { intakePersistenceMode } from "@/lib/server/intake-store";
import { Suspense } from "react";

export const metadata = pageMetadata({
  title: "Start a review",
  description:
    "Send a residential quote, drawings, or an active-build record. A proposal with scope, fee, and turnaround follows the document check.",
  path: "/start",
});

export default function StartPage(props: {
  searchParams: Promise<{ stage?: string | string[] }>;
}) {
  return (
    <section className="section tone-limestone">
      <div className="container grid gap-10 lg:grid-cols-12">
        <header className="lg:col-span-4">
          <p className="eyebrow">Start a review</p>
          <h1 className="section-title mt-3">Tell us what you have.</h1>
          <p className="mt-4 text-[1.05rem]">
            Three steps. Going back keeps what you typed. Files stay on this page until the server confirms they were saved, and they are not written to browser storage.
          </p>
        </header>
        <div className="lg:col-span-8">
          <Suspense fallback={<p className="meta">Loading the form…</p>}>
            <IntakeGate searchParams={props.searchParams} />
          </Suspense>
        </div>
      </div>
    </section>
  );
}

async function IntakeGate({
  searchParams,
}: {
  searchParams: Promise<{ stage?: string | string[] }>;
}) {
  const params = await searchParams;
  const mode = intakePersistenceMode();
  const canSave = mode === "file";
  const storageLabel = canSave
    ? process.env.NODE_ENV === "production"
      ? "Private file storage is enabled on this server."
      : "Development storage is on. A saved request is written to private local files for this environment. It is not a production filing system."
    : "Saving is not available. Private storage has not been configured, so submitting will not store this request.";

  return (
    <IntakeWizard
      initialStage={stageFromQuery(params.stage)}
      canSave={canSave}
      storageLabel={storageLabel}
    />
  );
}
