// client/src/lib/api.ts

import type {
  Transaction,
  TransactionFormValues,
} from "@/types/transaction";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api";

type BackendTransaction = {
  id: string;
  title: string;
  amount: number | string;
  type: "INCOME" | "EXPENSE";
  category: string;
  date: string;
  description?: string | null;
};

type ApiResponse<T> = {
  data: T;
};

type TransactionsResponse = {
  data: BackendTransaction[];
  count: number;
};

function fromBackend(item: BackendTransaction): Transaction {
  return {
    id: item.id,
    description: item.title,
    amount: Number(item.amount),
    type: item.type,
    category: item.category,
    date: item.date,
  };
}

function toBackend(values: TransactionFormValues) {
  return {
    title: values.description,
    amount: values.amount,
    type: values.type,
    category: values.category,
    date: new Date(values.date).toISOString(),
  };
}

async function request<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  });

  const text = await response.text();
  const result = text ? JSON.parse(text) : null;

  if (!response.ok) {
    throw new Error(
      result?.message || `Request failed (${response.status})`
    );
  }

  return result as T;
}

export const transactionApi = {
  async getAll(): Promise<Transaction[]> {
    const result = await request<TransactionsResponse>("/transactions");
    return result.data.map(fromBackend);
  },

  async create(values: TransactionFormValues): Promise<Transaction> {
    const result = await request<ApiResponse<BackendTransaction>>(
      "/transactions",
      {
        method: "POST",
        body: JSON.stringify(toBackend(values)),
      }
    );

    return fromBackend(result.data);
  },

  async update(
    id: string,
    values: TransactionFormValues
  ): Promise<Transaction> {
    const result = await request<ApiResponse<BackendTransaction>>(
      `/transactions/${id}`,
      {
        method: "PATCH",
        body: JSON.stringify(toBackend(values)),
      }
    );

    return fromBackend(result.data);
  },

  async delete(id: string): Promise<void> {
    await request(`/transactions/${id}`, {
      method: "DELETE",
    });
  },
};