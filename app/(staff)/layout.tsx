import { site } from "@/config/site";
import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
  title: "Staff register",
};

export default function StaffLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <header className="border-b border-[var(--border)] bg-[var(--surface)]">
        <div className="container flex min-h-16 items-center justify-between gap-4">
          <Link href="/staff/requests" className="wordmark">
            {site.name} register
          </Link>
          <Link href="/" className="text-sm">
            Public site
          </Link>
        </div>
      </header>
      <main id="main" className="section tone-limestone">
        <div className="container">{children}</div>
      </main>
    </>
  );
}
