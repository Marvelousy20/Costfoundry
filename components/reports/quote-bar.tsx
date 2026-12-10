import { sampleProject } from "@/content/sample-project";
import { Money } from "../ui/money";

export function QuoteBar() {
  return (
    <figure className="m-0">
      <div
        className="bar-track"
        role="img"
        aria-label={`Quoted total ${sampleProject.quoteTotalShort}. Combined allowances ${sampleProject.allowanceLow} to ${sampleProject.allowanceHigh}. Reviewed scope ${sampleProject.reviewedLow} to ${sampleProject.reviewedHigh}.`}
      >
        <span className="bar-quote" style={{ width: `${sampleProject.quoteShare}%` }} />
        <span className="bar-allowance" style={{ width: `${sampleProject.allowanceShare}%` }} />
      </div>
      <figcaption className="mt-4 grid gap-3 sm:grid-cols-3">
        <p className="m-0">
          <span className="meta block">Quoted total</span>
          <Money className="text-lg">{sampleProject.quoteTotalShort}</Money>
        </p>
        <p className="m-0">
          <span className="meta block">Combined allowances</span>
          <Money className="text-lg">
            {`${sampleProject.allowanceLow}\u2013${sampleProject.allowanceHigh}`}
          </Money>
        </p>
        <p className="m-0">
          <span className="meta block">Reviewed scope</span>
          <Money className="text-lg">
            {`${sampleProject.reviewedLow}\u2013${sampleProject.reviewedHigh}`}
          </Money>
        </p>
      </figcaption>
      <p className="meta mt-4 mb-0">
        The hatched segment is one range, not two priced lines. External drainage is unpriced and is not on this bar.
      </p>
    </figure>
  );
}
