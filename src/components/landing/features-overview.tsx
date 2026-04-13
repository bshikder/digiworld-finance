import { ArrowRight, ChartNoAxesCombined, ShieldCheck, Sparkles, WalletCards } from "lucide-react";
import Link from "next/link";
import { accounts, featureCards } from "@/data/mock-data";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export function FeaturesOverview() {
  return (
    <>
      <section className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-10">
        <div className="grid gap-4 rounded-[34px] border border-white/8 bg-white/[0.03] p-4 sm:p-6 md:grid-cols-2 xl:grid-cols-4">
          {[
            { icon: ShieldCheck, label: "Bank-grade access control" },
            { icon: Sparkles, label: "AI-guided financial moves" },
            { icon: WalletCards, label: "Accounts, budgets, reports" },
            { icon: ChartNoAxesCombined, label: "Executive-ready analytics" },
          ].map((item) => (
            <div key={item.label} className="surface-highlight flex items-center gap-3 rounded-[24px] px-4 py-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-violet-400/10">
                <item.icon className="h-5 w-5 text-violet-200" />
              </div>
              <span className="text-sm leading-6 text-white/72">{item.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-10">
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Core Platform"
            title="Everything your financial operating system should feel like"
            description="DigiWorld combines premium visual design with pragmatic money workflows that users can trust immediately."
          />
          <Button asChild variant="secondary">
            <Link href="/dashboard">
              View live dashboard
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          {featureCards.map((feature) => (
            <Card key={feature.title} className="surface-highlight h-full">
              <CardHeader>
                <CardTitle>{feature.title}</CardTitle>
                <CardDescription>{feature.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="rounded-[24px] border border-white/8 bg-black/20 p-5 text-sm leading-7 text-white/60">
                  Crafted to feel elegant under pressure, the interface turns dense financial context into a product surface that still feels composed.
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-6 px-6 py-20 sm:px-8 lg:grid-cols-2 lg:px-10">
        <Card className="overflow-hidden rounded-[36px]">
          <div className="grid gap-0 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="border-b border-white/8 p-8 lg:border-b-0 lg:border-r">
              <p className="text-sm uppercase tracking-[0.32em] text-white/42">Accounts</p>
              <h3 className="mt-4 font-display text-3xl text-white">Unified balance visibility</h3>
              <p className="mt-4 text-white/60">
                See your active accounts, reserve buckets, and growth capital side by side with clean hierarchy and instant clarity.
              </p>
              <div className="mt-8 rounded-[24px] border border-white/8 bg-white/5 p-5">
                <p className="text-sm text-white/42">Connected account health</p>
                <p className="mt-2 font-display text-3xl text-white">99.2%</p>
                <p className="mt-2 text-sm text-emerald-300">All synced institutions reporting normally</p>
              </div>
            </div>
            <div className="space-y-4 p-8">
              {accounts.map((account) => (
                <div key={account.name} className="surface-highlight rounded-[24px] border border-white/8 p-5">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="font-medium text-white">{account.name}</p>
                      <p className="text-sm text-white/42">{account.type}</p>
                    </div>
                    <p className="font-display text-2xl text-white">{account.balance}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Card>

        <Card className="rounded-[36px] p-8">
          <p className="text-sm uppercase tracking-[0.32em] text-white/42">Reports</p>
          <h3 className="mt-4 font-display text-3xl text-white">Executive summaries without the manual drag</h3>
          <p className="mt-4 text-white/60">
            Generate crisp financial narratives, spot trend shifts faster, and walk into reviews with a dashboard that already feels board-ready.
          </p>
          <div className="mt-8 space-y-4">
            {[
              "AI-generated weekly report briefs with board-ready framing",
              "Budget pacing, anomalies, and confidence scoring",
              "Savings, runway, and allocation signals in one view",
            ].map((item) => (
              <div key={item} className="surface-highlight rounded-[24px] border border-white/8 px-4 py-4 text-sm leading-7 text-white/72">
                {item}
              </div>
            ))}
          </div>
        </Card>
      </section>
    </>
  );
}
