
"use client";

import { useEffect, useMemo, useState } from "react";

import { Sidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";
import { SummaryCards } from "@/components/dashboard/summary-cards";
import { IncomeExpenseChart } from "@/components/dashboard/income-expense-chart";
import { CategoryChart } from "@/components/dashboard/category-chart";
import { RecentTransactions } from "@/components/dashboard/recent-transactions";
import { TransactionDialog } from "@/components/transactions/transaction-dialog";

import type {
  Transaction,
  TransactionFormValues,
} from "@/types/transaction";

import { transactionApi } from "../../lib/api";

export default function DashboardPage() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<Transaction | null>(null);

  useEffect(() => {
    async function loadTransactions() {
      try {
        setLoading(true);
        setError("");

        const data = await transactionApi.getAll();
        setTransactions(data);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Unable to load transactions."
        );
      } finally {
        setLoading(false);
      }
    }

    loadTransactions();
  }, []);

  const summary = useMemo(() => {
    const income = transactions
      .filter((t) => t.type === "INCOME")
      .reduce((sum, t) => sum + t.amount, 0);

    const expenses = transactions
      .filter((t) => t.type === "EXPENSE")
      .reduce((sum, t) => sum + t.amount, 0);

    return {
      income,
      expenses,
      balance: income - expenses,
      count: transactions.length,
    };
  }, [transactions]);

  async function saveTransaction(values: TransactionFormValues) {
    try {
      setError("");

      if (editing) {
        const updated = await transactionApi.update(editing.id, values);

        setTransactions((current) =>
          current.map((t) => (t.id === editing.id ? updated : t))
        );
      } else {
        const created = await transactionApi.create(values);

        setTransactions((current) => [created, ...current]);
      }

      setEditing(null);
      setDialogOpen(false);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to save transaction."
      );
    }
  }

  function openAdd() {
    setEditing(null);
    setDialogOpen(true);
  }

  function openEdit(transaction: Transaction) {
    setEditing(transaction);
    setDialogOpen(true);
  }

  async function deleteTransaction(id: string) {
    if (
      !window.confirm(
        "Delete this transaction? This action cannot be undone."
      )
    ) {
      return;
    }

    try {
      setError("");
      await transactionApi.delete(id);

      setTransactions((current) =>
        current.filter((t) => t.id !== id)
      );
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to delete transaction."
      );
    }
  }

  return (
    <div className="min-h-screen bg-[#f5f7fa] text-slate-900 md:flex">
      <Sidebar />

      <main className="min-w-0 flex-1">
        <Header title="Dashboard" onAdd={openAdd} />

        <div className="mx-auto max-w-[1600px] space-y-6 p-4 sm:p-6 lg:p-8">
          {error && (
            <div
              role="alert"
              className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700"
            >
              {error}
            </div>
          )}

          {loading ? (
            <div
              role="status"
              className="rounded-xl bg-white p-8 text-center text-slate-500 shadow-sm"
            >
              Loading your transactions...
            </div>
          ) : (
            <>
              <SummaryCards summary={summary} />

              <div className="grid gap-6 xl:grid-cols-[minmax(0,2fr)_minmax(300px,1fr)]">
                <IncomeExpenseChart />

                <CategoryChart transactions={transactions} />
              </div>

              <RecentTransactions
                transactions={transactions.slice(0, 7)}
                onEdit={openEdit}
                onDelete={deleteTransaction}
              />
            </>
          )}
        </div>
      </main>

      <TransactionDialog
        open={dialogOpen}
        transaction={editing}
        onOpenChange={setDialogOpen}
        onSave={saveTransaction}
      />
    </div>
  );
}
