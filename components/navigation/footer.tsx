import { contactEmail, site } from "@/config/site";
import { footerCompany, footerExplore } from "@/content/navigation";
import Link from "next/link";

export function Footer() {
  const email = contactEmail();
  return (
    <footer className="site-footer tone-ink">
      <div className="container grid gap-10 py-14 md:grid-cols-12">
        <div className="md:col-span-6">
          <p className="wordmark m-0">{site.name}</p>
          <p className="mt-4 max-w-[46ch] text-[0.98rem] text-[var(--forest-muted)]">
            {site.positioning} Construction cost intelligence for people building homes in Nigeria. A quantity surveyor reviews the report. This is not an instant estimate, a contractor marketplace, or a guarantee of the final cost.
          </p>
          {email ? (
            <p className="mt-4">
              <a className="text-[var(--background)]" href={`mailto:${email}`}>
                {email}
              </a>
            </p>
          ) : null}
        </div>
        <nav aria-label="Footer" className="md:col-span-3">
          <p className="eyebrow">Explore</p>
          <ul className="m-0 grid list-none gap-2 p-0">
            {footerExplore.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-[var(--background)] no-underline">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Company" className="md:col-span-3">
          <p className="eyebrow">Company</p>
          <ul className="m-0 grid list-none gap-2 p-0">
            {footerCompany.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-[var(--background)] no-underline">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
