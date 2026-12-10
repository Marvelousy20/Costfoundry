import { FindingSelector } from "@/components/reports/finding-selector";
import { PrintButton } from "@/components/reports/print-button";
import { QuoteBar } from "@/components/reports/quote-bar";
import { Button } from "@/components/ui/button";
import { ReportSummary } from "@/components/ui/report-summary";
import { StatusLabel } from "@/components/ui/status-label";
import { sampleFindings, sampleProject } from "@/content/sample-project";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Sample report",
  description:
    "An illustrative quantity surveyor’s report for a four-bedroom home in Ibadan: quoted total, allowance range, findings, and questions for the contractor.",
  path: "/sample-report",
});

export default function SampleReportPage() {
  return (
    <article className="section tone-limestone">
      <div className="container">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">
              {sampleProject.label} · {sampleProject.version}
            </p>
            <h1 className="section-title mt-3">
              {sampleProject.typology} in {sampleProject.place}
            </h1>
            <p className="meta mt-3 max-w-[62ch]">{sampleProject.disclaimer} No sample PDF is published. Use print if you want a paper copy of this page.</p>
          </div>
          <PrintButton />
        </div>

        <div className="mt-10">
          <ReportSummary
            quote={sampleProject.quoteTotalFull}
            allowances={sampleProject.allowanceFull}
            reviewed={sampleProject.reviewedFull}
            decision={sampleProject.decision}
          />
        </div>

        <dl className="mt-8 grid gap-5 md:grid-cols-2">
          <div>
            <dt className="meta">Quote date</dt>
            <dd className="m-0 mt-1">{sampleProject.quoteDate}</dd>
          </div>
          <div>
            <dt className="meta">Drawing versions</dt>
            <dd className="m-0 mt-1">{sampleProject.drawings}</dd>
          </div>
          <div>
            <dt className="meta">Allowance note</dt>
            <dd className="m-0 mt-1">{sampleProject.allowanceNote}</dd>
          </div>
          <div>
            <dt className="meta">Price basis</dt>
            <dd className="m-0 mt-1">{sampleProject.priceBasis}</dd>
          </div>
        </dl>

        <div className="mt-10">
          <QuoteBar />
        </div>

        <div id="findings" className="mt-14 scroll-mt-28">
          {sampleFindings.map((finding) => (
            <div key={finding.id} id={finding.id} className="scroll-mt-28" />
          ))}
          <h2 className="text-3xl">Findings</h2>
          <p className="measure mt-3 text-[var(--muted)]">
            On a large screen, choose a finding to read its evidence and question. On a smaller screen, every finding stays open.
          </p>
          <div className="mt-6">
            <FindingSelector />
          </div>
        </div>

        <section className="mt-14 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="text-3xl">Assumptions</h2>
            <ul className="mt-4 grid gap-3 pl-5">
              {sampleProject.assumptions.map((assumption) => (
                <li key={assumption}>{assumption}</li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-5">
            <h2 className="text-3xl">Outside this sample</h2>
            <div className="mt-4">
              <StatusLabel status="outside" />
            </div>
            <p className="mt-4">{sampleProject.exclusions}</p>
          </div>
        </section>

        <section className="mt-14 border-t border-[var(--border)] pt-6">
          <h2 className="text-3xl">Sign-off</h2>
          <p className="measure mt-4">{sampleProject.signOff}</p>
          <p className="meta mt-2">{sampleProject.version}. Unsigned.</p>
        </section>

        <div className="no-print mt-10">
            <Button href="/start" withArrow>
            Submit documents
          </Button>
        </div>
      </div>
    </article>
  );
}
