import { Button } from "@/components/ui/button";
import { TextLink } from "@/components/ui/text-link";

export function FinalCta() {
  return (
    <section className="section tone-forest">
      <div className="container grid items-end gap-8 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <p className="eyebrow">08 / Start</p>
          <h2 className="section-title mt-4">Send the quote before you treat it as the cost to build.</h2>
        </div>
        <div className="flex flex-col items-start gap-4 lg:col-span-4 lg:items-end">
          <Button href="/start" variant="inverse" withArrow>
            Start a review
          </Button>
          <TextLink href="/sample-report">See sample report</TextLink>
        </div>
      </div>
    </section>
  );
}
