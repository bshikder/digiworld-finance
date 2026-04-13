"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { pricingPlans } from "@/data/mock-data";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export function PricingSection() {
  const [billing, setBilling] = useState<"monthly" | "yearly">("monthly");

  return (
    <section className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-10">
      <div className="mb-10 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <SectionHeading
          eyebrow="Pricing"
          title="Flexible access to a finance product that already looks enterprise-caliber"
          description="Choose the layer of reporting, automation, and support that matches your current stage."
        />
        <div className="glass-panel inline-flex rounded-full p-1">
          {(["monthly", "yearly"] as const).map((option) => (
            <button
              key={option}
              className={`rounded-full px-4 py-2 text-sm ${billing === option ? "bg-white text-slate-950" : "text-white/62"}`}
              onClick={() => setBilling(option)}
              type="button"
            >
              {option === "monthly" ? "Monthly" : "Yearly"}
            </button>
          ))}
        </div>
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        {pricingPlans.map((plan) => (
          <Card
            key={plan.name}
            className={plan.featured ? "border-violet-300/30 bg-[linear-gradient(180deg,rgba(41,27,72,0.9),rgba(10,7,20,0.85))]" : "surface-highlight"}
          >
            <CardHeader>
              {plan.featured ? <span className="mb-3 text-xs uppercase tracking-[0.3em] text-violet-200">Most selected</span> : null}
              <CardTitle className="text-2xl">{plan.name}</CardTitle>
              <div className="font-display text-4xl text-white">
                {billing === "monthly" ? plan.priceMonthly : plan.priceYearly}
                {plan.priceMonthly !== "Custom" ? <span className="ml-2 text-sm text-white/44">/ seat</span> : null}
              </div>
              <CardDescription>{plan.description}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {plan.features.map((feature) => (
                <div key={feature} className="flex items-center gap-3 text-sm text-white/76">
                  <CheckCircle2 className="h-4 w-4 text-violet-200" />
                  <span>{feature}</span>
                </div>
              ))}
              {billing === "yearly" && plan.priceMonthly !== "Custom" ? (
                <div className="rounded-[20px] border border-emerald-400/12 bg-emerald-400/8 px-4 py-3 text-sm text-emerald-200">
                  Save roughly 18% with annual billing.
                </div>
              ) : null}
              <Button className="mt-4 w-full" variant={plan.featured ? "default" : "secondary"}>
                Start {plan.name}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
