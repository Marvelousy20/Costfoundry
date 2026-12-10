import { Button } from "@/components/ui/button";
import { TextLink } from "@/components/ui/text-link";
import { primaryAction } from "@/content/navigation";

export function FinalCta() {
  return (
    <section className="section tone-forest">
      <div className="container grid items-end gap-8 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <p className="eyebrow">Start</p>
          <h2 className="section-title mt-4">Send the quotation before you treat it as the cost to build.</h2>
        </div>
        <div className="flex flex-col items-start gap-4 lg:col-span-4 lg:items-end">
          <Button href={primaryAction.href} variant="inverse" withArrow>
            {primaryAction.label}
          </Button>
          <TextLink href="/sample-report">See sample report</TextLink>
        </div>
      </div>
    </section>
  );
}
