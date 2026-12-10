import type { SampleFinding } from "@/content/sample-project";
import { CopyQuestion } from "./copy-question";
import { StatusLabel } from "../ui/status-label";

export function FindingCard({ finding }: { finding: SampleFinding }) {
  return (
    <article className="border-t border-[var(--border)] py-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="meta m-0">{finding.stage}</p>
          <h3 className="m-0 mt-1 text-2xl">{finding.title}</h3>
        </div>
        <StatusLabel status={finding.status} />
      </div>
      <p className="meta mt-4 mb-0">Source · {finding.source}</p>
      <p className="measure mt-3 mb-0">{finding.evidence}</p>
      {finding.question ? (
        <div className="mt-4 border-l-2 border-[var(--primary)] pl-4">
          <p className="meta m-0">Question for the contractor</p>
          <p className="m-0 mt-1 max-w-[62ch]">{finding.question}</p>
          <div className="no-print mt-3">
            <CopyQuestion text={finding.question} />
          </div>
        </div>
      ) : (
        <p className="meta mt-4 mb-0">No contractor question is attached to this status.</p>
      )}
    </article>
  );
}
