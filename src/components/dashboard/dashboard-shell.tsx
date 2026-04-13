"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Bot,
  BrainCircuit,
  ChartColumn,
  CircleDollarSign,
  CreditCard,
  Landmark,
  LayoutDashboard,
  PiggyBank,
  Settings,
  Sparkles,
  Target,
} from "lucide-react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { DigiWorldLogo } from "@/components/brand/logo";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import {
  aiInsights,
  budgetData,
  cashflowData,
  investmentWatchlist,
  savingsGoals,
  spendingBreakdown,
  summaryStats,
  transactions,
} from "@/data/mock-data";
import { cn } from "@/lib/utils";

const sidebarItems = [
  { label: "Overview", icon: LayoutDashboard, active: true },
  { label: "Cash Flow", icon: CircleDollarSign, active: false },
  { label: "Transactions", icon: CreditCard, active: false },
  { label: "Budgets", icon: ChartColumn, active: false },
  { label: "Savings", icon: PiggyBank, active: false },
  { label: "Treasury", icon: Landmark, active: false },
  { label: "AI Copilot", icon: BrainCircuit, active: false },
  { label: "Settings", icon: Settings, active: false },
] as const;

const chartColors = ["#c084fc", "#8b5cf6", "#6d28d9", "#ddd6fe"];
const expenseVelocity = [
  { month: "Jan", value: 62 },
  { month: "Feb", value: 58 },
  { month: "Mar", value: 64 },
  { month: "Apr", value: 56 },
  { month: "May", value: 60 },
  { month: "Jun", value: 54 },
];

