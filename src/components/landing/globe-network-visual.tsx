"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const particleNodes = [
  { left: "6%", top: "24%", delay: 0.2, duration: 5.6 },
  { left: "16%", top: "68%", delay: 0.4, duration: 4.9 },
  { left: "26%", top: "16%", delay: 0.8, duration: 5.3 },
  { left: "30%", top: "78%", delay: 0.3, duration: 5.8 },
  { left: "44%", top: "14%", delay: 1.0, duration: 4.7 },
  { left: "56%", top: "82%", delay: 0.7, duration: 5.4 },
  { left: "66%", top: "18%", delay: 0.9, duration: 6.1 },
  { left: "76%", top: "74%", delay: 0.1, duration: 5.2 },
  { left: "86%", top: "28%", delay: 0.6, duration: 4.8 },
  { left: "92%", top: "62%", delay: 1.1, duration: 5.7 },
];

const monitorPanels = [
  { side: "left", top: "14%", width: "16%", rotate: "-14deg", scale: 0.9 },
  { side: "left", top: "28%", width: "20%", rotate: "-10deg", scale: 1 },
  { side: "left", top: "50%", width: "17%", rotate: "-6deg", scale: 0.95 },
  { side: "right", top: "16%", width: "16%", rotate: "14deg", scale: 0.9 },
  { side: "right", top: "30%", width: "20%", rotate: "10deg", scale: 1 },
  { side: "right", top: "52%", width: "17%", rotate: "6deg", scale: 0.95 },
];

const streamLines = [
  { top: "23%", delay: 0.2, width: "82%" },
  { top: "38%", delay: 0.6, width: "74%" },
  { top: "57%", delay: 0.1, width: "88%" },
  { top: "71%", delay: 0.5, width: "68%" },
];

const transferArcs = [
  { width: "36%", left: "6%", top: "52%", rotate: "-12deg", delay: 0.1 },
  { width: "38%", left: "56%", top: "50%", rotate: "12deg", delay: 0.45 },
  { width: "30%", left: "10%", top: "36%", rotate: "-6deg", delay: 0.2 },
  { width: "30%", left: "60%", top: "34%", rotate: "6deg", delay: 0.6 },
  { width: "24%", left: "18%", top: "24%", rotate: "8deg", delay: 0.28 },
  { width: "24%", left: "58%", top: "22%", rotate: "-8deg", delay: 0.72 },
];

interface GlobeNetworkVisualProps {
  mode?: "intro" | "hero";
  className?: string;
}

