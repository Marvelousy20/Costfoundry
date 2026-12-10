"use client";

import { sampleBudget } from "@/content/sample-project";
import { useState } from "react";
import { BudgetLedger } from "./budget-ledger";

export function BudgetToggle() {
  const [mode, setMode] = useState<"published" | "illustrated">("published");

  return (
    <div>
      <div role="radiogroup" aria-label="Sample budget illustration" className="mb-5 flex flex-col gap-2 sm:flex-row">
        <Choice
          checked={mode === "published"}
          onSelect={() => setMode("published")}
          label="Published sample"
          detail="Window upgrade approved and counted once."
        />
        <Choice
          checked={mode === "illustrated"}
          onSelect={() => setMode("illustrated")}
          label="If that upgrade were only proposed"
          detail="Illustration of the rule. Not a second estimate."
        />
      </div>
      <BudgetLedger mode={mode} />
      <p className="mt-4 mb-0 max-w-[68ch] text-[0.98rem]">
        {mode === "published"
          ? sampleBudget.windowNote
          : "If the same ₦1.2 million window were still only proposed, it would leave the unpaid commitments and the projected final cost would return to the ₦40.0 million baseline. Proposed changes stay off the published forecast until they are approved and reviewed."}
      </p>
    </div>
  );
}

function Choice({
  checked,
  onSelect,
  label,
  detail,
}: {
  checked: boolean;
  onSelect: () => void;
  label: string;
  detail: string;
}) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={checked}
      onClick={onSelect}
      className="choice text-left"
    >
      <span className="font-semibold">{label}</span>
      <span className="meta">{detail}</span>
    </button>
  );
}
