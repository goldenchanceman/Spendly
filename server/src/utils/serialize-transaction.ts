import type { Transaction } from "@prisma/client";
export function serializeTransaction(transaction: Transaction) { return { ...transaction, amount: Number(transaction.amount) }; }