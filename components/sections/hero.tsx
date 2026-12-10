import { CourtyardDiagram } from "@/components/effects/courtyard-diagram";
import { Button } from "@/components/ui/button";
import { StatusLabel } from "@/components/ui/status-label";
import { TextLink } from "@/components/ui/text-link";
import { primaryAction } from "@/content/navigation";
import { heroQuestion, sampleFindings, sampleProject } from "@/content/sample-project";
import { site } from "@/config/site";

const steps = [
  { n: "01", title: "Send documents", text: "The quotation, the drawings, or the cost records you have." },
  { n: "02", title: "Accept a proposal", text: "Scope, fee, and turnaround are set for that request. You pay only if you accept." },
  { n: "03", title: "Read the report", text: "What is covered, what is unclear, and the questions for your contractor." },
];

export function Hero() {
  return (
    <section className="section tone-limestone pt-10 md:pt-16">
      <div className="container grid gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="min-w-0 lg:col-span-7">
          <p className="eyebrow">{site.positioning}</p>
          <h1 className="hero-title mt-4 mb-0">Know your costs. Build with confidence.</h1>
          <p className="measure mt-6 text-[1.125rem]">{site.description}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href={primaryAction.href} withArrow>
              {primaryAction.label}
            </Button>
            <Button href="/sample-report" variant="secondary">
              See sample report
            </Button>
          </div>
        </div>
        <div className="relative min-w-0 lg:col-span-5">
          <div className="pointer-events-none h-64 overflow-hidden px-4 sm:h-72" aria-hidden="true">
            <CourtyardDiagram framed />
          </div>
          <div className="sheet relative z-10 -mt-16 p-5 md:p-6">
            <p className="meta m-0">
              {sampleProject.label} · {sampleProject.typology}, {sampleProject.place}
            </p>
            <p className="mt-1 mb-2 font-display text-2xl tracking-tight">Sample findings</p>
            <ul className="m-0 list-none p-0">
              {sampleFindings.map((finding) => (
                <li key={finding.id} className="finding-row">
                  <span>{finding.title}</span>
                  <StatusLabel status={finding.status} />
                </li>
              ))}
            </ul>
            <p className="meta mt-5 mb-1">Question for the contractor</p>
            <p className="m-0">{heroQuestion.question}</p>
            <div className="mt-4">
              <TextLink href="/sample-report#findings">Read the sample report</TextLink>
            </div>
          </div>
          <p className="meta mt-4 mb-0">
            Diagram of a courtyard house. Not a measured drawing and not a client project.
          </p>
        </div>
      </div>
      <div className="container mt-14 lg:mt-20">
        <ol className="m-0 grid list-none gap-6 border-t border-[var(--border)] p-0 md:grid-cols-3">
          {steps.map((step) => (
            <li key={step.n} className="pt-5">
              <p className="meta m-0">{step.n}</p>
              <p className="m-0 mt-2 font-display text-2xl tracking-tight">{step.title}</p>
              <p className="m-0 mt-2 max-w-[32ch] text-[0.98rem] text-[var(--muted)]">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
