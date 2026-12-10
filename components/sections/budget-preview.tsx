import { BudgetLedger } from "@/components/budget/budget-ledger";
import { TextLink } from "@/components/ui/text-link";
import { Section } from "@/components/ui/section";
import { sampleBudget, sampleProject } from "@/content/sample-project";

export function BudgetPreview() {
  return (
    <Section
      index="05"
      kicker="Already building?"
      tone="limestone"
      title="See what you’ve paid and what it could cost to finish."
    >
      <div className="grid items-start gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="measure m-0 text-[1.08rem]">
            Once work has started, monthly tracking keeps a fixed baseline and shows paid costs, unpaid commitments, and work that is still to be commissioned. The same fictional {sampleProject.place} house is used here so the numbers can be checked against the sample report.
          </p>
          <p className="meta mt-4">{sampleBudget.label}. {sampleBudget.asOf}</p>
          <div className="mt-6">
            <TextLink href="/budget-tracking">How budget tracking works</TextLink>
          </div>
        </div>
        <div className="sheet p-5 md:p-6 lg:col-span-7">
          <BudgetLedger />
          <p className="mt-4 mb-0">{sampleBudget.windowNote}</p>
        </div>
      </div>
    </Section>
  );
}
