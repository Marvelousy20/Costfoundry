import { Stagger } from "@/components/effects/motion";
import { Section } from "@/components/ui/section";

const steps = [
  {
    n: "01",
    title: "Send the documents",
    body: "Send the contractor’s quotation and the drawings you have. A breakdown or, if work has started, recent cost records are useful. Missing sheets do not block the request. Uploading does not start a charge, and files are not stored in your browser.",
  },
  {
    n: "02",
    title: "Accept a proposal",
    body: "The documents are checked, and you receive a proposal for that request: the versions under review, what is included, what is outside it, the fee, and the turnaround. There is no price list on this site. You pay only if you accept that version. A pending payment is not a completed payment.",
  },
  {
    n: "03",
    title: "Receive a reviewed report",
    body: "A quantity surveyor reviews the agreed documents before the report is released. You get the findings, the assumptions, and questions you can send to the contractor. The website does not turn an upload into an automatic estimate.",
  },
];

export function HowItWorks() {
  return (
    <Section
      id="how-it-works"
      index="04"
      kicker="How it works"
      tone="limestone"
      title="Three steps. The report follows a quantity surveyor’s review."
    >
      <Stagger className="border-t border-[var(--border)]">
        {steps.map((step) => (
          <article key={step.n} className="grid gap-3 border-b border-[var(--border)] py-8 md:grid-cols-12 md:gap-6">
            <p className="meta m-0 md:col-span-2">{step.n}</p>
            <h3 className="m-0 text-[1.8rem] md:col-span-4">{step.title}</h3>
            <p className="m-0 max-w-[52ch] md:col-span-6">{step.body}</p>
          </article>
        ))}
      </Stagger>
    </Section>
  );
}
