import { TransactionType } from "./transactions.js";

export interface Category {
  id: number;
  name: string;
  type: TransactionType;
  icon: string | null;
  color: string | null;
  created_at: string;
}

export interface CreateCategory {
  name: string;
  type: TransactionType;
  icon: string | null;
  color: string | null;
  created_at: string;
}
