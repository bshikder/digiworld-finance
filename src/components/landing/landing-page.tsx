"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { ArrowRight, ShieldCheck, Sparkles, TrendingUp, WalletCards } from "lucide-react";
import { summaryStats } from "@/data/mock-data";
import { MarketingFooter } from "@/components/layout/marketing-footer";
import { GlobeNetworkVisual } from "@/components/landing/globe-network-visual";
import { MarketingNavbar } from "@/components/layout/marketing-navbar";
import { FeaturesOverview } from "@/components/landing/features-overview";
import { IntroScreen } from "@/components/landing/intro-screen";
import { PricingSection } from "@/components/landing/pricing-section";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export function LandingPage() {
  const [hasEntered, setHasEntered] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    if (!isTransitioning) return;

    const timeoutId = window.setTimeout(() => {
      setHasEntered(true);
      setIsTransitioning(false);
    }, 1050);

    return () => window.clearTimeout(timeoutId);
  }, [isTransitioning]);

  return (
    <main className="relative overflow-hidden">
      <AnimatePresence mode="wait">
        {!hasEntered && !isTransitioning ? <IntroScreen key="intro" onEnter={() => setIsTransitioning(true)} /> : null}
      </AnimatePresence>

      <AnimatePresence>
        {isTransitioning ? (
          <motion.div
            key="launch-transition"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="pointer-events-none fixed inset-0 z-[60] overflow-hidden"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(139,92,246,0.38),rgba(2,4,10,0.92)_46%,rgba(2,2,8,1)_100%)]" />
            <motion.div
              className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.34),transparent_38%)]"
              animate={{ opacity: [0.15, 1, 0], scale: [0.85, 1.18, 1.28] }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            />
            <motion.div
              className="absolute inset-y-0 left-[-18%] w-[28%] bg-gradient-to-r from-transparent via-white/32 to-transparent blur-2xl"
              animate={{ x: ["0%", "460%"] }}
              transition={{ duration: 0.92, ease: [0.22, 1, 0.36, 1] }}
            />
            <motion.div
              className="absolute inset-x-0 top-1/2 h-px bg-gradient-to-r from-transparent via-cyan-100 to-transparent"
              animate={{ opacity: [0, 1, 0], scaleX: [0.3, 1.25, 1.4] }}
              transition={{ duration: 0.88, ease: "easeOut" }}
            />
            <motion.div
              className="absolute left-1/2 top-1/2 h-[28rem] w-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-400/24 blur-[120px]"
              animate={{ scale: [0.72, 1.42], opacity: [0.4, 0] }}
              transition={{ duration: 0.9, ease: "easeOut" }}
            />
            {Array.from({ length: 14 }).map((_, index) => (
              <motion.span
                key={index}
                className="absolute left-1/2 top-1/2 h-1.5 w-1.5 rounded-full bg-cyan-100"
                animate={{
                  x: [0, (index - 7) * 42],
                  y: [0, ((index % 7) - 3) * 32],
                  opacity: [0, 1, 0],
                  scale: [0.2, 1.8, 0.2],
                }}
                transition={{ duration: 0.95, delay: index * 0.025, ease: "easeOut" }}
              />
            ))}
          </motion.div>
        ) : null}
      </AnimatePresence>

      <motion.div
        initial={false}
        animate={
          hasEntered
            ? { opacity: 1, scale: 1, filter: "blur(0px)" }
            : { opacity: 0, scale: 1.02, filter: "blur(24px)" }
        }
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        className={hasEntered ? "pointer-events-auto" : "pointer-events-none absolute inset-0"}
      >
        <div className="pointer-events-none absolute inset-0 grid-glow opacity-30" />
        <div className="pointer-events-none absolute left-1/2 top-16 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-violet-500/10 blur-[120px]" />
        <motion.div
          className="pointer-events-none absolute inset-y-[8%] left-[-12%] w-[22%] bg-gradient-to-r from-transparent via-cyan-200/10 to-transparent blur-2xl"
          animate={{ x: ["0%", "520%"] }}
          transition={{ duration: 5.6, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
        />
        <motion.div
          initial={false}
          animate={hasEntered ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 0.22, duration: 1 }}
        >
          <section className="mx-auto min-h-screen max-w-7xl px-6 pb-20 pt-6 sm:px-8 lg:px-10">
            <MarketingNavbar />

            <div className="grid items-center gap-12 pt-16 lg:grid-cols-[1.18fr_0.82fr] lg:pt-20 xl:gap-16">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.85, delay: 0.08, ease: "easeOut" }}
                className="relative order-2 lg:order-1 lg:-ml-6 xl:-ml-10"
              >
                <div className="absolute inset-x-[8%] top-[14%] h-40 rounded-full bg-violet-500/24 blur-3xl" />
                <div className="absolute inset-x-[14%] top-[32%] h-px bg-gradient-to-r from-transparent via-cyan-200/32 to-transparent" />
                <div className="absolute inset-x-[6%] top-[54%] h-px bg-gradient-to-r from-transparent via-violet-200/26 to-transparent" />
                <GlobeNetworkVisual mode="hero" className="max-w-[62rem] shadow-[0_0_0_1px_rgba(192,132,252,0.12),0_40px_110px_rgba(20,0,65,0.54)]" />
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.24, duration: 0.6 }}
                  className="absolute left-4 top-4 max-w-[15rem] rounded-[24px] border border-white/10 bg-[linear-gradient(180deg,rgba(14,10,30,0.82),rgba(8,7,16,0.72))] p-4 backdrop-blur-xl sm:left-6 sm:top-6"
                >
                  <p className="text-xs uppercase tracking-[0.32em] text-white/40">Network Throughput</p>
                  <p className="mt-3 font-display text-3xl text-white">$4.8M</p>
                  <p className="mt-2 text-sm text-cyan-200">Streaming across 26 active corridors</p>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.6 }}
                  className="absolute right-4 top-[16%] hidden max-w-[14rem] rounded-[24px] border border-white/10 bg-[linear-gradient(180deg,rgba(14,10,30,0.82),rgba(8,7,16,0.72))] p-4 backdrop-blur-xl md:block"
                >
                  <p className="text-xs uppercase tracking-[0.32em] text-white/40">Settlement Mesh</p>
                  <div className="mt-3 grid gap-2">
                    {["London", "Singapore", "New York"].map((hub) => (
                      <div key={hub} className="flex items-center justify-between rounded-[18px] border border-white/8 bg-white/4 px-3 py-2">
                        <span className="text-sm text-white/72">{hub}</span>
                        <span className="h-2 w-2 rounded-full bg-cyan-200 shadow-[0_0_14px_rgba(103,232,249,0.9)]" />
                      </div>
                    ))}
                  </div>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.34, duration: 0.6 }}
                  className="absolute bottom-5 right-4 max-w-[16rem] rounded-[24px] border border-white/10 bg-[linear-gradient(180deg,rgba(14,10,30,0.82),rgba(8,7,16,0.72))] p-4 backdrop-blur-xl sm:bottom-8 sm:right-6"
                >
                  <div className="mb-3 flex items-center justify-between">
                    <p className="text-xs uppercase tracking-[0.32em] text-white/40">AI Confidence</p>
                    <Badge variant="success">92 / 100</Badge>
                  </div>
                  <div className="grid gap-3">
                    {summaryStats.slice(0, 2).map((item) => (
                      <div key={item.title} className="rounded-[18px] border border-white/8 bg-white/4 px-3 py-3">
                        <p className="text-xs text-white/42">{item.title}</p>
                        <p className="mt-1 font-display text-xl text-white">{item.value}</p>
                      </div>
                    ))}
                  </div>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.6 }}
                  className="absolute bottom-[18%] left-4 hidden rounded-[24px] border border-white/10 bg-[linear-gradient(180deg,rgba(14,10,30,0.82),rgba(8,7,16,0.72))] p-4 backdrop-blur-xl md:block"
                >
                  <p className="text-xs uppercase tracking-[0.32em] text-white/40">Transfer Flow</p>
                  <div className="mt-3 flex items-center gap-3">
                    <div className="h-2 w-28 overflow-hidden rounded-full bg-white/8">
                      <motion.div
                        className="h-full w-1/2 rounded-full bg-gradient-to-r from-cyan-200 via-violet-300 to-cyan-200"
                        animate={{ x: ["-10%", "110%"] }}
                        transition={{ duration: 1.6, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                      />
                    </div>
                    <span className="text-sm text-cyan-200">Live</span>
                  </div>
                </motion.div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 26 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: "easeOut" }}
                className="order-1 max-w-xl lg:order-2 lg:justify-self-end"
              >
                <Badge variant="accent" className="mb-6 w-fit">
                  Premium digital finance platform
                </Badge>
                <h1 className="max-w-xl font-display text-4xl font-semibold leading-[1] tracking-tight text-white sm:text-5xl xl:text-6xl">
                  Real-time financial infrastructure across a living global network.
                </h1>
                <p className="mt-6 max-w-lg text-base leading-8 text-white/64 sm:text-lg">
                  DigiWorld turns worldwide money movement into a premium control surface, connecting balances, transactions, budgets, investments, and AI guidance through one cinematic finance system.
                </p>
                <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                  <Button asChild size="lg">
                    <Link href="/signup">
                      Start free
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                  <Button asChild size="lg" variant="secondary">
                    <Link href="/dashboard">Explore dashboard</Link>
                  </Button>
                </div>
                <div className="mt-10 grid gap-4 sm:grid-cols-3">
                  {[
                    { icon: ShieldCheck, label: "Secure account visibility" },
                    { icon: Sparkles, label: "AI financial recommendations" },
                    { icon: WalletCards, label: "Budgets, savings, reports" },
                  ].map((item) => (
                    <div key={item.label} className="surface-highlight rounded-[26px] border border-white/8 p-4 sm:p-5">
                      <item.icon className="mb-4 h-5 w-5 text-violet-200" />
                      <p className="text-sm leading-6 text-white/74">{item.label}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-10 flex flex-wrap items-center gap-6 text-sm text-white/44">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="h-4 w-4 text-violet-200" />
                    <span>Live corridors, active nodes, and intelligent signal orchestration</span>
                  </div>
                  <span className="hidden h-1 w-1 rounded-full bg-white/20 sm:inline-block" />
                  <span>Optimized for `digiworld.us`</span>
                </div>
              </motion.div>
            </div>
          </section>

          <FeaturesOverview />
          <PricingSection />

          <section className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-10">
            <Card className="rounded-[40px] border-violet-300/20 bg-[linear-gradient(135deg,rgba(58,30,113,0.95),rgba(8,6,16,0.9))] p-2">
              <div className="grid gap-8 rounded-[34px] border border-white/8 bg-black/10 p-8 sm:p-10 lg:grid-cols-[1fr_auto] lg:items-center lg:p-12">
                <div>
                  <Badge variant="accent" className="mb-5">
                    Ready to launch
                  </Badge>
                  <h2 className="max-w-3xl font-display text-4xl font-semibold leading-[1.04] text-white sm:text-5xl">
                    Present a finance product that already looks ready for customers, investors, and Vercel.
                  </h2>
                  <p className="mt-4 max-w-2xl text-lg leading-8 text-white/66">
                    Launch an experience with stronger visual hierarchy, calmer data surfaces, and the kind of detail that makes a portfolio project feel commercially credible.
                  </p>
                  </div>
                <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
                  <Button asChild size="lg" className="w-full sm:w-auto">
                    <Link href="/signup">
                      Create account
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                  <Button asChild size="lg" variant="secondary" className="w-full sm:w-auto">
                    <Link href="/dashboard">See live preview</Link>
                  </Button>
                </div>
              </div>
            </Card>
          </section>

          <MarketingFooter />
        </motion.div>
      </motion.div>
    </main>
  );
}
