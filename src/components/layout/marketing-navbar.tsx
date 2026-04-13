"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { DigiWorldLogo } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/features", label: "Features" },
  { href: "/pricing", label: "Pricing" },
  { href: "/dashboard", label: "Dashboard" },
];

export function MarketingNavbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-6 z-30">
      <div className="glass-panel mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 rounded-[28px] px-4 py-3 sm:px-5">
        <Link href="/" aria-label="DigiWorld home">
          <DigiWorldLogo />
        </Link>
        <nav className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "text-sm text-white/62 transition-colors hover:text-white",
                pathname === item.href && "text-white",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-2 sm:gap-3">
          <Button asChild variant="ghost" className="hidden sm:inline-flex">
            <Link href="/login">Log in</Link>
          </Button>
          <Button asChild className="min-w-[126px]">
            <Link href="/signup">Start free</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
