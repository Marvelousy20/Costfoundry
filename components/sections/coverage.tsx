import { Section } from "@/components/ui/section";
import { TextLink } from "@/components/ui/text-link";

const rows = [
  {
    label: "Homeowners",
    value: "People planning or building a house who need a quotation explained before they commit to it.",
  },
  {
    label: "Nigerians abroad",
    value: "Owners managing a residential project from another country, working from the documents they can send.",
  },
  {
    label: "What is confirmed per request",
    value: "The reviewer, the fee, and the turnaround are named in the proposal. The sample house is set in Ibadan so the figures can be checked. That setting is not a service-area list.",
  },
];

export function Coverage() {
  return (
    <Section index="07" kicker="Who it is for" tone="white" title="A review for the person paying for the house.">
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="measure m-0">
            The sample report is an illustration of the deliverable. It is not a client story, and nothing on this site is an automatic estimate.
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
