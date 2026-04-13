import * as React from "react";
import { cn } from "@/lib/utils";

const Input = React.forwardRef<HTMLInputElement, React.ComponentProps<"input">>(
  ({ className, ...props }, ref) => (
    <input
      ref={ref}
      className={cn(
        "flex h-12 w-full rounded-2xl border border-white/10 bg-white/6 px-4 py-3 text-sm text-white outline-none placeholder:text-white/34 focus-visible:ring-2 focus-visible:ring-violet-300/40",
        className,
      )}
      {...props}
    />
  ),
);

Input.displayName = "Input";

export { Input };