export function GlobeNetworkVisual({ mode = "intro", className }: GlobeNetworkVisualProps) {
  const isIntro = mode === "intro";

  return (
    <div
      className={cn(
        "relative isolate w-full overflow-hidden rounded-[2.2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(8,10,18,0.94),rgba(3,4,10,0.98))]",
        isIntro ? "min-h-[31rem] sm:min-h-[42rem]" : "min-h-[26rem] sm:min-h-[36rem]",
        className,
      )}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_12%,rgba(110,96,255,0.24),transparent_26%),radial-gradient(circle_at_50%_50%,rgba(58,123,255,0.14),transparent_24%),linear-gradient(180deg,rgba(255,255,255,0.03),transparent_28%)]" />
      <div className="absolute inset-0 opacity-35 [background-image:linear-gradient(rgba(95,128,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(95,128,255,0.08)_1px,transparent_1px)] [background-size:48px_48px]" />
      <div className="absolute inset-x-[12%] top-[8%] h-36 rounded-full bg-violet-500/22 blur-3xl" />
      <div className="absolute inset-x-[24%] top-[21%] h-20 rounded-full bg-cyan-400/16 blur-3xl" />
      <div className="absolute left-1/2 top-[42%] h-[22rem] w-[22rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/10 blur-[120px] sm:h-[28rem] sm:w-[28rem]" />
      <div className="absolute left-1/2 top-[44%] h-[30rem] w-[30rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-500/10 blur-[160px] sm:h-[36rem] sm:w-[36rem]" />
      <div className="absolute inset-x-[4%] top-[12%] h-[28%] bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.08),transparent_58%)]" />
      <div className="absolute left-[8%] top-[10%] h-[56%] w-px bg-gradient-to-b from-transparent via-cyan-200/16 to-transparent" />
      <div className="absolute right-[8%] top-[10%] h-[56%] w-px bg-gradient-to-b from-transparent via-violet-200/16 to-transparent" />

      {streamLines.map((line, index) => (
        <div
          key={`${line.top}-${index}`}
          className="pointer-events-none absolute left-1/2 h-px -translate-x-1/2 overflow-hidden rounded-full bg-cyan-200/10"
          style={{ top: line.top, width: line.width }}
        >
          <motion.span
            className="absolute inset-y-0 left-[-18%] w-[22%] bg-gradient-to-r from-transparent via-cyan-200/90 to-transparent blur-[1px]"
            animate={{ x: ["0%", "560%"] }}
            transition={{
              duration: 2.6,
              delay: line.delay,
              repeat: Number.POSITIVE_INFINITY,
              ease: "linear",
              repeatDelay: 0.3,
            }}
          />
        </div>
      ))}

      {transferArcs.map((arc, index) => (
        <div
          key={`${arc.left}-${arc.top}-${index}`}
          className="pointer-events-none absolute h-px overflow-hidden rounded-full bg-gradient-to-r from-transparent via-cyan-200/30 to-transparent"
          style={{ left: arc.left, top: arc.top, width: arc.width, rotate: arc.rotate }}
        >
          <motion.span
            className="absolute inset-y-0 left-[-24%] w-[24%] bg-gradient-to-r from-transparent via-white to-transparent blur-[1px]"
            animate={{ x: ["0%", "520%"] }}
            transition={{
              duration: 1.8,
              delay: arc.delay,
              repeat: Number.POSITIVE_INFINITY,
              repeatDelay: 0.2,
              ease: "linear",
            }}
          />
        </div>
      ))}

      {monitorPanels.map((panel, index) => (
        <motion.div
          key={`${panel.side}-${panel.top}-${index}`}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 + index * 0.08, duration: 0.6, ease: "easeOut" }}
          className={cn(
            "absolute hidden rounded-[1.2rem] border border-cyan-200/16 bg-[linear-gradient(180deg,rgba(13,18,35,0.9),rgba(7,10,20,0.82))] p-2 shadow-[0_0_0_1px_rgba(106,214,255,0.06),0_14px_40px_rgba(6,16,45,0.45)] lg:block",
            panel.side === "left" ? "left-[2%]" : "right-[2%]",
          )}
          style={{ top: panel.top, width: panel.width, rotate: panel.rotate, scale: panel.scale }}
        >
          <div className="rounded-[1rem] border border-white/8 bg-[linear-gradient(180deg,rgba(10,14,28,0.95),rgba(3,5,12,0.95))] p-3">
            <div className="mb-3 flex items-center justify-between text-[10px] uppercase tracking-[0.25em] text-white/42">
              <span>Node</span>
              <span>Live</span>
            </div>
            <div className="mb-3 h-12 rounded-[0.8rem] bg-[linear-gradient(180deg,rgba(60,106,255,0.18),rgba(12,20,48,0.4))]">
              <div className="flex h-full items-end gap-1 px-3 pb-3">
                {[35, 64, 48, 72, 58, 81].map((height) => (
                  <span key={height} className="w-2 rounded-full bg-cyan-200/70" style={{ height: `${height}%` }} />
                ))}
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {["18ms", "91%", "+4.3%"].map((value) => (
                <div key={value} className="rounded-[0.7rem] border border-white/8 bg-white/4 px-2 py-2 text-center text-[10px] text-white/58">
                  {value}
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      ))}

      {particleNodes.map((node, index) => (
        <motion.span
          key={`${node.left}-${node.top}-${index}`}
          className="absolute h-1.5 w-1.5 rounded-full bg-cyan-100 shadow-[0_0_18px_rgba(103,232,249,0.9)]"
          style={{ left: node.left, top: node.top }}
          animate={{ opacity: [0.2, 1, 0.2], scale: [1, 1.8, 1], y: [0, -10, 0] }}
          transition={{ duration: node.duration, delay: node.delay, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
        />
      ))}

      <div className="absolute bottom-0 left-0 right-0 h-[40%] bg-[linear-gradient(180deg,transparent,rgba(2,3,8,0.9)_36%,rgba(2,3,8,1)_100%)]" />
      <div className="absolute bottom-[10%] left-1/2 h-28 w-[70%] -translate-x-1/2 rounded-full bg-violet-500/16 blur-3xl" />
      <div className="absolute bottom-[8%] left-1/2 h-[11rem] w-[78%] -translate-x-1/2 rounded-[50%] border border-cyan-200/12 opacity-90" />
      <div className="absolute bottom-[5%] left-1/2 h-[13rem] w-[92%] -translate-x-1/2 rounded-[50%] border border-violet-300/10 opacity-50" />
      <div className="absolute bottom-[6%] left-1/2 h-[10rem] w-[60%] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(circle,rgba(103,232,249,0.12),transparent_60%)]" />

      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 28, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
        className={cn(
          "absolute left-1/2 top-[51%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-violet-200/16",
          isIntro ? "h-[24rem] w-[24rem] sm:h-[31rem] sm:w-[31rem]" : "h-[21rem] w-[21rem] sm:h-[27rem] sm:w-[27rem]",
        )}
      />
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 22, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
        className={cn(
          "absolute left-1/2 top-[51%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-200/12",
          isIntro ? "h-[28rem] w-[28rem] sm:h-[36rem] sm:w-[36rem]" : "h-[25rem] w-[25rem] sm:h-[32rem] sm:w-[32rem]",
        )}
      />
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 34, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
        className={cn(
          "absolute left-1/2 top-[51%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/8",
          isIntro ? "h-[33rem] w-[33rem] sm:h-[42rem] sm:w-[42rem]" : "h-[29rem] w-[29rem] sm:h-[37rem] sm:w-[37rem]",
        )}
      />

      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 30, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
        className={cn(
          "absolute left-1/2 top-[49%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/14 bg-[radial-gradient(circle_at_35%_30%,rgba(255,255,255,0.7),rgba(255,255,255,0.14)_18%,rgba(27,38,89,0.74)_40%,rgba(5,7,18,0.96)_74%)] shadow-[0_0_80px_rgba(124,58,237,0.5)]",
          isIntro ? "h-[18rem] w-[18rem] sm:h-[25rem] sm:w-[25rem]" : "h-[16rem] w-[16rem] sm:h-[22rem] sm:w-[22rem]",
        )}
      >
        <div className="absolute inset-[7%] rounded-full border border-cyan-100/12" />
        <div className="absolute inset-[18%] rounded-full border border-violet-200/10" />
        <div className="absolute inset-x-[18%] top-1/2 h-px -translate-y-1/2 bg-cyan-100/16" />
        <div className="absolute left-1/2 top-[18%] h-[64%] w-px -translate-x-1/2 bg-violet-100/12" />
        <div className="absolute left-[22%] top-[23%] h-[50%] w-[56%] rounded-full border border-white/12" />
        <div className="absolute left-[8%] top-[42%] h-px w-[84%] bg-white/10" />
      </motion.div>

      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 42, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
        className={cn(
          "absolute left-1/2 top-[49%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-100/14 [clip-path:polygon(50%_0%,64%_12%,82%_18%,100%_50%,84%_78%,62%_90%,50%_100%,38%_90%,16%_78%,0%_50%,18%_18%,36%_12%)]",
          isIntro ? "h-[22rem] w-[22rem] sm:h-[30rem] sm:w-[30rem]" : "h-[19rem] w-[19rem] sm:h-[26rem] sm:w-[26rem]",
        )}
      />

      <motion.div
        animate={{ opacity: [0.3, 0.9, 0.3], scale: [0.94, 1.04, 0.94] }}
        transition={{ duration: 4.4, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
        className={cn(
          "absolute left-1/2 top-[49%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-500/10 blur-3xl",
          isIntro ? "h-[28rem] w-[28rem] sm:h-[34rem] sm:w-[34rem]" : "h-[24rem] w-[24rem] sm:h-[29rem] sm:w-[29rem]",
        )}
      />

      <div className="absolute bottom-[11%] left-1/2 h-[5.6rem] w-[15rem] -translate-x-1/2 rounded-[1.6rem] border border-white/10 bg-[linear-gradient(180deg,rgba(20,28,58,0.94),rgba(5,8,18,0.98))] shadow-[0_0_28px_rgba(83,116,255,0.28)] sm:w-[18rem]">
        <div className="absolute inset-x-5 top-4 h-2 rounded-full bg-gradient-to-r from-cyan-300/0 via-cyan-200/90 to-cyan-300/0" />
        <div className="absolute inset-x-8 bottom-5 h-7 rounded-full border border-violet-300/12 bg-violet-300/6" />
      </div>
      <div className="absolute bottom-[13%] left-[17%] hidden h-[12%] w-px bg-gradient-to-b from-cyan-200/0 via-cyan-200/28 to-cyan-200/0 lg:block" />
      <div className="absolute bottom-[13%] right-[17%] hidden h-[12%] w-px bg-gradient-to-b from-violet-200/0 via-violet-200/28 to-violet-200/0 lg:block" />
      <div className="absolute bottom-[16%] left-1/2 h-16 w-6 -translate-x-1/2 rounded-full bg-gradient-to-b from-cyan-200/40 to-violet-300/30 blur-[1px]" />
      <div className="absolute bottom-[5%] left-1/2 h-[8rem] w-[84%] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(circle,rgba(41,196,255,0.18),transparent_60%)]" />
      <div className="absolute bottom-[14%] left-[12%] hidden h-px w-[22%] bg-gradient-to-r from-cyan-300/0 via-cyan-200/60 to-transparent lg:block" />
      <div className="absolute bottom-[14%] right-[12%] hidden h-px w-[22%] bg-gradient-to-l from-cyan-300/0 via-cyan-200/60 to-transparent lg:block" />
    </div>
  );
}
