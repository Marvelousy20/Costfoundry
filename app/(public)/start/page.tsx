import { IntakeWizard } from "@/components/intake/intake-wizard";
import { stageFromQuery } from "@/content/project-options";
import { pageMetadata } from "@/lib/metadata";
import { intakePersistenceMode } from "@/lib/server/intake-store";
import { Suspense } from "react";

export const metadata = pageMetadata({
  title: "Submit documents",
  description:
    "Send a residential quotation, drawings, or records from a build that is already underway. A proposal follows once the documents have been checked.",
  path: "/start",
});

export default function StartPage(props: {
  searchParams: Promise<{ stage?: string | string[] }>;
}) {
  return (
    <section className="section tone-limestone">
      <div className="container grid gap-10 lg:grid-cols-12">
        <header className="lg:col-span-4">
          <p className="eyebrow">Submit documents</p>
          <h1 className="section-title mt-3">Send the quotation, the drawings, or both.</h1>
          <p className="mt-4 text-[1.05rem]">
            Three steps. Going back keeps what you typed. Files are sent when you submit, they are not written to browser storage, and a reference appears only after the server confirms the save.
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
    ? "Files you send are saved privately with this request. They are not stored in this browser."
    : "This form cannot save a request on this server. Nothing will be stored if you try to send it.";

  return (
    <IntakeWizard
      initialStage={stageFromQuery(params.stage)}
      canSave={canSave}
      storageLabel={storageLabel}
    />
  );
}
