"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-semibold transition-all duration-300 disabled:pointer-events-none disabled:opacity-50 outline-none focus-visible:ring-2 focus-visible:ring-purple-300/60",
  {
    variants: {
      variant: {
        default:
          "bg-gradient-to-r from-violet-300 via-fuchsia-300 to-violet-500 px-5 py-3 text-slate-950 shadow-[0_16px_48px_rgba(157,92,255,0.38)] hover:-translate-y-0.5 hover:shadow-[0_22px_60px_rgba(157,92,255,0.48)]",
        secondary:
          "border border-white/10 bg-white/6 px-5 py-3 text-white backdrop-blur-xl hover:-translate-y-0.5 hover:bg-white/10",
        ghost: "px-4 py-2 text-zinc-200 hover:bg-white/8 hover:text-white",
      },
      size: {
        default: "h-11",
        lg: "h-12 px-6 text-base",
        sm: "h-9 px-4 text-xs",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";

    return (
      <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />
    );
  },
);

Button.displayName = "Button";

export { Button, buttonVariants };
