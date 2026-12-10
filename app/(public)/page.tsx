import { BudgetPreview } from "@/components/sections/budget-preview";
import { Coverage } from "@/components/sections/coverage";
import { Faq } from "@/components/sections/faq";
import { FinalCta } from "@/components/sections/final-cta";
import { FindingExcerpt } from "@/components/sections/finding-excerpt";
import { Hero } from "@/components/sections/hero";
import { HowItWorks } from "@/components/sections/how-it-works";
import { ReportShowcase } from "@/components/sections/report-showcase";
import { site } from "@/config/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    absolute: `${site.name} · Know what your contractor’s quote covers`,
  },
  description: site.description,
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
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
