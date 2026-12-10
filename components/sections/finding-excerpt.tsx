import { Reveal } from "@/components/effects/motion";
import { StatusLabel } from "@/components/ui/status-label";
import { TextLink } from "@/components/ui/text-link";
import { Section } from "@/components/ui/section";
import { heroQuestion } from "@/content/sample-project";

export function FindingExcerpt() {
  return (
    <Section index="03" kicker="One useful finding" tone="white" title="A line can be listed and still be incomplete.">
      <Reveal>
        <div className="grid items-start gap-8 lg:grid-cols-12">
          <p className="meta lg:col-span-3">
            Illustrative excerpt
            <br />
            Source · {heroQuestion.source}
          </p>
          <div className="sheet p-6 md:p-8 lg:col-span-9">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="m-0 font-display text-3xl tracking-tight">{heroQuestion.title}</p>
              <StatusLabel status={heroQuestion.status} />
            </div>
            <p className="mt-6 mb-0 max-w-[46ch] font-display text-[1.7rem] leading-tight tracking-tight">
              Wiring listed.
            </p>
            <p className="measure mt-4 text-[var(--muted)]">{heroQuestion.evidence}</p>
            <div className="mt-6 border-l-2 border-[var(--accent)] pl-4">
              <p className="meta m-0">Exact question</p>
              <p className="m-0 mt-2 text-[1.08rem]">{heroQuestion.question}</p>
            </div>
            <div className="mt-6">
              <TextLink href="/sample-report#electrical-fittings">See it in the sample report</TextLink>
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
