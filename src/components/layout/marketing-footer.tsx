import Link from "next/link";
import { DigiWorldLogo } from "@/components/brand/logo";

export function MarketingFooter() {
  return (
    <footer className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-5 px-6 py-10 text-sm text-white/44 sm:px-8 lg:flex-row lg:px-10">
      <DigiWorldLogo />
      <div className="flex flex-wrap gap-6">
        <Link href="/features">Features</Link>
        <Link href="/pricing">Pricing</Link>
        <Link href="/login">Login</Link>
        <Link href="/signup">Signup</Link>
        <Link href="/dashboard">Dashboard</Link>
      </div>
    </footer>
  );
}
