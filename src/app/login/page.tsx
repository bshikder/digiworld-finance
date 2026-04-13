import { AuthShell } from "@/components/shared/auth-shell";

export default function LoginPage() {
  return (
    <AuthShell
      title="Welcome back"
      description="Log into DigiWorld to review balances, budgets, and AI-generated financial signals."
      actionLabel="Log in to DigiWorld"
      alternateLabel="Create account"
      alternateHref="/signup"
    />
  );
}
