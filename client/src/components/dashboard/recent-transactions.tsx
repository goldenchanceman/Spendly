"use client";

import Link from "next/link";
import { Pencil, Trash2 } from "lucide-react";
import { Transaction } from "@/types/transaction";
import { formatCurrency, formatDate } from "@/lib/mock-data";

export function RecentTransactions({ transactions, onEdit, onDelete }: { transactions: Transaction[]; onEdit: (t: Transaction) => void; onDelete: (id: string) => void }) {
  return <section className="overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-sm">
    <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4"><div><h2 className="font-semibold text-slate-800">Recent transactions</h2><p className="mt-1 text-xs text-slate-400">Your latest financial activity</p></div><Link href="/transactions" className="text-xs font-semibold text-emerald-700 hover:underline">See all →</Link></div>
    {transactions.length ? <div className="divide-y divide-slate-100">{transactions.map(t => <div key={t.id} className="flex items-center gap-3 px-5 py-4">
      <span className={`grid size-10 shrink-0 place-items-center rounded-lg text-sm font-bold ${t.type === "INCOME" ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-600"}`}>{t.type === "INCOME" ? "↗" : "↙"}</span>
      <div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold text-slate-800">{t.description}</p><p className="mt-0.5 text-xs text-slate-400">{t.category} · {formatDate(t.date)}</p></div>
      <p className={`whitespace-nowrap text-sm font-bold ${t.type === "INCOME" ? "text-emerald-700" : "text-slate-800"}`}>{t.type === "INCOME" ? "+" : "-"}{formatCurrency(t.amount)}</p>
      <div className="hidden gap-1 sm:flex"><button onClick={() => onEdit(t)} aria-label={`Edit ${t.description}`} className="rounded-md p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700"><Pencil size={15}/></button><button onClick={() => onDelete(t.id)} aria-label={`Delete ${t.description}`} className="rounded-md p-2 text-slate-400 hover:bg-rose-50 hover:text-rose-600"><Trash2 size={15}/></button></div>
    </div>)}</div> : <p className="p-8 text-center text-sm text-slate-400">No transactions yet. Add your first transaction.</p>}
  </section>;
}
