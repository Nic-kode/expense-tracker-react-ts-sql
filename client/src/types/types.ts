export type TransactionType = "income" | "expense";

export interface Transaction {
  id: number;
  name: string;
  description: string | null;
  amount: number;
  type: "income" | "expense";
  category_id: number | null;
  date: string;
  is_recurring: number;
  recurrence_type: string | null;
  next_payment_date: string | null;
}

export interface CreateTransaction {
  name: string;
  description?: string;
  amount: number;
  type: "income" | "expense";
  categoryId: number;
  transactionDate: string;
  isRecurring: boolean;
  recurrenceType?: "daily" | "weekly" | "monthly" | "quarterly" | "yearly";
  nextPaymentDate?: string;
}

export interface Category {
  id: number;
  name: string;
  type: TransactionType;
  icon: string | null;
  color: string | null;
}
