import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dashboard | DigiWorld",
  description:
    "Review balances, transactions, budgets, savings, investments, and AI insights from the DigiWorld dashboard.",
};

export default function DashboardLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
