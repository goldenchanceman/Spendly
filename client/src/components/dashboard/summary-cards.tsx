import { ArrowDownRight, ArrowUpRight, CreditCard, TrendingDown, TrendingUp, Wallet } from "lucide-react";
import { formatCurrency } from "@/lib/mock-data";

type Summary = { income: number; expenses: number; balance: number; count: number };

export function SummaryCards({ summary }: { summary: Summary }) {
  const cards = [
    { title: "Income", value: summary.income, note: "Money received", icon: TrendingUp, change: ArrowUpRight, tone: "green" },
    { title: "Expenses", value: summary.expenses, note: "Money spent", icon: TrendingDown, change: ArrowDownRight, tone: "red" },
    { title: "Net balance", value: summary.balance, note: "Income minus expenses", icon: Wallet, change: CreditCard, tone: "green" },
  ];
  return <section aria-label="Financial summary" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
    {cards.map(card => <article key={card.title} className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)]">
      <div className="flex items-center justify-between"><p className="text-sm font-medium text-slate-500">{card.title}</p><span className={`grid size-10 place-items-center rounded-lg ${card.tone === "red" ? "bg-rose-50 text-rose-600" : "bg-emerald-50 text-emerald-600"}`}><card.icon size={20}/></span></div>
      <p className={`mt-3 text-[27px] font-bold tracking-tight ${card.tone === "red" ? "text-rose-600" : "text-emerald-700"}`}>{formatCurrency(card.value)}</p>
      <p className="mt-1 text-xs text-slate-400">{card.note}</p>
    </article>)}
    <article className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)]">
      <div className="flex items-center justify-between"><p className="text-sm font-medium text-slate-500">Transactions</p><span className="grid size-10 place-items-center rounded-lg bg-sky-50 text-sky-600"><CreditCard size={20}/></span></div>
      <p className="mt-3 text-[27px] font-bold tracking-tight text-slate-800">{summary.count}</p><p className="mt-1 text-xs text-slate-400">All transactions</p>
    </article>
  </section>;
}
