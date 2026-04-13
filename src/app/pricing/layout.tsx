import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pricing | DigiWorld",
  description:
    "View DigiWorld pricing for premium personal finance and modern team finance workflows.",
};

export default function PricingLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
