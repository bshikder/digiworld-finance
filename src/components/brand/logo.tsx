import { cn } from "@/lib/utils";

export function DigiWorldLogo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-white via-violet-200 to-violet-600 text-slate-950 shadow-[0_12px_30px_rgba(157,92,255,0.4)]">
        <span className="font-display text-lg font-bold">D</span>
      </div>
      <div>
        <p className="font-display text-base font-semibold tracking-[0.22em] text-white">DIGIWORLD</p>
        <p className="text-xs tracking-[0.3em] text-white/45 uppercase">Luxury Finance OS</p>
      </div>
    </div>
  );
}
