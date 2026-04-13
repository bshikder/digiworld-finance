import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sign Up | DigiWorld",
  description:
    "Create a DigiWorld workspace to explore balances, budgets, reports, savings, and investments in one refined platform.",
};

export default function SignupLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
