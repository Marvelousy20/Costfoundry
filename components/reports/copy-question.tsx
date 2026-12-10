"use client";

import { useState } from "react";

export function CopyQuestion({ text }: { text: string }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");

  async function onCopy() {
    try {
      await navigator.clipboard.writeText(text);
      setState("copied");
    } catch {
      setState("failed");
    }
  }

  return (
    <div>
      <button type="button" className="button button-secondary" onClick={onCopy}>
        Copy question
      </button>
      <p className="meta m-0 mt-2" role="status">
        {state === "copied" ? "Copied. The question does not include the budget." : ""}
        {state === "failed" ? "Copy failed. The question is selected below." : ""}
      </p>
      {state === "failed" ? (
        <textarea readOnly value={text} aria-label="Contractor question" className="mt-2" />
      ) : null}
    </div>
  );
}
