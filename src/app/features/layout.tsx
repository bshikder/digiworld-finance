import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Features | DigiWorld",
  description:
    "Explore DigiWorld features for balances, budgets, savings goals, analytics, reporting, and AI-powered financial insights.",
};

export default function FeaturesLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
