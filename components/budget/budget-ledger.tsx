import { Money } from "@/components/ui/money";
import { sampleBudget } from "@/content/sample-project";

export function BudgetLedger({
  mode = "published",
}: {
  mode?: "published" | "illustrated";
}) {
  const figures =
    mode === "published"
      ? sampleBudget
      : {
          ...sampleBudget,
          projected: sampleBudget.illustrated.projected,
          projectedFull: sampleBudget.illustrated.projectedFull,
          paid: sampleBudget.illustrated.paid,
          paidFull: sampleBudget.illustrated.paidFull,
          unpaid: sampleBudget.illustrated.unpaid,
          unpaidFull: sampleBudget.illustrated.unpaidFull,
          uncommitted: sampleBudget.illustrated.uncommitted,
          uncommittedFull: sampleBudget.illustrated.uncommittedFull,
          remaining: sampleBudget.illustrated.remaining,
          remainingFull: sampleBudget.illustrated.remainingFull,
          variance: sampleBudget.illustrated.variance,
          varianceFull: sampleBudget.illustrated.varianceFull,
          shares: sampleBudget.illustrated.shares,
        };

  const rows = [
    ["Fixed baseline", figures.baseline],
    ["Paid", figures.paid],
    ["Unpaid commitments", figures.unpaid],
    ["Work still to commission", figures.uncommitted],
    ["Projected final cost", figures.projected],
    ["Remaining", figures.remaining],
    ["Variance to baseline", figures.variance],
  ] as const;

  return (
    <div>
      <div
        className="bar-track"
        role="img"
        aria-label={`Paid ${figures.paid}, unpaid commitments ${figures.unpaid}, work still to commission ${figures.uncommitted}. Projected final cost ${figures.projected}.`}
      >
        <span className="bar-paid" style={{ width: `${figures.shares.paid}%` }} />
        <span className="bar-unpaid" style={{ width: `${figures.shares.unpaid}%` }} />
        <span className="bar-uncommitted" style={{ width: `${figures.shares.uncommitted}%` }} />
      </div>
      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 p-0 text-[0.82rem] list-none">
        <li>Paid</li>
        <li>Unpaid commitments</li>
        <li>Still to commission</li>
      </ul>
      <dl className="ledger mt-2">
        {rows.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>
              <Money>{value}</Money>
            </dd>
          </div>
        ))}
      </dl>
      <p className="meta mt-3 mb-0">
        Exact amounts: baseline {sampleBudget.baselineFull}, paid {figures.paidFull}, unpaid {figures.unpaidFull},
        still to commission {figures.uncommittedFull}, projected {figures.projectedFull}, remaining {figures.remainingFull},
        variance {figures.varianceFull}. The projected final cost is not a guarantee.
      </p>
    </div>
  );
}
