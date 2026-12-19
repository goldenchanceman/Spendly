export type TransactionType = "INCOME" | "EXPENSE";

export type Transaction = {
  id: string;
  description: string;
  amount: number;
  type: TransactionType;
  category: string;
  date: string;
};

export type TransactionFormValues = Omit<Transaction, "id">;
