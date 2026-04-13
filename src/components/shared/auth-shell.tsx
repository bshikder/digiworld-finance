import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { DigiWorldLogo } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

interface AuthShellProps {
  title: string;
  description: string;
  actionLabel: string;
  alternateLabel: string;
  alternateHref: string;
}

export function AuthShell({
  title,
  description,
  actionLabel,
  alternateLabel,
  alternateHref,
}: AuthShellProps) {
  return (
    <main className="min-h-screen px-6 py-6 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex items-center justify-between">
          <Link href="/">
            <DigiWorldLogo />
          </Link>
          <Button asChild variant="ghost">
            <Link href={alternateHref}>{alternateLabel}</Link>
          </Button>
        </div>
        <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <Card className="rounded-[36px] p-2">
            <div className="rounded-[30px] border border-white/8 bg-[linear-gradient(145deg,rgba(54,30,112,0.65),rgba(9,7,19,0.8))] p-10">
              <p className="text-sm uppercase tracking-[0.35em] text-white/42">DigiWorld Access</p>
              <h1 className="mt-5 font-display text-5xl font-semibold text-white">Finance intelligence with premium polish.</h1>
              <p className="mt-5 max-w-xl text-lg leading-8 text-white/62">
                Secure accounts, live financial visibility, AI-generated recommendations, and executive-grade reporting in one refined workspace.
              </p>
              <div className="mt-10 grid gap-4 sm:grid-cols-3">
                {[
                  ["$284k", "Tracked net worth"],
                  ["31%", "Savings rate"],
                  ["92", "AI confidence score"],
                ].map(([value, label]) => (
                  <div key={label} className="rounded-[26px] border border-white/8 bg-white/6 p-5">
                    <p className="font-display text-3xl text-white">{value}</p>
                    <p className="mt-2 text-sm text-white/48">{label}</p>
                  </div>
                ))}
              </div>
            </div>
          </Card>

          <Card className="rounded-[36px]">
            <CardHeader>
              <CardTitle className="text-3xl">{title}</CardTitle>
              <CardDescription>{description}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Input placeholder="Email address" type="email" />
              <Input placeholder="Password" type="password" />
              <Input placeholder="Workspace name" />
              <Button className="w-full">
                {actionLabel}
                <ArrowRight className="h-4 w-4" />
              </Button>
              <p className="text-center text-sm text-white/46">
                By continuing, you agree to DigiWorld&apos;s secure platform terms and privacy standards.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  );
}
