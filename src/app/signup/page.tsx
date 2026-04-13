import { AuthShell } from "@/components/shared/auth-shell";

export default function SignupPage() {
  return (
    <AuthShell
      title="Create your DigiWorld workspace"
      description="Start with a polished financial command center built for balances, reporting, savings, and strategic insights."
      actionLabel="Create account"
      alternateLabel="Log in"
      alternateHref="/login"
    />
  );
}
