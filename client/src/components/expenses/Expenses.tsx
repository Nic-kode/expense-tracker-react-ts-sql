import {
  LucideBanknoteArrowDown,
  LucideCalendarDays,
  LucideCalendarSync,
  LucideChartLine,
  LucideClipboardClock,
  LucideGoal,
  LucideHandCoins,
  LucideTrendingUp,
  LucideWallet,
} from "lucide-react";
import { ExpensesLineChart } from "./ExpensesLineChart";
import { expensesSource } from "../../constants/dummydata";
import { ExpensesSourcesDonut } from "./ExpensesSourcesDonut";
import ExpenseItem from "./ExpenseItem";
import { useState } from "react";
import { centsToEuros } from "../../utils/formatMoney";
import type { Category, Transaction } from "../../types/types";

interface Props {
  categories: Category[] | null;
  transactions: Transaction[] | null;
}

const Expenses = ({ categories, transactions }: Props) => {
  const [openDelModal, setOpenDelModal] = useState<boolean>(false);
  const [activeExpenseId, setActiveExpenseId] = useState<number | null>(null);
  const totalExpenses = Array.from(expensesSource.values()).reduce(
    (acc, val) => {
      return acc + val;
    },
    0
  );

  const expenses = [
    { id: 1, name: "Food", amount: 400 },
    { id: 2, name: "Rent", amount: 800 },
    { id: 3, name: "Subscriptions", amount: 50 },
  ];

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
            - $<span className="text-2xl">1000</span>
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
            - $<span className="text-2xl">1200</span>
          </p>
          <p className="text-gray-400 text-[13px]">Last 6 months</p>
        </div>

        {/* Next income */}
        <div className="[grid-area:c] card space-y-2 bg-purple-500/15 border-purple-500/10">
          <div className="bg-purple-500/15 p-3 text-purple-300 rounded-xl w-fit">
            <LucideCalendarDays />
          </div>
          <p className="tracking-wider text-gray-400">Next Expense</p>
          <p className="font-semibold text-xl text-gray-300">
            - $<span className="text-2xl">1500</span>
          </p>
          <p className="text-gray-400 text-[13px]">Expected</p>
        </div>

        {/* Expenses sources */}
        <div className="[grid-area:d] card space-y-2 bg-orange-500/15 border-orange-500/10">
          <div className="bg-orange-500/15 p-3 text-orange-300 rounded-xl w-fit">
            <LucideWallet />
          </div>
          <p className="tracking-wider text-gray-400">Recurring Expenses</p>
          <p className="font-semibold text-xl text-gray-300">
            <span className="text-2xl">2</span>
          </p>
          <p className="text-gray-400 text-[13px]">Active</p>
        </div>

        {/* Expenses Chart */}
        <div className="[grid-area:e] card flex flex-col gap-2 justify-between ">
          <div className="flex items-center gap-2">
            <div className="bg-slate-500/15 p-3 text-slate-300 rounded-xl w-fit">
              <LucideChartLine />
            </div>
            <p className="tracking-wider text-gray-200 font-semibold">
              Expenses Graph
            </p>
          </div>
          <ExpensesLineChart />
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
          <div className="flex gap-2 flex-col sm:flex-row min-w-0">
            <ExpensesSourcesDonut />
            <div className="flex-1 space-y-2 ">
              <h2 className="font-semibold underline underline-offset-6">
                Expenses Ranking
              </h2>
              <div className="overflow-y-auto space-y-3 max-h-[400px]">
                {Array.from(expensesSource.entries()).map(([key, value]) => (
                  <div className="space-y-1" key={`income-${key}`}>
                    <div className="flex justify-between">
                      <div>{key}</div>
                      <div>{value}$</div>
                    </div>
                    <div className="bg-gray-700 h-2 rounded">
                      <div
                        className="h-full rounded bg-red-400"
                        style={{ width: `${(value * 100) / totalExpenses}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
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
                    const categoryName = categories?.find(
                      (category) => category.id === transaction.category_id
                    )?.name;
                    return (
                      <tr
                        key={transaction.id}
                        className="bg-linear-90 from-slate-900/50 to-slate-950/30 text-center border-b border-white/10">
                        <td className="py-3 truncate">{transaction.name}</td>
                        <td className="truncate">
                          {categoryName ? categoryName : "None"}
                        </td>
                        <td className="truncate">{transaction.date}</td>
                        <td className="text-red-400">
                          <span>- $</span>
                          <span className="text-xl font-semibold">
                            {centsToEuros(transaction.amount)}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
              </tbody>
            </table>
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
            {/* Expenses - 2 */}
            {expenses.map((expense) => (
              <ExpenseItem
                key={expense.id}
                expense={expense}
                activeExpenseId={activeExpenseId}
                setActiveExpenseId={setActiveExpenseId}
                setOpenDelModal={setOpenDelModal}
              />
            ))}
          </div>
        </div>

        {/* Monthly Expenses Goal */}
        <div className="[grid-area:i] card flex flex-col gap-2 justify-between ">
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
        </div>
      </div>

      {/* Delete modal */}
      <div
        className={`bg-black/40 z-50 fixed top-0 left-0 w-screen h-screen flex items-center justify-center ${
          openDelModal ? "flex opacity-100" : "hidden opacity-0"
        } transition-opacity`}>
        <div className="card space-y-2">
          <div>Do you wish to delete this expense?</div>
          <div className="flex justify-between">
            <button
              className="text-red-400 hover:text-red-600 transition-colors"
              onClick={() => setOpenDelModal(false)}>
              Cancel
            </button>
            <button className="text-gray-300 hover:text-white">Accept</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Expenses;
