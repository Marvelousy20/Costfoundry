import { legalUpdated, type LegalSection } from "@/content/legal";
import { TextLink } from "@/components/ui/text-link";
import type { ReactNode } from "react";

export function LegalDocument({
  kicker,
  title,
  intro,
  sections,
  relatedHref,
  relatedLabel,
  supplement,
}: {
  kicker: string;
  title: string;
  intro: string;
  sections: LegalSection[];
  relatedHref: string;
  relatedLabel: string;
  supplement?: ReactNode;
}) {
  return (
    <article className="section tone-limestone">
      <div className="container grid gap-12 lg:grid-cols-12">
        <header className="lg:col-span-4 lg:sticky lg:top-28 lg:max-h-[calc(100vh-8rem)] lg:self-start lg:overflow-auto">
          <p className="eyebrow">{kicker}</p>
          <h1 className="section-title mt-3">{title}</h1>
          <p className="mt-4 text-[1.05rem]">{intro}</p>
          <p className="meta mt-4">Published {legalUpdated}</p>
          <nav aria-label="On this page" className="mt-8">
            <ol className="m-0 grid list-none gap-2 p-0">
              {sections.map((section, index) => (
                <li key={section.id}>
                  <a href={`#${section.id}`} className="text-[0.95rem] no-underline">
                    <span className="meta mr-2">{String(index + 1).padStart(2, "0")}</span>
                    {section.heading}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </header>
        <div className="lg:col-span-8">
          {sections.map((section) => (
            <section key={section.id} id={section.id} className="scroll-mt-28 border-t border-[var(--border)] py-8">
              <h2 className="text-3xl">{section.heading}</h2>
              {section.paragraphs.map((paragraph, index) => (
                <p key={`${section.id}-${index}`} className="measure mt-4">
                  {paragraph}
                </p>
              ))}
            </section>
          ))}
          {supplement ? <div className="border-t border-[var(--border)] py-8">{supplement}</div> : null}
          <div className="border-t border-[var(--border)] pt-8">
            <TextLink href={relatedHref}>{relatedLabel}</TextLink>
          </div>
        </div>
      </div>
    </article>
  );
}
