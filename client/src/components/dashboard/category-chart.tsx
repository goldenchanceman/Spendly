"use client";

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { Transaction } from "@/types/transaction";

const colors = ["#e6a21a", "#e65e62", "#20a6c8", "#8055d9", "#a45bd1", "#df5a9d", "#16a37c"];

export function CategoryChart({ transactions }: { transactions: Transaction[] }) {
  const expenses = transactions.filter(t => t.type === "EXPENSE");
  const grouped = expenses.reduce<Record<string, number>>((acc, t) => { acc[t.category] = (acc[t.category] || 0) + t.amount; return acc; }, {});
  const data = Object.entries(grouped).map(([name, value]) => ({ name, value }));
  return <section className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-sm">
    <h2 className="font-semibold text-slate-800">Spend by category</h2><p className="mt-1 text-xs text-slate-400">Expense distribution</p>
    {data.length ? <>
      <div className="h-[220px]"><ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={data} dataKey="value" nameKey="name" innerRadius={58} outerRadius={91} paddingAngle={3}>{data.map((entry, i) => <Cell key={entry.name} fill={colors[i % colors.length]}/>)}</Pie><Tooltip formatter={(v) => `$${Number(v).toFixed(2)}`}/></PieChart></ResponsiveContainer></div>
      <div className="flex flex-wrap justify-center gap-x-3 gap-y-2">{data.map((item, i) => <span key={item.name} className="inline-flex items-center gap-1.5 text-[11px] text-slate-500"><i className="size-2 rounded-full" style={{ backgroundColor: colors[i % colors.length] }}/>{item.name}</span>)}</div>
    </> : <div className="grid h-[260px] place-items-center text-sm text-slate-400">No expense data yet</div>}
  </section>;
}
