import { Transaction } from "@/types/transaction";

export const categories = [
  "Food & Dining", "Bills & Utilities", "Transport", "Shopping",
  "Entertainment", "Health", "Salary", "Freelance", "Other",
];

export const initialTransactions: Transaction[] = [
  { id: "1", description: "Monthly salary", amount: 4500, type: "INCOME", category: "Salary", date: "2026-12-19" },
  { id: "2", description: "Groceries", amount: 42.5, type: "EXPENSE", category: "Food & Dining", date: "2026-12-19" },
  { id: "3", description: "Coffee", amount: 12, type: "EXPENSE", category: "Food & Dining", date: "2026-12-19" },
  { id: "4", description: "Electricity bill", amount: 86.3, type: "EXPENSE", category: "Bills & Utilities", date: "2026-12-18" },
  { id: "5", description: "Freelance project", amount: 550, type: "INCOME", category: "Freelance", date: "2026-12-17" },
  { id: "6", description: "Train pass", amount: 75, type: "EXPENSE", category: "Transport", date: "2026-12-16" },
  { id: "7", description: "New headphones", amount: 129.99, type: "EXPENSE", category: "Shopping", date: "2026-12-15" },
  { id: "8", description: "Gym membership", amount: 39.99, type: "EXPENSE", category: "Health", date: "2026-12-14" },
  { id: "9", description: "Dinner with friends", amount: 64.2, type: "EXPENSE", category: "Food & Dining", date: "2026-12-13" },
  { id: "10", description: "Design consultation", amount: 300, type: "INCOME", category: "Freelance", date: "2026-12-12" },
  { id: "11", description: "Streaming subscription", amount: 15.99, type: "EXPENSE", category: "Entertainment", date: "2026-12-11" },
  { id: "12", description: "Water bill", amount: 28, type: "EXPENSE", category: "Bills & Utilities", date: "2026-12-10" },
  { id: "13", description: "Lunch", amount: 18.75, type: "EXPENSE", category: "Food & Dining", date: "2026-12-09" },
  { id: "14", description: "Gift", amount: 45, type: "EXPENSE", category: "Shopping", date: "2026-12-08" },
];

export function formatCurrency(value: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(value);
}

export function formatDate(value: string) {
  return new Date(`${value}T12:00:00`).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}
