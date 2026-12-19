"use client";

import { useMemo, useState } from "react";
import { Pencil, Plus, Search, Trash2 } from "lucide-react";
import { Sidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";
import { TransactionDialog } from "@/components/transactions/transaction-dialog";
import { Transaction, TransactionFormValues } from "@/types/transaction";
import { categories, formatCurrency, formatDate, initialTransactions } from "@/lib/mock-data";

export default function TransactionsPage() {
  const [transactions, setTransactions] = useState<Transaction[]>(initialTransactions);
  const [query, setQuery] = useState("");
  const [type, setType] = useState("ALL");
  const [category, setCategory] = useState("ALL");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<Transaction | null>(null);

  const filtered = useMemo(() => transactions.filter(t =>
    (type === "ALL" || t.type === type) &&
    (category === "ALL" || t.category === category) &&
    t.description.toLowerCase().includes(query.toLowerCase())
  ), [transactions, type, category, query]);

  function save(values: TransactionFormValues) {
    if (editing) setTransactions(current => current.map(t => t.id === editing.id ? { ...t, ...values } : t));
    else setTransactions(current => [{ ...values, id: crypto.randomUUID() }, ...current]);
    setEditing(null); setDialogOpen(false);
  }

  function remove(id: string) {
    if (window.confirm("Delete this transaction?")) setTransactions(current => current.filter(t => t.id !== id));
  }

  return <div className="min-h-screen bg-[#f5f7fa] md:flex">
    <Sidebar/>
    <main className="min-w-0 flex-1">
      <Header title="Transactions" onAdd={() => { setEditing(null); setDialogOpen(true); }}/>
      <div className="mx-auto max-w-[1600px] p-4 sm:p-6 lg:p-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3"><div><h2 className="text-2xl font-bold text-slate-900">Transactions</h2><p className="mt-1 text-sm text-slate-500">View and manage your income and expenses.</p></div><button onClick={() => { setEditing(null); setDialogOpen(true); }} className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-600"><Plus size={17}/>Add Transaction</button></div>
        <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="grid gap-3 border-b border-slate-100 p-4 md:grid-cols-[minmax(200px,1fr)_180px_200px]">
            <label className="flex items-center gap-2 rounded-lg border border-slate-200 px-3"><Search size={17} className="text-slate-400"/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search transactions..." className="w-full py-2.5 text-sm outline-none"/></label>
            <select aria-label="Filter by type" value={type} onChange={e => setType(e.target.value)} className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm"><option value="ALL">All types</option><option value="INCOME">Income</option><option value="EXPENSE">Expense</option></select>
            <select aria-label="Filter by category" value={category} onChange={e => setCategory(e.target.value)} className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm"><option value="ALL">All categories</option>{categories.map(c => <option key={c}>{c}</option>)}</select>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-400"><tr><th className="px-5 py-4">Description</th><th className="px-5 py-4">Date</th><th className="px-5 py-4">Category</th><th className="px-5 py-4">Type</th><th className="px-5 py-4 text-right">Amount</th><th className="px-5 py-4 text-right">Actions</th></tr></thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map(t => <tr key={t.id} className="hover:bg-slate-50"><td className="whitespace-nowrap px-5 py-4 font-semibold text-slate-800">{t.description}</td><td className="whitespace-nowrap px-5 py-4 text-slate-500">{formatDate(t.date)}</td><td className="whitespace-nowrap px-5 py-4"><span className="rounded-md bg-slate-100 px-2.5 py-1 text-xs text-slate-600">{t.category}</span></td><td className="px-5 py-4"><span className={`rounded-md px-2.5 py-1 text-xs font-semibold ${t.type === "INCOME" ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-600"}`}>{t.type === "INCOME" ? "Income" : "Expense"}</span></td><td className="whitespace-nowrap px-5 py-4 text-right font-semibold">{t.type === "INCOME" ? "+" : "-"}{formatCurrency(t.amount)}</td><td className="px-5 py-4"><div className="flex justify-end gap-1"><button onClick={() => { setEditing(t); setDialogOpen(true); }} aria-label={`Edit ${t.description}`} className="rounded-md p-2 text-slate-500 hover:bg-slate-100"><Pencil size={16}/></button><button onClick={() => remove(t.id)} aria-label={`Delete ${t.description}`} className="rounded-md p-2 text-rose-500 hover:bg-rose-50"><Trash2 size={16}/></button></div></td></tr>)}
              </tbody>
            </table>
          </div>
          {filtered.length === 0 && <div className="p-12 text-center"><p className="font-semibold text-slate-700">No transactions found</p><p className="mt-1 text-sm text-slate-400">Try changing your search or filters.</p></div>}
          <div className="border-t border-slate-100 px-5 py-4 text-xs text-slate-400">Showing {filtered.length} of {transactions.length} transactions</div>
        </section>
      </div>
    </main>
    <TransactionDialog open={dialogOpen} transaction={editing} onOpenChange={setDialogOpen} onSave={save}/>
  </div>;
}
