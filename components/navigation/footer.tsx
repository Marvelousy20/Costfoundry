import { footerLinks } from "@/content/navigation";
import { site } from "@/config/site";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="site-footer tone-ink">
      <div className="container grid gap-10 py-14 md:grid-cols-12">
        <div className="md:col-span-6">
          <p className="wordmark m-0">{site.name}</p>
          <p className="mt-4 max-w-[42ch] text-[0.98rem] text-[var(--forest-muted)]">
            {site.nameStatus} Independent quote review and budget tracking for people building homes in Nigeria. A quantity surveyor writes the report. This is not an instant estimate, a contractor marketplace, or a guarantee of final cost.
          </p>
        </div>
        <nav aria-label="Footer" className="md:col-span-3">
          <p className="eyebrow">Pages</p>
          <ul className="m-0 grid list-none gap-2 p-0">
            {footerLinks.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-[var(--background)] no-underline">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="md:col-span-3">
          <p className="eyebrow">Before a proposal</p>
          <p className="m-0 text-[0.98rem] text-[var(--forest-muted)]">
            Service area, the named reviewer, the fee, and the turnaround are confirmed in the proposal for a request. They are not listed here.
          </p>
        </div>
      </div>
    </footer>
  );
}
