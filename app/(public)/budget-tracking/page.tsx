import { BudgetToggle } from "@/components/budget/budget-toggle";
import { Button } from "@/components/ui/button";
import { sampleBudget, sampleProject } from "@/content/sample-project";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Budget tracking",
  description:
    "How construction budget tracking stays consistent: baseline, paid costs, unpaid commitments, and work still to commission, shown with an illustrative sample.",
  path: "/budget-tracking",
});

const records = [
  ["Invoices", "A bill for work or materials. An invoice alone is not treated as a payment."],
  ["Payment records", "Transfers, receipts, or bank evidence linked to a commitment, including deposits."],
  ["Scope changes", "Approved changes with an amount, a date, and a supporting record. A proposed upgrade stays off the forecast until it is approved and reviewed."],
  ["The agreed baseline", "Taken from the accepted review, with its date. It is not automatically the high end of a sample range."],
];

export default function BudgetTrackingPage() {
  return (
    <article className="section tone-limestone">
      <div className="container grid gap-12">
        <header className="max-w-3xl">
          <p className="eyebrow">Budget tracking</p>
          <h1 className="section-title mt-3">Already building? Keep the baseline still and the forecast current.</h1>
          <p className="mt-5 text-[1.125rem]">
            Monthly tracking is a separate service from the first quote review. It shows what you have paid, what is committed and unpaid, and a supported estimate of work still to commission. The projected final cost is not a guarantee.
          </p>
        </header>

        <section className="grid items-start gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow">Sample update</p>
            <h2 className="mt-3 text-3xl">
              {sampleProject.typology}, {sampleProject.place}
            </h2>
            <p className="mt-4">{sampleProject.disclaimer}</p>
            <p className="meta mt-3">
              {sampleBudget.label}. {sampleBudget.asOf} Original reviewed budget {sampleBudget.baselineFull}.
            </p>
          </div>
          <div className="sheet p-5 md:p-6 lg:col-span-8">
            <BudgetToggle />
          </div>
        </section>

        <section className="grid gap-8 border-t border-[var(--border)] pt-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="text-3xl">Records the update needs</h2>
          </div>
          <dl className="lg:col-span-8">
            {records.map(([title, body]) => (
              <div key={title} className="grid gap-2 border-t border-[var(--border)] py-5 md:grid-cols-12">
                <dt className="font-display text-xl tracking-tight md:col-span-4">{title}</dt>
                <dd className="m-0 md:col-span-8">{body}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="max-w-3xl border-t border-[var(--border)] pt-10">
          <h2 className="text-3xl">What the arithmetic will and will not do</h2>
          <ul className="mt-4 grid gap-3 pl-5">
            <li>Paid amounts are reconciled payments. A deposit moves from unpaid to paid and does not change the forecast by itself.</li>
            <li>When work is contracted, the matching uncommitted estimate comes off the forecast so it is not counted twice.</li>
            <li>The approved ₦1.2 million window in the sample sits inside unpaid commitments. It is not added a second time.</li>
            <li>Unpriced items, including external drainage in the sample, stay visible and are not entered as zero.</li>
            <li>A duplicate payment is rejected rather than added again.</li>
          </ul>
          <p className="mt-4">{sampleBudget.unknown.note}</p>
        </section>

        <div>
          <Button href="/start?stage=underway" withArrow>
            Ask about budget tracking
          </Button>
        </div>
      </div>
    </article>
  );
}
