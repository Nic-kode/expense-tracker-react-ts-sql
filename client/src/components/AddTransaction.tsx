import { useState } from "react";
import type { Category } from "../types/types";
import { eurosToCents } from "../utils/formatMoney";

interface Props {
  categories: Category[] | null;
  fetchTransactionsData: () => void;
}

const AddTransaction = ({ categories, fetchTransactionsData }: Props) => {
  const [transaction, setTransaction] = useState({
    name: "",
    description: "",
    amount: "",
    type: "income",
    categoryId: "",
    transactionDate: "",
    isRecurring: false,
    recurrenceType: "monthly",
    nextPaymentDate: "",
  });

  //Date
  const today = new Date();
  const minDate = `${today.getFullYear()}-${String(
    today.getMonth() + 1
  ).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;

  const updateTransaction = (
    field: keyof typeof transaction,
    value: string | boolean
  ) => {
    setTransaction((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const createTransaction = async () => {
    try {
      const response = await fetch("/api/transactions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...transaction,
          categoryId: Number(transaction.categoryId) || null,
          amount: eurosToCents(transaction.amount),
        }),
      });

      const responseData = await response.json();

      console.log("HTTP status:", response.status);
      console.log("Backend response:", responseData);

      if (!response.ok) {
        throw new Error(responseData.message || "Failed to create transaction");
      }

      setTransaction({
        name: "",
        description: "",
        amount: "",
        type: "income",
        categoryId: "",
        transactionDate: "",
        isRecurring: false,
        recurrenceType: "monthly",
        nextPaymentDate: "",
      });

      await fetchTransactionsData();
    } catch (error) {
      console.error("Something went wrong creating a transaction: ", error);
    }
  };

  const handleCreateTransaction = async (e: React.FormEvent) => {
    e.preventDefault();

    await createTransaction();
  };

  return (
    <div className="flex justify-center min-h-screen items-center">
      <div className="w-full max-w-xl shadow-2xl">
        <h1 className="text-3xl font-bold text-center mb-5">
          Add a new transaction
        </h1>
        <div className="card">
          <form
            action=""
            onSubmit={handleCreateTransaction}
            className="space-y-5">
            {/* Name */}
            <div className="flex flex-col gap-2">
              <label htmlFor="transaction-name" className="font-semibold">
                Name
              </label>
              <input
                type="text"
                id="transaction-name"
                value={transaction.name}
                onChange={(e) => updateTransaction("name", e.target.value)}
                placeholder="Name"
                required
                className="border border-white/10 hover:border-white/30 transition-colors outline-none focus:border-white p-2 rounded"
              />
            </div>

            {/* Description */}
            <div className="flex flex-col gap-2">
              <label
                htmlFor="transaction-description"
                className="font-semibold">
                Description
              </label>
              <input
                type="text"
                id="transaction-description"
                value={transaction.description}
                onChange={(e) =>
                  updateTransaction("description", e.target.value)
                }
                placeholder="Description"
                required
                className="border border-white/10 hover:border-white/30 transition-colors outline-none focus:border-white p-2 rounded"
              />
            </div>

            {/* Amount */}
            <div className="flex flex-col gap-2">
              <label htmlFor="transaction-amount" className="font-semibold">
                Amount
              </label>
              <input
                type="number"
                id="transaction-amount"
                value={transaction.amount}
                onChange={(e) => updateTransaction("amount", e.target.value)}
                min={0.01}
                step="0.01"
                placeholder="0"
                required
                className="border border-white/10 hover:border-white/30 transition-colors outline-none focus:border-white p-2 rounded"
              />
            </div>

            {/* Type */}
            <div className="flex flex-col gap-2">
              <label htmlFor="transaction-type" className="font-semibold">
                Type
              </label>
              <select
                id="transaction-type"
                value={transaction.type}
                onChange={(e) => {
                  updateTransaction("type", e.target.value);
                  updateTransaction("categoryId", "");
                }}
                required
                className="bg-slate-900 border border-white/10 rounded p-2.5 cursor-pointer hover:border-white/30 transition-colors outline-none focus:border-white">
                <option value="income" className="bg-slate-900 text-white">
                  Income
                </option>
                <option value="expense" className="bg-slate-900 text-white">
                  Expense
                </option>
              </select>
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="transaction-category" className="font-semibold">
                Category
              </label>
              <select
                id="transaction-category"
                value={transaction.categoryId}
                onChange={(e) =>
                  updateTransaction("categoryId", e.target.value)
                }
                className="bg-slate-900 border border-white/10 rounded p-2.5 cursor-pointer hover:border-white/30 transition-colors outline-none focus:border-white">
                <option value="" className="bg-slate-900 text-white">
                  Select a category
                </option>
                {categories
                  ?.filter((category) => category.type === transaction.type)
                  .map((category) => (
                    <option key={category.id} value={category.id}>
                      {category.name}
                    </option>
                  ))}
              </select>
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="transaction-date" className="font-semibold">
                Transaction date
              </label>

              <input
                type="date"
                id="transaction-date"
                value={transaction.transactionDate}
                onChange={(e) =>
                  updateTransaction("transactionDate", e.target.value)
                }
                required
                className="border border-white/10 hover:border-white/30 transition-colors outline-none focus:border-white p-2 rounded"
              />
            </div>

            {/* Recurring */}
            <div className="flex gap-2">
              <input
                type="checkbox"
                id="transaction-recurring"
                checked={transaction.isRecurring}
                onChange={(e) =>
                  updateTransaction("isRecurring", e.target.checked)
                }
              />
              <label htmlFor="transaction-recurring" className="font-semibold">
                Is Recurring
              </label>
            </div>

            {transaction.isRecurring && (
              <>
                {/* Recurrence type */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="date-type" className="font-semibold">
                    Recurrency
                  </label>
                  <select
                    id="date-type"
                    value={transaction.recurrenceType}
                    onChange={(e) =>
                      updateTransaction("recurrenceType", e.target.value)
                    }
                    required
                    className="bg-slate-900 border border-white/10 rounded p-2.5 cursor-pointer hover:border-white/30 transition-colors outline-none focus:border-white">
                    <option value="daily">Daily</option>
                    <option value="weekly">Weekly</option>
                    <option value="monthly">Monthly</option>
                    <option value="quarterly">Quarterly</option>
                    <option value="yearly">Yearly</option>
                  </select>
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="next-payment-date" className="font-semibold">
                    Next payment date
                  </label>

                  <input
                    type="date"
                    id="next-payment-date"
                    value={transaction.nextPaymentDate}
                    onChange={(e) =>
                      updateTransaction("nextPaymentDate", e.target.value)
                    }
                    required
                    min={minDate}
                    className="border border-white/10 hover:border-white/30 transition-colors outline-none focus:border-white p-2 rounded"
                  />
                </div>
              </>
            )}

            <button type="submit" className="bg-blue-400/50 py-2 px-4 w-full">
              Create Transaction
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddTransaction;
