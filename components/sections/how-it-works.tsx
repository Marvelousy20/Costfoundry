import { Stagger } from "@/components/effects/motion";
import { Section } from "@/components/ui/section";

const steps = [
  {
    n: "01",
    title: "Send documents",
    body: "Send the contractor’s quote and the drawings you already have. An itemised breakdown is useful if it exists. Missing sheets do not block the request; they can be asked for under the same reference. Uploading does not start a charge.",
  },
  {
    n: "02",
    title: "Approve scope and fee",
    body: "The documents are checked first. You then receive a proposal that names the drawing and quote versions, what is included, what is outside the review, the fee, and the turnaround for that request. There is no published fee. Payment happens only after you accept that version. A pending payment is not a completed payment.",
  },
  {
    n: "03",
    title: "Receive the report",
    body: "A quantity surveyor reviews the agreed documents and signs the report before it is released. You get a written decision, the findings, the assumptions, and questions you can send to the contractor without forwarding the whole budget.",
  },
];

export function HowItWorks() {
  return (
    <Section
      id="how-it-works"
      index="03"
      kicker="How it works"
      tone="limestone"
      title="Three steps. The fee is proposed after the documents are read."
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
