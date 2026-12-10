import { StaffSignIn } from "@/components/staff/staff-sign-in";
import { EmptyState } from "@/components/ui/empty-state";
import { signOutAction } from "@/lib/server/staff-actions";
import { intakePersistenceMode, listRequests } from "@/lib/server/intake-store";
import { isStaffSignedIn, staffAccessConfigured } from "@/lib/server/staff-auth";
import { connection } from "next/server";
import Link from "next/link";
import { Suspense } from "react";

const stageLabel = {
  quote: "Quote review",
  drawings: "Drawings only",
  underway: "Construction underway",
} as const;

export default function StaffRequestsPage() {
  return (
    <Suspense fallback={<p className="meta">Loading the register…</p>}>
      <Register />
    </Suspense>
  );
}

async function Register() {
  await connection();
  if (!staffAccessConfigured()) {
    return (
      <EmptyState title="Staff access is not configured.">
        <p>
          Set <code>STAFF_ACCESS_TOKEN</code> on the server. This page is a minimal register for saved requests. It is not a review workspace, and it is not available until that token exists.
        </p>
      </EmptyState>
    );
  }

  if (!(await isStaffSignedIn())) {
    return (
      <div className="grid gap-6">
        <div>
          <p className="eyebrow">Staff</p>
          <h1 className="mt-2 text-4xl">Request register</h1>
          <p className="mt-3 max-w-xl">Sign in with the server token. The token is not a customer password and it is not stored in the page.</p>
        </div>
        <StaffSignIn />
      </div>
    );
  }

  if (intakePersistenceMode() !== "file") {
    return (
      <EmptyState title="There is no request store to read.">
        <p>Private storage is not configured, so the register has no filings to show.</p>
      </EmptyState>
    );
  }

  const requests = await listRequests();

  return (
    <div className="grid gap-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">Staff</p>
          <h1 className="mt-2 text-4xl">Request register</h1>
          <p className="mt-3 max-w-2xl">
            Triage only. Proposal versions, payment status, and report sign-off are not in this register. Do not treat a row as a paid review.
          </p>
        </div>
        <form action={signOutAction}>
          <button type="submit" className="button button-secondary">
            Sign out
          </button>
        </form>
      </div>
      {requests.length === 0 ? (
        <EmptyState title="No requests saved.">
          <p>New submissions appear here after the public form confirms a save.</p>
        </EmptyState>
      ) : (
        <div className="table-wrap">
          <table className="plain">
            <thead>
              <tr>
                <th>Reference</th>
                <th>Received</th>
                <th>Stage</th>
                <th>Location</th>
                <th>Files</th>
                <th>Concern</th>
              </tr>
            </thead>
            <tbody>
              {requests.map((request) => (
                <tr key={request.reference}>
                  <td>
                    <Link href={`/staff/requests/${request.reference}`}>{request.reference}</Link>
                  </td>
                  <td>{request.createdAt.slice(0, 16).replace("T", " ")}</td>
                  <td>{stageLabel[request.stage]}</td>
                  <td>{request.location}</td>
                  <td>{request.fileCount}</td>
                  <td>{request.concern}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
