import type { FindingStatus } from "@/content/sample-project";

const labels: Record<FindingStatus, string> = {
  included: "Included",
  clarification: "Needs clarification",
  unpriced: "Unpriced",
  outside: "Outside review scope",
};

export function StatusLabel({ status }: { status: FindingStatus }) {
  return (
    <span className={`status status-${status}`}>
      <i aria-hidden="true" />
      {labels[status]}
    </span>
  );
}
