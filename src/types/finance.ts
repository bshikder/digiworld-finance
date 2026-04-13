export interface SummaryStat {
  title: string;
  value: string;
  change: string;
  tone: "positive" | "neutral" | "warning";
  detail: string;
}

export interface CashflowPoint {
  month: string;
  income: number;
  expenses: number;
  savings: number;
}

export interface AllocationPoint {
  name: string;
  value: number;
}

export interface BudgetItem {
  category: string;
  spent: string;
  limit: string;
  progress: number;
}

export interface TransactionItem {
  name: string;
  amount: string;
  type: "Incoming" | "Expense";
  date: string;
  status: string;
}

export interface SavingsGoal {
  title: string;
  amount: string;
  progress: number;
}

export interface InsightItem {
  title: string;
  body: string;
}

export interface FeatureCard {
  title: string;
  description: string;
}

export interface PricingPlan {
  name: string;
  priceMonthly: string;
  priceYearly: string;
  description: string;
  features: string[];
  featured?: boolean;
}

export interface InvestmentAsset {
  symbol: string;
  name: string;
  price: string;
  change: string;
  positive: boolean;
}

export interface AccountItem {
  name: string;
  balance: string;
  type: string;
}
