"use client";

import { sampleFindings, type SampleFinding } from "@/content/sample-project";
import { StatusLabel } from "@/components/ui/status-label";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState, type KeyboardEvent } from "react";
import { FindingCard } from "./finding-card";

export function FindingSelector() {
  const [selectedId, setSelectedId] = useState(sampleFindings[1]?.id ?? sampleFindings[0].id);
  const selected = sampleFindings.find((finding) => finding.id === selectedId) ?? sampleFindings[0];
  const reduce = useReducedMotion();

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const next: Record<string, number> = {
      ArrowDown: index + 1,
      ArrowRight: index + 1,
      ArrowUp: index - 1,
      ArrowLeft: index - 1,
      Home: 0,
      End: sampleFindings.length - 1,
    };
    if (!(event.key in next)) return;
    event.preventDefault();
    const target = sampleFindings[(next[event.key] + sampleFindings.length) % sampleFindings.length];
    setSelectedId(target.id);
    document.getElementById(`finding-tab-${target.id}`)?.focus();
  }

  return (
    <div>
      <div className="finding-interactive grid items-start gap-10 lg:grid-cols-12">
        <div role="radiogroup" aria-label="Sample findings" className="lg:col-span-5">
          {sampleFindings.map((finding, index) => (
            <button
              key={finding.id}
              id={`finding-tab-${finding.id}`}
              type="button"
              role="radio"
              aria-checked={finding.id === selected.id}
              tabIndex={finding.id === selected.id ? 0 : -1}
              className="finding-row"
              onClick={() => setSelectedId(finding.id)}
              onKeyDown={(event) => onKeyDown(event, index)}
            >
              <span>
                <span className="meta block">{finding.stage}</span>
                <span className="mt-1 block font-display text-xl tracking-tight">{finding.title}</span>
              </span>
              <StatusLabel status={finding.status} />
            </button>
          ))}
        </div>
        <div className="lg:col-span-7" aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={selected.id}
              initial={reduce ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <Panel finding={selected} />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
      <div className="finding-stack">
        {sampleFindings.map((finding) => (
          <FindingCard key={finding.id} finding={finding} />
        ))}
      </div>
    </div>
  );
}

function Panel({ finding }: { finding: SampleFinding }) {
  return <FindingCard finding={{ ...finding, id: `${finding.id}-panel` }} />;
}
