import { CourtyardDiagram } from "@/components/effects/courtyard-diagram";
import { Stagger } from "@/components/effects/motion";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { TextLink } from "@/components/ui/text-link";
import { primaryAction } from "@/content/navigation";
import { site } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "About",
  description:
    `${site.name} is a construction intelligence platform for homeowners, combining document analysis with a quantity surveyor’s review.`,
  path: "/about",
});

const challenges = [
  {
    title: "A total can hide an incomplete scope",
    text: "A quotation can name a sum and still leave fittings, drainage, preliminaries, or finishes too vague to rely on.",
  },
  {
    title: "Extra cost arrives after work has started",
    text: "Unclear and unpriced items become variations when the site is already moving and changing course is expensive.",
  },
  {
    title: "The money is scattered",
    text: "Invoices, transfers, approved changes, and work that has not been commissioned yet rarely sit in one picture.",
  },
  {
    title: "The project may be remote",
    text: "Many homeowners manage a build from another city or another country, working from documents rather than a daily visit to site.",
  },
];

const approach = [
  {
    n: "01",
    title: "Read the documents",
    text: "Quotations, drawings, and cost records are organised so a person can see what is included, what is unclear, what may be duplicated, and what has no price.",
  },
  {
    n: "02",
    title: "Calculate from the records",
    text: "Allowances, payments, commitments, and work still to commission follow explicit rules. A projected cost is the sum of those records. It is not a promised final account.",
  },
  {
    n: "03",
    title: "A quantity surveyor reviews the result",
    text: "Professional oversight checks the work before a report is released. Artificial intelligence does not replace that review, and this website does not send your files to a model.",
  },
];

const audiences = [
  { title: "Homeowners", text: "People planning or building a house who need the quotation explained before they treat it as the cost to build." },
  { title: "Nigerians in the diaspora", text: "People managing a residential project at home from abroad, using the documents they can actually obtain." },
  { title: "Projects already on site", text: "Owners who need paid costs, approved changes, and the projected cost to complete kept distinct." },
];

const values = [
  { title: "Transparency", text: "What is covered, what is assumed, and what is still unpriced should be readable." },
  { title: "Accuracy", text: "Figures follow the documents and the calculation rules. They are not rounded into a more comforting total." },
  { title: "Accountability", text: "A report a customer receives is a person’s review of named documents, not an unsigned automatic estimate." },
  { title: "Independence", text: "The review is for the homeowner. It is not a contractor marketplace and it does not sell the build." },
  { title: "Customer confidence", text: "The aim is a decision the owner can explain: what to ask, what is included, and what the budget still does not settle." },
];

export default function AboutPage() {
  return (
    <>
      <section className="section tone-limestone">
        <div className="container grid items-end gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="eyebrow">{site.positioning}</p>
            <h1 className="hero-title mt-4">Construction costs, made readable.</h1>
            <p className="measure mt-6 text-[1.125rem]">
              {site.name} is a construction intelligence platform for homeowners. It brings software and quantity surveying to the same set of documents, so a quotation can be questioned before it is treated as the cost of the house.
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="pointer-events-none h-72 overflow-hidden" aria-hidden="true">
              <CourtyardDiagram framed />
            </div>
            <p className="meta mt-4">Diagram of a courtyard house. Not a measured drawing and not a client project.</p>
          </div>
        </div>
      </section>

      <Section tone="white" index="01" kicker="Who we are" title="Technology, analysis, and construction expertise in one place.">
        <div className="grid gap-8 lg:grid-cols-12">
          <p className="m-0 text-[1.15rem] lg:col-span-7">
            The platform is for people making financial decisions about a home: whether a quotation is complete enough, which items still need a price, and, once work has started, what it may cost to finish.
          </p>
          <p className="m-0 lg:col-span-5">
            Artificial intelligence is part of that purpose. It is there to help organise long documents and surface gaps. It is not a substitute for a qualified quantity surveyor, and a finding is not released as an automatic estimate.
          </p>
        </div>
      </Section>

      <Section tone="limestone" index="02" kicker="Why we exist" title="Homeowners are asked to decide from documents that are hard to read.">
        <Stagger className="grid gap-px bg-[var(--border)] md:grid-cols-2">
          {challenges.map((item, index) => (
            <article key={item.title} className="bg-[var(--background)] p-6 md:p-8">
              <p className="meta m-0">{String(index + 1).padStart(2, "0")}</p>
              <h3 className="mt-3 text-[1.7rem]">{item.title}</h3>
              <p className="m-0 mt-3 max-w-[42ch] text-[var(--muted)]">{item.text}</p>
            </article>
          ))}
        </Stagger>
      </Section>

      <section className="section tone-forest">
        <div className="container grid gap-12 lg:grid-cols-2">
          <div>
            <p className="eyebrow">Our mission</p>
            <h2 className="section-title mt-4">Make construction costs transparent, understandable, and manageable.</h2>
          </div>
          <div>
            <p className="eyebrow">Our vision</p>
            <p className="mt-4 font-display text-[1.8rem] leading-tight tracking-tight">
              A future in which homeowners can undertake a project with a clear view of what the money covers, what is still open, and what it may cost to finish.
            </p>
          </div>
        </div>
      </section>

      <Section tone="white" index="03" kicker="Our approach" title="Documents, calculations, and a professional review.">
        <div className="border-t border-[var(--border)]">
          {approach.map((item) => (
            <article key={item.n} className="grid gap-3 border-b border-[var(--border)] py-8 md:grid-cols-12">
              <p className="meta m-0 md:col-span-2">{item.n}</p>
              <h3 className="m-0 text-[1.7rem] md:col-span-4">{item.title}</h3>
              <p className="m-0 md:col-span-6">{item.text}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section tone="limestone" index="04" kicker="Who we serve" title="People planning a home, or already managing one.">
        <div className="grid gap-8 md:grid-cols-3">
          {audiences.map((item) => (
            <article key={item.title}>
              <h3 className="text-2xl">{item.title}</h3>
              <p className="mt-3 text-[var(--muted)]">{item.text}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section tone="white" index="05" kicker="Our values" title="Five standards for the work.">
        <dl className="m-0">
          {values.map((item, index) => (
            <div key={item.title} className="grid gap-2 border-t border-[var(--border)] py-5 md:grid-cols-12">
              <dt className="m-0 font-display text-2xl tracking-tight md:col-span-4">
                <span className="meta mr-3">{String(index + 1).padStart(2, "0")}</span>
                {item.title}
              </dt>
              <dd className="m-0 md:col-span-8">{item.text}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <section className="section tone-forest">
        <div className="container grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="eyebrow">Next</p>
            <h2 className="section-title mt-4">Send the documents, or read the sample first.</h2>
          </div>
          <div className="flex flex-col items-start gap-4 lg:col-span-4 lg:items-end">
            <Button href={primaryAction.href} variant="inverse" withArrow>
              {primaryAction.label}
            </Button>
            <TextLink href="/sample-report">Read the sample report</TextLink>
          </div>
        </div>
      </section>
    </>
  );
}
