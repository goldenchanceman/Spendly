"use client";

import { CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const data = [
  { day: "May 1", income: 0, expense: 45 }, { day: "May 2", income: 0, expense: 80 },
  { day: "May 3", income: 0, expense: 30 }, { day: "May 4", income: 850, expense: 65 },
  { day: "May 5", income: 0, expense: 110 }, { day: "May 6", income: 0, expense: 40 },
  { day: "May 7", income: 0, expense: 90 }, { day: "May 8", income: 0, expense: 55 },
  { day: "May 9", income: 0, expense: 75 }, { day: "May 10", income: 4200, expense: 120 },
  { day: "May 11", income: 0, expense: 35 }, { day: "May 12", income: 0, expense: 60 },
];

export function IncomeExpenseChart() {
  return <section className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-sm">
    <div className="mb-5 flex items-center justify-between"><div><h2 className="font-semibold text-slate-800">Trend this month</h2><p className="mt-1 text-xs text-slate-400">Income and expenses over time</p></div><span className="text-xs font-medium text-emerald-700">Monthly overview</span></div>
    <div className="h-[280px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 8, right: 12, left: 0, bottom: 0 }}>
          <CartesianGrid stroke="#e9edf2" strokeDasharray="3 3" vertical={false}/>
          <XAxis dataKey="day" tick={{ fill: "#94a3b8", fontSize: 11 }} axisLine={false} tickLine={false}/>
          <YAxis tick={{ fill: "#94a3b8", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `$${v/1000}k`} width={42}/>
          <Tooltip formatter={(value) => [`$${Number(value).toLocaleString()}`]}/>
          <Legend wrapperStyle={{ fontSize: 12, color: "#64748b" }}/>
          <Line type="monotone" dataKey="expense" name="Expense" stroke="#e56b75" strokeWidth={2} dot={false}/>
          <Line type="monotone" dataKey="income" name="Income" stroke="#27a783" strokeWidth={2.5} dot={false}/>
        </LineChart>
      </ResponsiveContainer>
    </div>
  </section>;
}
