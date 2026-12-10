import { Money } from "./money";

export function ReportSummary({
  quote,
  allowances,
  reviewed,
  decision,
}: {
  quote: string;
  allowances: string;
  reviewed: string;
  decision: string;
}) {
  return (
    <div className="grid gap-6 border-y border-[var(--border)] py-6 md:grid-cols-12">
      <div className="md:col-span-5">
        <p className="eyebrow m-0">Decision summary</p>
        <p className="measure mt-3 mb-0 text-[1.05rem]">{decision}</p>
      </div>
      <dl className="ledger md:col-span-7">
        <div>
          <dt>Quoted total</dt>
          <dd>
            <Money>{quote}</Money>
          </dd>
        </div>
        <div>
          <dt>Incremental allowances</dt>
          <dd>
            <Money>{allowances}</Money>
          </dd>
        </div>
        <div>
          <dt>Reviewed-scope range</dt>
          <dd>
            <Money>{reviewed}</Money>
          </dd>
        </div>
      </dl>
    </div>
  );
}
