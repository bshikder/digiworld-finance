import { MarketingFooter } from "@/components/layout/marketing-footer";
import { MarketingNavbar } from "@/components/layout/marketing-navbar";
import { PricingSection } from "@/components/landing/pricing-section";
import { SectionHeading } from "@/components/shared/section-heading";

export default function PricingPage() {
  return (
    <main className="relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 pb-10 pt-6 sm:px-8 lg:px-10">
        <MarketingNavbar />
      </div>
      <section className="mx-auto max-w-7xl px-6 py-10 sm:px-8 lg:px-10">
        <SectionHeading
          eyebrow="Pricing"
          title="Plans built for premium personal finance and modern operator workflows"
          description="Start small, grow into forecasting, or tailor a white-glove DigiWorld experience for your team."
        />
      </section>
      <PricingSection />
      <MarketingFooter />
    </main>
  );
}
