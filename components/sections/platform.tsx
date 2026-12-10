import { Section } from "@/components/ui/section";
import { site } from "@/config/site";

const points = [
  {
    title: "What the quotation covers",
    text: "A total is only useful when the inclusions are visible: structure, services, finishes, and the items still described too loosely to price.",
  },
  {
    title: "Gaps before they become variations",
    text: "The review looks for work that may be missing, unclear, duplicated, or left unpriced, and turns that into a question the contractor can answer.",
  },
  {
    title: "Costs that are still ahead",
    text: "Allowances and unpriced items stay visible. They are not folded into the quoted total and they are not entered as zero.",
  },
  {
    title: "A forecast once work has started",
    text: "Paid costs, unpaid commitments, approved changes, and work still to commission can be read together. The projected cost is a calculation, not a guaranteed final account.",
  },
];

export function Platform() {
  return (
    <Section
      id="platform"
      index="02"
      kicker="The platform"
      tone="white"
      title="See what the money covers before the work is committed."
    >
      <div className="grid items-start gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="m-0 text-[1.08rem]">
            {site.name} is built for homeowners who need a construction budget they can question. Software organises the documents. A quantity surveyor remains responsible for the report.
          </p>
          <p className="mt-4 text-[var(--muted)]">
            Artificial intelligence does not replace that review. This website does not publish an automatic estimate, and files you upload are not sent to an AI model.
          </p>
        </div>
        <ol className="m-0 list-none p-0 lg:col-span-8">
          {points.map((point, index) => (
            <li key={point.title} className="grid gap-2 border-t border-[var(--border)] py-5 md:grid-cols-12">
              <p className="meta m-0 md:col-span-1">{String(index + 1).padStart(2, "0")}</p>
              <div className="md:col-span-11">
                <h3 className="m-0 text-2xl">{point.title}</h3>
                <p className="m-0 mt-2 max-w-[58ch]">{point.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
