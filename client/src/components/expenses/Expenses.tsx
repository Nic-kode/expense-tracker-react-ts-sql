import {
  LucideBanknoteArrowDown,
  LucideCalendarDays,
  LucideCalendarSync,
  LucideChartLine,
  LucideClipboardClock,
  LucideHandCoins,
  LucideTrendingUp,
  LucideWallet,
} from "lucide-react";
import { ExpensesLineChart } from "./ExpensesLineChart";
import { ExpensesSourcesDonut } from "./ExpensesSourcesDonut";
import ExpenseItem from "./ExpenseItem";
import { useMemo, useState } from "react";
import { centsToEuros, eurosToCents } from "../../utils/formatMoney";
import type { Category, Transaction } from "../../types/types";
import { calculateNextPaymentDate } from "../../utils/dateUtils";
import ExpenseRow from "./ExpenseRow";

interface Props {
  categories: Category[] | null;
  transactions: Transaction[] | null;
  fetchTransactionsData: () => void;
}

const Expenses = ({
  categories,
  transactions,
  fetchTransactionsData,
}: Props) => {
  const [activeExpenseId, setActiveExpenseId] = useState<number | null>(null);
  const [selectedMonths, setSelectedMonths] = useState<number>(3);
  const [selectedAverageMonths, setSelectedAverageMonths] = useState<number>(3);
  const [openUpdateModal, setOpenUpdateModal] = useState<boolean>(false);
  const [openDelModal, setOpenDelModal] = useState<boolean>(false);
  const [selectedTransaction, setSelectedTransaction] =
    useState<Transaction | null>(null);
  const [transaction, setTransaction] = useState({
    id: "",
    name: "",
    description: "",
    amount: "",
    type: "expense",
    categoryId: "",
    transactionDate: "",
    isRecurring: false,
    recurrenceType: "monthly",
  });

  const filteredRecurringTransactions = transactions?.filter(
    (transaction) => transaction.type === "expense" && transaction.is_recurring
  );

  const totalRecurringAmount =
    filteredRecurringTransactions?.reduce((acc, trans) => {
      return acc + trans.amount;
    }, 0) ?? 0;

  const currentDate = new Date();

  const totalExpensesMonth =
    transactions
      ?.filter((trans) => {
        const transactionDate = new Date(trans.date);

        return (
          trans.type === "expense" &&
          transactionDate.getMonth() === currentDate.getMonth() &&
          transactionDate.getFullYear() === currentDate.getFullYear()
        );
      })
      .reduce((acc, trans) => acc + trans.amount, 0) ?? 0;

  const nextTransaction = transactions
    ?.filter((trans) => trans.type === "expense" && trans.is_recurring)
    ?.filter(
      (trans) =>
        trans.next_payment_date !== null &&
        new Date(trans.next_payment_date) >= new Date()
    )
    .sort(
      (a, b) =>
        new Date(a.next_payment_date!).getTime() -
        new Date(b.next_payment_date!).getTime()
    )[0];

  //Monthly average
  const averageMonthData = useMemo(() => {
    const months = Array.from({ length: selectedAverageMonths }, (_, i) => {
      const date = new Date(
        currentDate.getFullYear(),
        currentDate.getMonth() - (selectedAverageMonths - 1 - i),
        1
      );

      return {
        year: date.getFullYear(),
        month: date.getMonth(),
        total: 0,
      };
    });

    transactions
      ?.filter((trans) => trans.type === "expense")
      .forEach((trans) => {
        const transactionDate = new Date(trans.date);

        const month = months.find(
          (m) =>
            m.year === transactionDate.getFullYear() &&
            m.month === transactionDate.getMonth()
        );

        if (month) {
          month.total += trans.amount;
        }
      });

    const total =
      months.reduce((acc, month) => {
        return acc + month.total;
      }, 0) / selectedAverageMonths;

    return centsToEuros(total);
  }, [transactions, selectedAverageMonths]);

  //Edit

  //Date
  const today = new Date().toISOString().split("T")[0];

  const startEdit = (selectedTransaction: Transaction) => {
    setTransaction({
      id: String(selectedTransaction.id),
      name: selectedTransaction.name ?? "",
      description: selectedTransaction.description ?? "",
      amount: String(selectedTransaction.amount / 100),
      type: selectedTransaction.type,
      categoryId: String(selectedTransaction.category_id ?? ""),
      transactionDate: selectedTransaction.date,
      isRecurring: Boolean(selectedTransaction.is_recurring),
      recurrenceType: selectedTransaction.recurrence_type ?? "monthly",
    });

    setOpenUpdateModal(true);
  };

  const cancelEdit = () => {
    setActiveExpenseId(null);
    setOpenUpdateModal(false);
    setTransaction({
      id: "",
      name: "",
      description: "",
      amount: "",
      type: "expense",
      categoryId: "",
      transactionDate: "",
      isRecurring: false,
      recurrenceType: "monthly",
    });
  };

  const updateTransaction = (
    field: keyof typeof transaction,
    value: string | boolean
  ) => {
    setTransaction((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const updateTransactions = async () => {
    try {
      const response = await fetch(`/api/transactions/${transaction.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...transaction,
          categoryId: Number(transaction.categoryId) || null,
          amount: eurosToCents(transaction.amount),
          nextPaymentDate: transaction.isRecurring
            ? calculateNextPaymentDate(
                transaction.transactionDate,
                transaction.recurrenceType
              )
            : null,
        }),
      });

      const responseData = await response.json();

      console.log("HTTP status:", response.status);
      console.log("Backend response:", responseData);

      if (!response.ok) {
        throw new Error(responseData.message || "Failed to update transaction");
      }

      setTransaction({
        id: "",
        name: "",
        description: "",
        amount: "",
        type: "income",
        categoryId: "",
        transactionDate: "",
        isRecurring: false,
        recurrenceType: "monthly",
      });

      await fetchTransactionsData();

      setOpenUpdateModal(false);
      setSelectedTransaction(null);
    } catch (error) {
      console.error("Something went wrong updating a transaction: ", error);
    }
  };

  const handleUpdateTransaction = async (e: React.FormEvent) => {
    e.preventDefault();

    await updateTransactions();
  };

  //Delete
  const deleteTransaction = async (id: number | null) => {
    if (!id) throw new Error("Can't delete. Missing selected id");
    try {
      const response = await fetch(`/api/transactions/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Failed to delete transaction");
      }

      setOpenDelModal(false);
      setSelectedTransaction(null);

      await fetchTransactionsData();
    } catch (error) {
      console.error("Error deleting transaction:", error);
    }
  };

  return (
    <div className="flex flex-col">
      <div className="text-center md:text-left">
        <h1 className="text-2xl font-bold">Expenses</h1>
        <p className="text-gray-400">Overview</p>
      </div>
      <div className="mt-4 income-grid">
        {/* Total Expenses */}
        <div className="[grid-area:a] card space-y-2 bg-red-500/15 border-red-500/10">
          <div className="bg-red-500/15 p-3 text-red-300 rounded-xl w-fit">
            <LucideHandCoins />
          </div>
          <p className="tracking-wider text-gray-400">Total Expenses</p>
          <p className="font-semibold text-xl text-red-400">
            - $
            <span className="text-2xl">{centsToEuros(totalExpensesMonth)}</span>
          </p>
          <p className="text-gray-400 text-[13px]">This month</p>
        </div>

        {/* Monthly average */}
        <div className="[grid-area:b] card space-y-2 bg-blue-500/15 border-blue-500/10">
          <div className="bg-blue-500/15 p-3 text-blue-300 rounded-xl w-fit">
            <LucideTrendingUp />
          </div>
          <p className="tracking-wider text-gray-400">Monthly Average</p>
          <p className="font-semibold text-xl text-gray-300">
            - $<span className="text-2xl">{averageMonthData}</span>
          </p>
          <div>
            <select
              name=""
              value={String(selectedAverageMonths)}
              id=""
              className="text-gray-400 text-[13px]"
              onChange={(e) =>
                setSelectedAverageMonths(Number(e.target.value))
              }>
              <option value="3">Last 3 months</option>
              <option value="6">Last 6 months</option>
              <option value="12">Last 12 months</option>
            </select>
          </div>
        </div>

        {/* Next income */}
        <div className="[grid-area:c] card space-y-2 bg-purple-500/15 border-purple-500/10">
          <div className="bg-purple-500/15 p-3 text-purple-300 rounded-xl w-fit">
            <LucideCalendarDays />
          </div>
          <p className="tracking-wider text-gray-400">Next Expense</p>
          {nextTransaction ? (
            <>
              <p className="font-semibold text-xl text-gray-300">
                - $
                <span className="text-2xl">
                  {centsToEuros(nextTransaction?.amount)}
                </span>
              </p>
              <p className="text-gray-400 text-[13px]">Expected</p>
            </>
          ) : (
            <div>
              <p className="text-gray-400 text-[13px]">No expenses yet.</p>
            </div>
          )}
        </div>

        {/* Expenses sources */}
        <div className="[grid-area:d] card space-y-2 bg-orange-500/15 border-orange-500/10">
          <div className="bg-orange-500/15 p-3 text-orange-300 rounded-xl w-fit">
            <LucideWallet />
          </div>
          <p className="tracking-wider text-gray-400">Recurring Expenses</p>
          <p className="font-semibold text-xl text-gray-300">
            <span className="text-2xl">
              {
                transactions?.filter(
                  (trans) => trans.is_recurring && trans.type === "expense"
                ).length
              }
            </span>
          </p>
          <p className="text-gray-400 text-[13px]">Active</p>
        </div>

        {/* Expenses Chart */}
        <div className="[grid-area:e] card flex flex-col gap-2 justify-between ">
          <div className="flex items-center gap-2 justify-between">
            <div className="flex items-center gap-2">
              <div className="bg-slate-500/15 p-3 text-slate-300 rounded-xl w-fit">
                <LucideChartLine />
              </div>
              <p className="tracking-wider text-gray-200 font-semibold">
                Expenses Graph
              </p>
            </div>
            <div>
              <select
                name=""
                value={String(selectedMonths)}
                id=""
                onChange={(e) => setSelectedMonths(Number(e.target.value))}>
                <option value="3">Last 3 months</option>
                <option value="6">Last 6 months</option>
                <option value="12">Last 12 months</option>
              </select>
            </div>
          </div>
          <ExpensesLineChart
            transactions={transactions}
            selectedMonths={selectedMonths}
          />
        </div>

        {/* Expenses Sources Donut */}
        <div className="[grid-area:f] card space-y-2 ">
          <div className="flex items-center gap-2">
            <div className="bg-slate-500/15 p-3 text-slate-300 rounded-xl w-fit">
              <LucideBanknoteArrowDown />
            </div>
            <p className="tracking-wider text-gray-200 font-semibold">
              Expenses Sources
            </p>
          </div>
          {filteredRecurringTransactions?.length === 0 ? (
            <div className="text-center p-2 mt-2 text-gray-400">
              No transactions yet.
            </div>
          ) : (
            <div className="flex gap-2 flex-col sm:flex-row min-w-0">
              <ExpensesSourcesDonut transactions={transactions} />
              <div className="flex-1 space-y-2 ">
                <h2 className="font-semibold underline underline-offset-6">
                  Expenses Ranking
                </h2>
                <div className="overflow-y-auto space-y-3 max-h-[400px]">
                  {filteredRecurringTransactions
                    ?.toSorted((a, b) => b.amount - a.amount)
                    .map((trans) => (
                      <div className="space-y-1" key={`income-${trans.id}`}>
                        <div className="flex justify-between">
                          <div>{trans.name}</div>
                          <div>{centsToEuros(trans.amount)}$</div>
                        </div>
                        <div className="bg-gray-700 h-2 rounded overflow-hidden">
                          <div
                            className="h-full rounded bg-red-400"
                            style={{
                              width: `${
                                (trans.amount * 100) / totalRecurringAmount
                              }%`,
                            }}
                          />
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Expenses History */}
        <div className="[grid-area:g] card p-0 space-y-2">
          <div className="flex items-center gap-2 border-b border-white/10 p-5">
            <div className="bg-slate-500/15 p-3 text-slate-300 rounded-xl w-fit">
              <LucideClipboardClock />
            </div>
            <p className="tracking-wider font-semibold text-gray-200">
              Expenses History
            </p>
          </div>

          {/* Transactions container */}
          <div className="max-h-120 overflow-y-auto mb-4">
            <table className="w-full table-fixed ">
              <thead className="sticky top-0 bg-slate-900 shadow-xl border-b border-white/10 z-10">
                <tr className="relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-px after:bg-white/10">
                  <th className="py-2 w-[50%] sm:w-[25%] ">Name</th>
                  <th className="py-2 w-[0%] sm:w-[25%] overflow-hidden">
                    Category
                  </th>
                  <th className="py-2 w-[0%] sm:w-[25%] overflow-hidden">
                    Date
                  </th>
                  <th className="py-2 w-[50%] sm:w-[25%]">Amount</th>
                </tr>
              </thead>

              <tbody>
                {transactions
                  ?.filter((transaction) => transaction.type === "expense")
                  .map((transaction) => {
                    const category = categories?.find(
                      (category) => category.id === transaction.category_id
                    );
                    return (
                      <ExpenseRow
                        key={`history-row-${transaction.id}`}
                        transaction={transaction}
                        category={category ?? null}
                        activeExpenseId={activeExpenseId}
                        setActiveExpenseId={setActiveExpenseId}
                        startEdit={startEdit}
                        setSelectedTransaction={setSelectedTransaction}
                        setOpenDelModal={setOpenDelModal}
                      />
                    );
                  })}
              </tbody>
            </table>
            {transactions?.filter((trans) => trans.type === "expense")
              .length === 0 && (
              <div className="text-center p-2 mt-2 text-gray-400">
                No transactions yet.
              </div>
            )}
          </div>
        </div>

        {/* Recurring Expenses */}
        <div className="[grid-area:h] card flex flex-col gap-2 justify-between ">
          <div className="flex items-center gap-2">
            <div className="bg-slate-500/15 p-3 text-slate-300 rounded-xl w-fit">
              <LucideCalendarSync />
            </div>
            <p className="tracking-wider text-gray-200 font-semibold">
              Recurring Expenses
            </p>
          </div>

          <div className="max-h-120 overflow-auto">
            {transactions?.filter(
              (transaction) =>
                transaction.type === "expense" && transaction.is_recurring
            ).length === 0 && (
              <div className="text-center p-2 mt-2 text-gray-400">
                No transactions yet.
              </div>
            )}
            {transactions
              ?.filter(
                (transaction) =>
                  transaction.type === "expense" && transaction.is_recurring
              )
              .sort(
                (a, b) =>
                  new Date(a.next_payment_date ?? 0).getTime() -
                  new Date(b.next_payment_date ?? 0).getTime()
              )
              .map((transaction) => (
                <ExpenseItem
                  key={transaction.id}
                  transaction={transaction}
                  activeExpenseId={activeExpenseId}
                  setActiveExpenseId={setActiveExpenseId}
                  startEdit={startEdit}
                  setSelectedTransaction={setSelectedTransaction}
                  setOpenDelModal={setOpenDelModal}
                />
              ))}
          </div>
        </div>

        {/* Monthly Expenses Goal */}
        {/* <div className="[grid-area:i] card flex flex-col gap-2 justify-between ">
          <div className="flex items-center gap-2">
            <div className="bg-slate-500/15 p-3 text-slate-300 rounded-xl w-fit">
              <LucideGoal />
            </div>
            <p className="tracking-wider text-gray-200 font-semibold">
              Monthly Expenses Goal
            </p>
          </div>
          <div className="space-y-1">
            <div className="font-semibold text-red-400 text-right">
              $1000 / $800
            </div>
            <div className="bg-gray-700 h-2 rounded">
              <div className="w-[75%] h-full rounded bg-red-400" />
            </div>
            <div className="text-gray-400 text-[14px]">
              75% of your monthly target
            </div>
          </div>
        </div> */}
      </div>

      {/* UpdateModalRecurring */}
      <div
        className={`bg-black/40 backdrop-blur-[2px] p-4 justify-center z-50 fixed inset-0 overflow-y-auto ${
          openUpdateModal ? "flex opacity-100" : "hidden opacity-0"
        } transition-opacity`}>
        <div className="my-auto">
          <form
            action=""
            onSubmit={handleUpdateTransaction}
            className="space-y-5 card">
            <h3 className="font-bold text-center text-xl">
              Update Transaction
            </h3>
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
                max={today}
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
              </>
            )}

            <div className="flex justify-between gap-2">
              <button
                type="button"
                className="button-cancel"
                onClick={cancelEdit}>
                Cancel
              </button>
              <button type="submit" className="button-accept">
                Update
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Delete modal */}
      <div
        className={`bg-black/40 backdrop-blur-[2px] z-50 fixed top-0 left-0 w-screen h-screen flex items-center justify-center ${
          openDelModal ? "flex opacity-100" : "hidden opacity-0"
        } transition-opacity`}>
        <div className="card space-y-2">
          <div>Do you wish to delete this transaction?</div>
          <div className="flex justify-between gap-2">
            <button
              className="button-cancel"
              onClick={() => {
                setActiveExpenseId(null);
                setOpenDelModal(false);
                setSelectedTransaction(null);
              }}>
              Cancel
            </button>
            <button
              className="button-accept"
              onClick={() => {
                if (!selectedTransaction) return;
                deleteTransaction(selectedTransaction.id);
              }}>
              Accept
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Expenses;
