"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { DigiWorldLogo } from "@/components/brand/logo";
import { GlobeNetworkVisual } from "@/components/landing/globe-network-visual";
import { Button } from "@/components/ui/button";

interface IntroScreenProps {
  onEnter: () => void;
}

export function IntroScreen({ onEnter }: IntroScreenProps) {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.05, filter: "blur(18px)" }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 py-10"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(113,72,255,0.22),transparent_30%),radial-gradient(circle_at_50%_50%,rgba(76,0,255,0.14),transparent_36%),linear-gradient(180deg,#020308_0%,#05010d_52%,#020207_100%)]" />
      <div className="pointer-events-none absolute inset-0 grid-glow opacity-25" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-500/10 blur-[140px]" />
      <div className="pointer-events-none absolute inset-x-0 top-[28%] h-px bg-gradient-to-r from-transparent via-cyan-200/26 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 top-[58%] h-px bg-gradient-to-r from-transparent via-violet-200/20 to-transparent" />
      <motion.div
        className="pointer-events-none absolute inset-y-0 left-[-20%] w-[30%] bg-gradient-to-r from-transparent via-white/14 to-transparent blur-2xl"
        animate={{ x: ["0%", "420%"] }}
        transition={{ duration: 2.4, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut", repeatDelay: 0.35 }}
      />

      <div className="relative z-[1] mx-auto grid w-full max-w-7xl items-center gap-16 lg:grid-cols-[0.92fr_1.08fr]">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.8, ease: "easeOut" }}
          className="order-2 max-w-2xl lg:order-1"
        >
          <div className="mb-8">
            <DigiWorldLogo />
          </div>
          <p className="mb-4 text-sm uppercase tracking-[0.42em] text-violet-200/74">Gateway Interface</p>
          <h1 className="max-w-3xl font-display text-5xl font-semibold leading-[0.95] tracking-tight text-white sm:text-6xl xl:text-[5.5rem]">
            Enter the next layer of digital finance.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-white/62 sm:text-xl">
            A cinematic first touch for DigiWorld, where intelligent money infrastructure meets a futuristic premium product surface.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            <Button size="lg" onClick={onEnter} className="min-w-[180px]">
              ENTER
              <ArrowRight className="h-4 w-4" />
            </Button>
            <div className="flex items-center gap-2 text-sm text-white/46">
              <Sparkles className="h-4 w-4 text-violet-200" />
              <span>Immersive launch transition enabled</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.9, ease: "easeOut" }}
          className="order-1 flex justify-center lg:order-2"
        >
          <GlobeNetworkVisual mode="intro" className="max-w-[50rem]" />
        </motion.div>
      </div>
    </motion.section>
  );
}
