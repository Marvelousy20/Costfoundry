import { Section } from "@/components/ui/section";
import { TextLink } from "@/components/ui/text-link";

const rows = [
  {
    label: "What you can read now",
    value: "A fictional sample report for a four-bedroom home in Ibadan. It is the launch proof of the deliverable, not a client story.",
  },
  {
    label: "What the review is",
    value: "A quantity surveyor checks an agreed quote against agreed drawings and writes the findings, assumptions, and contractor questions. Nothing on the public site is an automatic estimate.",
  },
  {
    label: "What is confirmed per request",
    value: "The named reviewer, the service area, the fee, and the turnaround are stated in the proposal. They are not published as a standing list.",
  },
];

export function Coverage() {
  return (
    <Section index="06" kicker="Review" tone="white" title="A person checks the documents. The sample is not a testimonial.">
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="measure m-0">
            Ibadan is the setting of the fictional sample. It is not a confirmed service area. No reviewer is named on this site, because none has been published.
          </p>
          <div className="mt-6">
            <TextLink href="/sample-report">Read the sample report</TextLink>
          </div>
        </div>
        <dl className="lg:col-span-8">
          {rows.map((row) => (
            <div key={row.label} className="grid gap-2 border-t border-[var(--border)] py-5 md:grid-cols-12">
              <dt className="m-0 font-display text-xl tracking-tight md:col-span-4">{row.label}</dt>
              <dd className="m-0 md:col-span-8">{row.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}
