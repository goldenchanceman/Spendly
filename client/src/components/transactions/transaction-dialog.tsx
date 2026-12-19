"use client";

import { FormEvent, useEffect, useState } from "react";
import { X } from "lucide-react";
import { categories } from "@/lib/mock-data";
import { Transaction, TransactionFormValues } from "@/types/transaction";

export function TransactionDialog({ open, transaction, onOpenChange, onSave }: {
  open: boolean; transaction: Transaction | null; onOpenChange: (open: boolean) => void; onSave: (values: TransactionFormValues) => void;
}) {
  const [type, setType] = useState<"INCOME" | "EXPENSE">("EXPENSE");
  const [category, setCategory] = useState("Food & Dining");
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [error, setError] = useState("");

  useEffect(() => {
    if (!open) return;
    setType(transaction?.type ?? "EXPENSE");
    setCategory(transaction?.category ?? "Food & Dining");
    setAmount(transaction ? String(transaction.amount) : "");
    setDescription(transaction?.description ?? "");
    setDate(transaction?.date ?? new Date().toISOString().slice(0, 10));
    setError("");
  }, [open, transaction]);

  if (!open) return null;

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const parsed = Number(amount);
    if (!Number.isFinite(parsed) || parsed <= 0) { setError("Enter an amount greater than zero."); return; }
    if (!description.trim()) { setError("Enter a description."); return; }
    onSave({ type, category, amount: Math.round(parsed * 100) / 100, description: description.trim(), date });
  }

  return <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/45 p-4" onMouseDown={e => { if (e.target === e.currentTarget) onOpenChange(false); }}>
    <section role="dialog" aria-modal="true" aria-labelledby="transaction-dialog-title" className="max-h-[90vh] w-full max-w-[440px] overflow-y-auto rounded-xl bg-white p-6 shadow-2xl">
      <div className="mb-5 flex items-center justify-between"><h2 id="transaction-dialog-title" className="text-xl font-bold">{transaction ? "Edit Transaction" : "Add Transaction"}</h2><button onClick={() => onOpenChange(false)} aria-label="Close dialog" className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"><X size={19}/></button></div>
      <form onSubmit={submit} className="space-y-4">
        <label className="block text-sm font-medium text-slate-700">Type<select value={type} onChange={e => setType(e.target.value as "INCOME" | "EXPENSE")} className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-3 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"><option value="EXPENSE">Expense</option><option value="INCOME">Income</option></select></label>
        <label className="block text-sm font-medium text-slate-700">Category<select value={category} onChange={e => setCategory(e.target.value)} className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-3 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100">{categories.map(c => <option key={c}>{c}</option>)}</select></label>
        <label className="block text-sm font-medium text-slate-700">Amount *<input required type="number" min="0.01" step="0.01" value={amount} onChange={e => setAmount(e.target.value)} placeholder="0.00" className="mt-1.5 w-full rounded-lg border border-slate-200 px-3 py-3 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"/></label>
        <label className="block text-sm font-medium text-slate-700">Description *<input required maxLength={120} value={description} onChange={e => setDescription(e.target.value)} placeholder="What was this transaction for?" className="mt-1.5 w-full rounded-lg border border-slate-200 px-3 py-3 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"/></label>
        <label className="block text-sm font-medium text-slate-700">Date *<input required type="date" value={date} onChange={e => setDate(e.target.value)} className="mt-1.5 w-full rounded-lg border border-slate-200 px-3 py-3 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"/></label>
        {error && <p role="alert" className="text-sm text-rose-600">{error}</p>}
        <div className="flex gap-3 pt-2"><button type="submit" className="flex-1 rounded-lg bg-violet-600 px-4 py-3 text-sm font-semibold text-white hover:bg-violet-700">Save</button><button type="button" onClick={() => onOpenChange(false)} className="flex-1 rounded-lg bg-slate-100 px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-200">Cancel</button></div>
      </form>
    </section>
  </div>;
}
