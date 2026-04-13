import { FeaturesOverview } from "@/components/landing/features-overview";
import { MarketingFooter } from "@/components/layout/marketing-footer";
import { MarketingNavbar } from "@/components/layout/marketing-navbar";
import { SectionHeading } from "@/components/shared/section-heading";

export default function FeaturesPage() {
  return (
    <main className="relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 pb-10 pt-6 sm:px-8 lg:px-10">
        <MarketingNavbar />
      </div>
      <section className="mx-auto max-w-7xl px-6 py-10 sm:px-8 lg:px-10">
        <SectionHeading
          eyebrow="Features"
          title="Designed to make financial operations feel precise, calm, and premium"
          description="From account visibility to AI-backed reporting, DigiWorld turns complex financial workflows into a polished daily product experience."
        />
      </section>
      <FeaturesOverview />
      <MarketingFooter />
    </main>
  );
}
