import { StaffSignIn } from "@/components/staff/staff-sign-in";
import { EmptyState } from "@/components/ui/empty-state";
import { enquiryCategoryLabel } from "@/lib/domain/contact";
import { signOutAction } from "@/lib/server/staff-actions";
import { contactPersistenceMode, listEnquiries } from "@/lib/server/contact-store";
import { isStaffSignedIn, staffAccessConfigured } from "@/lib/server/staff-auth";
import { connection } from "next/server";
import type { Metadata } from "next";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Enquiries",
  robots: { index: false, follow: false },
};

export default function StaffMessagesPage() {
  return (
    <Suspense fallback={<p className="meta">Loading enquiries…</p>}>
      <Messages />
    </Suspense>
  );
}

async function Messages() {
  await connection();
  if (!staffAccessConfigured()) {
    return (
      <EmptyState title="Staff access is not configured.">
        <p>Set the server access token before reading saved enquiries.</p>
      </EmptyState>
    );
  }
  if (!(await isStaffSignedIn())) {
    return (
      <div className="grid gap-6">
        <div>
          <p className="eyebrow">Staff</p>
          <h1 className="mt-2 text-4xl">Enquiries</h1>
          <p className="mt-3 max-w-xl">Sign in with the server token to read contact-form messages.</p>
        </div>
        <StaffSignIn />
      </div>
    );
  }
  if (contactPersistenceMode() !== "file") {
    return (
      <EmptyState title="There is no enquiry store to read.">
        <p>Private storage is not configured, so no contact-form messages are available.</p>
      </EmptyState>
    );
  }

  const enquiries = await listEnquiries();
  return (
    <div className="grid gap-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">Staff</p>
          <h1 className="mt-2 text-4xl">Enquiries</h1>
          <p className="mt-3 max-w-2xl">Messages saved from the public contact form. A row is not a paid review.</p>
        </div>
        <form action={signOutAction}>
          <button type="submit" className="button button-secondary">
            Sign out
          </button>
        </form>
      </div>
      {enquiries.length === 0 ? (
        <EmptyState title="No enquiries saved.">
          <p>New messages appear here after the contact form confirms a save.</p>
        </EmptyState>
      ) : (
        <div className="grid gap-4">
          {enquiries.map((item) => (
            <article key={item.reference} className="sheet p-5">
              <p className="meta m-0">
                {item.reference} · {enquiryCategoryLabel(item.category)} ·{" "}
                {new Intl.DateTimeFormat("en-NG", {
                  dateStyle: "medium",
                  timeStyle: "short",
                  timeZone: "Africa/Lagos",
                }).format(new Date(item.createdAt))}
              </p>
              <h2 className="mt-2 text-2xl">{item.name}</h2>
              <p className="meta mt-1">
                {item.email}
                {item.phone ? ` · ${item.phone}` : ""}
              </p>
              <p className="mt-4 mb-0 whitespace-pre-wrap">{item.message}</p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
