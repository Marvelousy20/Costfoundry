import { DocumentRow } from "@/components/ui/document-row";
import { EmptyState } from "@/components/ui/empty-state";
import { projectTypeLabel } from "@/content/project-options";
import { getRequest, intakePersistenceMode } from "@/lib/server/intake-store";
import { isStaffSignedIn, staffAccessConfigured } from "@/lib/server/staff-auth";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { Suspense } from "react";

export default function StaffRequestPage(props: { params: Promise<{ reference: string }> }) {
  return (
    <Suspense fallback={<p className="meta">Loading the request…</p>}>
      <Detail params={props.params} />
    </Suspense>
  );
}

async function Detail({ params }: { params: Promise<{ reference: string }> }) {
  if (!staffAccessConfigured() || !(await isStaffSignedIn())) {
    redirect("/staff/requests");
  }
  if (intakePersistenceMode() !== "file") {
    return (
      <EmptyState title="There is no request store to read.">
        <p>Private storage is not configured.</p>
      </EmptyState>
    );
  }
  const { reference } = await params;
  const request = await getRequest(reference);
  if (!request) notFound();

  return (
    <article className="grid gap-8">
      <div>
        <p className="eyebrow">
          <Link href="/staff/requests">Register</Link> / {request.reference}
        </p>
        <h1 className="mt-2 text-4xl">{request.reference}</h1>
        <p className="meta mt-2">Received {request.createdAt}. This view is not a signed report and it does not record payment.</p>
      </div>
      <dl className="ledger max-w-3xl">
        <div>
          <dt>Name</dt>
          <dd>{request.contact.name}</dd>
        </div>
        <div>
          <dt>Email</dt>
          <dd>{request.contact.email}</dd>
        </div>
        <div>
          <dt>Phone</dt>
          <dd>{request.contact.phone || "Not provided"}</dd>
        </div>
        <div>
          <dt>Location</dt>
          <dd>
            {request.project.city}, {request.project.state}
          </dd>
        </div>
        <div>
          <dt>Project</dt>
          <dd>{projectTypeLabel(request.project.projectType, request.project.projectTypeDetail)}</dd>
        </div>
        <div>
          <dt>Stage</dt>
          <dd>{request.project.stage}</dd>
        </div>
        <div>
          <dt>Concern</dt>
          <dd>{request.project.concern}</dd>
        </div>
        {request.project.scopeDescription ? (
          <div>
            <dt>Scope note</dt>
            <dd>{request.project.scopeDescription}</dd>
          </div>
        ) : null}
        {request.project.currentBudget ? (
          <div>
            <dt>Budget note</dt>
            <dd>{request.project.currentBudget}</dd>
          </div>
        ) : null}
      </dl>
      <section>
        <h2 className="text-2xl">Files</h2>
        {request.files.map((file) => (
          <DocumentRow
            key={file.id}
            title={file.originalName}
            meta={`${file.role} · ${file.mediaType} · ${file.byteLength} bytes`}
            action={
              <a className="button button-secondary" href={`/api/staff/files/${file.id}`}>
                Download
              </a>
            }
          />
        ))}
      </section>
    </article>
  );
}
