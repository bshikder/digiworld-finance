import type {
  AccountItem,
  AllocationPoint,
  BudgetItem,
  CashflowPoint,
  FeatureCard,
  InsightItem,
  InvestmentAsset,
  PricingPlan,
  SavingsGoal,
  SummaryStat,
  TransactionItem,
} from "@/types/finance";

export const summaryStats: SummaryStat[] = [
  { title: "Net Worth", value: "$284,500", change: "+12.4%", tone: "positive", detail: "vs last 30 days" },
  { title: "Monthly Cash Flow", value: "$18,940", change: "+8.1%", tone: "positive", detail: "income minus expenses" },
  { title: "Burn Rate", value: "$7,260", change: "-4.2%", tone: "positive", detail: "operating spend" },
  { title: "Savings Ratio", value: "31%", change: "+5.7%", tone: "positive", detail: "toward annual goal" },
];

export const accounts: AccountItem[] = [
  { name: "Operating Account", balance: "$124,840", type: "Primary checking" },
  { name: "Reserve Vault", balance: "$82,100", type: "High-yield savings" },
  { name: "Growth Capital", balance: "$49,760", type: "Brokerage" },
];

export const cashflowData: CashflowPoint[] = [
  { month: "Jan", income: 21400, expenses: 14200, savings: 7200 },
  { month: "Feb", income: 23900, expenses: 15600, savings: 8300 },
  { month: "Mar", income: 24800, expenses: 16150, savings: 8650 },
  { month: "Apr", income: 25200, expenses: 15900, savings: 9300 },
  { month: "May", income: 26800, expenses: 17100, savings: 9700 },
  { month: "Jun", income: 28250, expenses: 17580, savings: 10670 },
];

export const spendingBreakdown: AllocationPoint[] = [
  { name: "Product", value: 34 },
  { name: "Marketing", value: 22 },
  { name: "Ops", value: 18 },
  { name: "Payroll", value: 26 },
];

export const budgetData: BudgetItem[] = [
  { category: "Team Operations", spent: "$3,420", limit: "$4,000", progress: 86 },
  { category: "Growth Marketing", spent: "$5,280", limit: "$6,500", progress: 81 },
  { category: "Product & Tools", spent: "$2,940", limit: "$3,800", progress: 77 },
  { category: "Travel & Events", spent: "$1,480", limit: "$2,100", progress: 70 },
];

export const transactions: TransactionItem[] = [
  { name: "Stripe Payout", amount: "+$12,480.00", type: "Incoming", date: "Apr 11", status: "Settled" },
  { name: "AWS Infrastructure", amount: "-$1,240.14", type: "Expense", date: "Apr 10", status: "Processed" },
  { name: "Figma Enterprise", amount: "-$184.00", type: "Expense", date: "Apr 9", status: "Active" },
  { name: "Client Advisory Retainer", amount: "+$4,900.00", type: "Incoming", date: "Apr 8", status: "Settled" },
  { name: "Meta Ads", amount: "-$960.50", type: "Expense", date: "Apr 8", status: "Processed" },
];

export const savingsGoals: SavingsGoal[] = [
  { title: "Runway Reserve", amount: "$82,000 / $100,000", progress: 82 },
  { title: "Expansion Fund", amount: "$29,500 / $40,000", progress: 74 },
  { title: "Tax Vault", amount: "$18,600 / $22,000", progress: 85 },
];

export const aiInsights: InsightItem[] = [
  {
    title: "Cash flow acceleration",
    body: "Collections improved 14% this month. Keeping your current invoice cadence could unlock an extra $22k in annual liquidity.",
  },
  {
    title: "Budget anomaly",
    body: "Growth marketing spend is pacing 9% faster than plan. Shift 6% into lifecycle campaigns to improve efficiency.",
  },
  {
    title: "Savings optimization",
    body: "At your current surplus, DigiWorld AI projects your runway reserve will be fully funded 6 weeks ahead of target.",
  },
];

export const featureCards: FeatureCard[] = [
  {
    title: "AI-Powered Financial Clarity",
    description: "Surface trends, anomalies, and strategic recommendations with a finance copilot trained around performance signals.",
  },
  {
    title: "Real-Time Cash Intelligence",
    description: "Track income, burn, savings, and runway across one polished dashboard built for founders and high-performing teams.",
  },
  {
    title: "Premium Collaboration Layers",
    description: "Share insights, align budgets, and move faster with elegant workflows designed for finance-forward decision making.",
  },
];

export const pricingPlans: PricingPlan[] = [
  {
    name: "Core",
    priceMonthly: "$29",
    priceYearly: "$24",
    description: "For operators who want modern money visibility.",
    features: ["Unified dashboard", "Smart budgeting", "Savings goals", "Weekly AI briefs"],
  },
  {
    name: "Scale",
    priceMonthly: "$99",
    priceYearly: "$79",
    description: "For growing teams that need deeper forecasting and controls.",
    features: ["Everything in Core", "Advanced analytics", "Scenario planning", "Priority support"],
    featured: true,
  },
  {
    name: "Black",
    priceMonthly: "Custom",
    priceYearly: "Custom",
    description: "For premium finance operations with bespoke workflows.",
    features: ["White-glove onboarding", "Custom automations", "Dedicated strategist", "Private environments"],
  },
];

export const investmentWatchlist: InvestmentAsset[] = [
  { symbol: "NVDA", name: "NVIDIA", price: "$934.12", change: "+4.8%", positive: true },
  { symbol: "MSFT", name: "Microsoft", price: "$428.40", change: "+1.6%", positive: true },
  { symbol: "BTC", name: "Bitcoin", price: "$72,880", change: "+3.1%", positive: true },
  { symbol: "ETH", name: "Ethereum", price: "$3,640", change: "-0.8%", positive: false },
  { symbol: "QQQ", name: "Invesco QQQ", price: "$442.08", change: "+0.9%", positive: true },
];
