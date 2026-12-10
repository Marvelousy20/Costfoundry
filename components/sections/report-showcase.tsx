import { QuoteBar } from "@/components/reports/quote-bar";
import { Button } from "@/components/ui/button";
import { Money } from "@/components/ui/money";
import { Section } from "@/components/ui/section";
import { StatusLabel } from "@/components/ui/status-label";
import { sampleFindings, sampleProject } from "@/content/sample-project";

export function ReportShowcase() {
  return (
    <Section
      index="04"
      kicker="Sample report"
      tone="forest"
      title="A quoted total, an allowance range, and one item still unpriced."
    >
      <div className="grid items-start gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="meta m-0 text-[var(--forest-muted)]">
            {sampleProject.label} · {sampleProject.typology} in {sampleProject.place}. {sampleProject.disclaimer}
          </p>
          <div className="mt-6">
            <QuoteBar />
          </div>
          <p className="mt-6 max-w-[58ch] text-[1.05rem]">{sampleProject.decision}</p>
        </div>
        <div className="bg-[var(--background)] p-5 text-[var(--foreground)] md:p-6 lg:col-span-5">
          <p className="meta m-0">{sampleProject.version}</p>
          <p className="mt-2 mb-4 font-display text-3xl tracking-tight">Report preview</p>
          <dl className="ledger">
            <div>
              <dt>Quoted total</dt>
              <dd>
                <Money>{sampleProject.quoteTotalFull}</Money>
              </dd>
            </div>
            <div>
              <dt>Allowances</dt>
              <dd>
                <Money>{sampleProject.allowanceFull}</Money>
              </dd>
            </div>
            <div>
              <dt>Reviewed scope</dt>
              <dd>
                <Money>{sampleProject.reviewedFull}</Money>
              </dd>
            </div>
          </dl>
          <ul className="m-0 mt-4 list-none p-0">
            {sampleFindings.map((finding) => (
              <li key={finding.id} className="finding-row">
                <span>{finding.title}</span>
                <StatusLabel status={finding.status} />
              </li>
            ))}
          </ul>
          <div className="mt-5">
            <Button href="/sample-report" variant="primary" withArrow>
              Open the sample
            </Button>
          </div>
        </div>
      </div>
    </Section>
  );
}