export function DashboardShell() {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    // Recharts measures containers client-side, so we defer chart rendering until after hydration.
    const timeoutId = window.setTimeout(() => setIsMounted(true), 0);

    return () => window.clearTimeout(timeoutId);
  }, []);

  return (
    <main className="min-h-screen px-4 py-4 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-[1600px] gap-4 xl:grid-cols-[280px_minmax(0,1fr)]">
        <aside className="glass-panel flex flex-col rounded-[32px] p-5 xl:sticky xl:top-4 xl:h-[calc(100vh-2rem)]">
          <div className="mb-8 flex items-center justify-between">
            <Link href="/" aria-label="Return to DigiWorld home">
              <DigiWorldLogo />
            </Link>
            <Badge variant="accent" className="hidden xl:inline-flex">
              Black
            </Badge>
          </div>
          <div className="mb-6 rounded-[28px] border border-violet-300/16 bg-[linear-gradient(180deg,rgba(92,49,170,0.38),rgba(9,7,19,0.4))] p-5">
            <p className="text-sm text-white/60">Portfolio Balance</p>
            <p className="mt-3 font-display text-4xl text-white">$284,500</p>
            <div className="mt-4 flex items-center gap-2 text-sm text-emerald-300">
              <ArrowUpRight className="h-4 w-4" />
              <span>+18.2% this quarter</span>
            </div>
          </div>
          <nav className="grid gap-2">
            {sidebarItems.map((item) => (
              <button
                key={item.label}
                className={cn(
                  "flex items-center gap-3 rounded-2xl px-4 py-3 text-left text-sm text-white/62 hover:bg-white/7 hover:text-white",
                  item.active && "bg-white/10 text-white",
                )}
              >
                <item.icon className="h-4 w-4" />
                <span>{item.label}</span>
              </button>
            ))}
          </nav>
          <div className="mt-auto rounded-[28px] border border-white/8 bg-white/5 p-5">
            <p className="text-sm text-white/48">Need a quick reset?</p>
            <p className="mt-2 text-lg leading-7 text-white">Return to the public experience or share the premium overview with stakeholders.</p>
            <Button asChild variant="secondary" className="mt-4 w-full">
              <Link href="/">View Landing Page</Link>
            </Button>
          </div>
        </aside>

        <section className="min-w-0 space-y-4">
          <div className="glass-panel flex flex-col gap-5 rounded-[32px] p-5 md:flex-row md:items-center md:justify-between">
            <div>
              <Badge className="mb-4 w-fit">AI Finance Workspace</Badge>
              <h1 className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">Good evening, Bashirul.</h1>
              <p className="mt-3 max-w-2xl text-white/60">Your cash position remains strong, runway is extending, and DigiWorld AI sees room to increase marketing efficiency without slowing growth.</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button variant="secondary">
                <Sparkles className="h-4 w-4" />
                Generate report
              </Button>
              <Button>
                <Bot className="h-4 w-4" />
                Ask AI Copilot
              </Button>
            </div>
          </div>

          <div className="grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
            <Card className="surface-highlight rounded-[32px]">
              <CardHeader className="pb-4">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <CardTitle className="text-2xl sm:text-3xl">Liquidity posture</CardTitle>
                    <CardDescription>Operating liquidity, reserve resilience, and expected runway for the next quarter.</CardDescription>
                  </div>
                  <Badge variant="success">Strong position</Badge>
                </div>
              </CardHeader>
              <CardContent className="grid gap-4 md:grid-cols-3">
                {[
                  ["Liquid cash", "$124,840", "+6.3%"],
                  ["Reserve runway", "11.4 mo", "+1.2 mo"],
                  ["Investment exposure", "$49,760", "+9.8%"],
                ].map(([label, value, delta]) => (
                  <div key={label} className="rounded-[24px] border border-white/8 bg-black/20 p-5">
                    <p className="text-sm text-white/42">{label}</p>
                    <p className="mt-3 font-display text-3xl text-white">{value}</p>
                    <p className="mt-2 text-sm text-emerald-300">{delta}</p>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="rounded-[32px]">
              <CardHeader className="pb-4">
                <CardTitle>Automated report status</CardTitle>
                <CardDescription>Your next executive finance brief is being prepared with updated budget and runway context.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="rounded-[24px] border border-white/8 bg-white/4 p-5">
                  <div className="mb-3 flex items-center justify-between text-sm text-white/62">
                    <span>Report generation progress</span>
                    <span>78%</span>
                  </div>
                  <Progress value={78} className="h-2.5" />
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-[22px] border border-white/8 bg-white/4 p-4">
                    <p className="text-sm text-white/42">Next refresh</p>
                    <p className="mt-2 font-display text-2xl text-white">08:30 AM</p>
                  </div>
                  <div className="rounded-[22px] border border-white/8 bg-white/4 p-4">
                    <p className="text-sm text-white/42">Included modules</p>
                    <p className="mt-2 text-sm leading-6 text-white/72">Budgets, treasury, savings, investments</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-4 md:grid-cols-2 2xl:grid-cols-4">
            {summaryStats.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: index * 0.06 }}
              >
                <Card className="surface-highlight rounded-[28px]">
                  <CardHeader>
                    <CardDescription>{item.title}</CardDescription>
                    <div className="flex items-end justify-between gap-4">
                      <CardTitle className="text-3xl">{item.value}</CardTitle>
                      <Badge variant="success">{item.change}</Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-white/52">{item.detail}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <div className="grid gap-4 2xl:grid-cols-[1.35fr_0.65fr]">
            <Card className="rounded-[32px]">
              <CardHeader className="flex flex-row items-center justify-between gap-4">
                <div>
                  <CardTitle>Cash flow performance</CardTitle>
                  <CardDescription>Income, expenses, and retained savings over the last 6 months.</CardDescription>
                </div>
                <Badge variant="accent">Updated live</Badge>
              </CardHeader>
              <CardContent className="h-[320px] min-w-0">
                {isMounted ? (
                  <div className="chart-shell h-full p-3 sm:p-4">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={cashflowData} margin={{ left: -20, right: 8, top: 8 }}>
                      <defs>
                        <linearGradient id="incomeFill" x1="0" x2="0" y1="0" y2="1">
                          <stop offset="0%" stopColor="#c084fc" stopOpacity={0.65} />
                          <stop offset="100%" stopColor="#c084fc" stopOpacity={0.02} />
                        </linearGradient>
                        <linearGradient id="savingsFill" x1="0" x2="0" y1="0" y2="1">
                          <stop offset="0%" stopColor="#60a5fa" stopOpacity={0.45} />
                          <stop offset="100%" stopColor="#60a5fa" stopOpacity={0.02} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid stroke="rgba(255,255,255,0.08)" vertical={false} />
                      <XAxis dataKey="month" tickLine={false} axisLine={false} tick={{ fill: "rgba(255,255,255,0.55)", fontSize: 12 }} />
                      <YAxis tickLine={false} axisLine={false} tick={{ fill: "rgba(255,255,255,0.55)", fontSize: 12 }} />
                      <Tooltip
                        contentStyle={{
                          background: "rgba(11, 8, 24, 0.92)",
                          border: "1px solid rgba(190, 144, 255, 0.18)",
                          borderRadius: "18px",
                          color: "#fff",
                        }}
                      />
                      <Area type="monotone" dataKey="income" stroke="#d8b4fe" strokeWidth={3} fill="url(#incomeFill)" />
                      <Area type="monotone" dataKey="savings" stroke="#7dd3fc" strokeWidth={2} fill="url(#savingsFill)" />
                      <Area type="monotone" dataKey="expenses" stroke="#f9a8d4" strokeWidth={2} fill="transparent" />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                ) : (
                  <div className="h-full rounded-[28px] border border-white/8 bg-white/4" />
                )}
              </CardContent>
            </Card>

            <Card className="rounded-[32px]">
              <CardHeader>
                <CardTitle>Spend mix</CardTitle>
                <CardDescription>Operating allocation across core categories this cycle.</CardDescription>
              </CardHeader>
              <CardContent className="h-[320px] min-w-0">
                {isMounted ? (
                  <div className="chart-shell flex h-full items-center justify-center p-3">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie data={spendingBreakdown} dataKey="value" innerRadius={74} outerRadius={104} paddingAngle={6}>
                          {spendingBreakdown.map((entry, index) => (
                            <Cell key={entry.name} fill={chartColors[index % chartColors.length]} />
                          ))}
                        </Pie>
                        <Tooltip
                          contentStyle={{
                            background: "rgba(11, 8, 24, 0.92)",
                            border: "1px solid rgba(190, 144, 255, 0.18)",
                            borderRadius: "18px",
                            color: "#fff",
                          }}
                        />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                ) : (
                  <div className="h-full rounded-[28px] border border-white/8 bg-white/4" />
                )}
                <div className="grid gap-3 pt-4 text-sm text-white/68">
                  {spendingBreakdown.map((item, index) => (
                    <div key={item.name} className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: chartColors[index % chartColors.length] }} />
                        <span>{item.name}</span>
                      </div>
                      <span>{item.value}%</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-4 xl:grid-cols-[1fr_0.9fr] 2xl:grid-cols-[1.1fr_0.9fr_0.8fr]">
            <Card className="rounded-[32px]">
              <CardHeader>
                <CardTitle>Recent transactions</CardTitle>
                <CardDescription>High-signal money movement across your operating accounts.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {transactions.map((transaction) => (
                  <div
                    key={`${transaction.name}-${transaction.date}`}
                    className="surface-highlight flex flex-col gap-3 rounded-[24px] border border-white/8 p-4 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div>
                      <p className="font-medium text-white">{transaction.name}</p>
                      <p className="mt-1 text-sm text-white/46">
                        {transaction.type} • {transaction.date}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-3">
                      <Badge variant={transaction.type === "Incoming" ? "success" : "default"}>{transaction.status}</Badge>
                      <span className={cn("font-display text-lg", transaction.amount.startsWith("+") ? "text-emerald-300" : "text-white")}>
                        {transaction.amount}
                      </span>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="rounded-[32px]">
              <CardHeader>
                <CardTitle>Budget pacing</CardTitle>
                <CardDescription>Keep each operating bucket controlled and forecastable.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-5">
                {budgetData.map((budget) => (
                  <div key={budget.category}>
                    <div className="mb-2 flex items-center justify-between gap-4">
                      <div>
                        <p className="text-sm text-white">{budget.category}</p>
                        <p className="text-xs text-white/44">
                          {budget.spent} of {budget.limit}
                        </p>
                      </div>
                      <span className="text-sm text-white/72">{budget.progress}%</span>
                    </div>
                    <Progress value={budget.progress} />
                  </div>
                ))}
                <div className="rounded-[24px] border border-violet-300/16 bg-violet-400/8 p-4 text-sm leading-7 text-white/68">
                  Marketing and tools remain inside target, but campaign velocity is rising faster than payroll growth. Consider moving 6% into lifecycle retention.
                </div>
              </CardContent>
            </Card>

            <div className="grid gap-4">
              <Card className="rounded-[32px]">
                <CardHeader>
                  <CardTitle>Savings goals</CardTitle>
                  <CardDescription>Strategic reserves progressing ahead of plan.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-5">
                  {savingsGoals.map((goal) => (
                    <div key={goal.title}>
                      <div className="mb-2 flex items-center justify-between gap-4">
                        <div>
                          <p className="text-sm text-white">{goal.title}</p>
                          <p className="text-xs text-white/44">{goal.amount}</p>
                        </div>
                        <Target className="h-4 w-4 text-violet-200" />
                      </div>
                      <Progress value={goal.progress} />
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card className="rounded-[32px]">
                <CardHeader>
                  <CardTitle>Investment watchlist</CardTitle>
                  <CardDescription>Key market positions and assets worth tracking this week.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  {investmentWatchlist.map((asset) => (
                    <div
                      key={asset.symbol}
                      className="surface-highlight flex items-center justify-between rounded-[22px] border border-white/8 px-4 py-3"
                    >
                      <div>
                        <p className="font-medium text-white">{asset.symbol}</p>
                        <p className="text-xs text-white/42">{asset.name}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-white">{asset.price}</p>
                        <p className={cn("text-xs", asset.positive ? "text-emerald-300" : "text-rose-300")}>
                          {asset.change}
                        </p>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card className="rounded-[32px]">
                <CardHeader>
                  <CardTitle>Expense velocity</CardTitle>
                  <CardDescription>Month-over-month category momentum.</CardDescription>
                </CardHeader>
                <CardContent className="h-[220px] min-w-0">
                  {isMounted ? (
                    <div className="chart-shell h-full p-3 sm:p-4">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={expenseVelocity} margin={{ left: -20, right: 4, top: 4 }}>
                          <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
                          <XAxis dataKey="month" tickLine={false} axisLine={false} tick={{ fill: "rgba(255,255,255,0.55)", fontSize: 12 }} />
                          <YAxis tickLine={false} axisLine={false} tick={{ fill: "rgba(255,255,255,0.55)", fontSize: 12 }} />
                          <Tooltip
                            contentStyle={{
                              background: "rgba(11, 8, 24, 0.92)",
                              border: "1px solid rgba(190, 144, 255, 0.18)",
                              borderRadius: "18px",
                              color: "#fff",
                            }}
                          />
                          <Bar dataKey="value" radius={[10, 10, 0, 0]} fill="url(#barGradient)" />
                          <defs>
                            <linearGradient id="barGradient" x1="0" x2="0" y1="0" y2="1">
                              <stop offset="0%" stopColor="#ddd6fe" />
                              <stop offset="100%" stopColor="#7c3aed" />
                            </linearGradient>
                          </defs>
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  ) : (
                    <div className="h-full rounded-[28px] border border-white/8 bg-white/4" />
                  )}
                </CardContent>
              </Card>
            </div>
          </div>

          <Card className="rounded-[32px]">
            <CardHeader className="flex flex-row items-center justify-between gap-4">
              <div>
                <CardTitle>AI insights</CardTitle>
                <CardDescription>Strategic observations generated from your recent activity and targets.</CardDescription>
              </div>
              <Badge variant="accent">DigiWorld GPT</Badge>
            </CardHeader>
            <CardContent className="grid gap-4 lg:grid-cols-3">
              {aiInsights.map((insight) => (
                <div key={insight.title} className="surface-highlight rounded-[28px] border border-white/8 p-5">
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-violet-400/12">
                    <Sparkles className="h-5 w-5 text-violet-100" />
                  </div>
                  <h3 className="font-display text-xl text-white">{insight.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-white/62">{insight.body}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </section>
      </div>
    </main>
  );
}
