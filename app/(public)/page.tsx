import { BudgetPreview } from "@/components/sections/budget-preview";
import { Coverage } from "@/components/sections/coverage";
import { Faq } from "@/components/sections/faq";
import { FinalCta } from "@/components/sections/final-cta";
import { FindingExcerpt } from "@/components/sections/finding-excerpt";
import { Hero } from "@/components/sections/hero";
import { HowItWorks } from "@/components/sections/how-it-works";
import { Platform } from "@/components/sections/platform";
import { ReportShowcase } from "@/components/sections/report-showcase";
import { site } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";
import type { Metadata } from "next";

const title = `${site.name} · Know your costs. Build with confidence.`;

export const metadata: Metadata = {
  ...pageMetadata({
    title,
    description: site.description,
    path: "/",
  }),
  title: { absolute: title },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <Platform />
      <FindingExcerpt />
      <HowItWorks />
      <ReportShowcase />
      <BudgetPreview />
      <Coverage />
      <Faq />
      <FinalCta />
    </>
  );
}
