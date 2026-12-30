import {
  LucideChartPie,
  LucideChevronLeft,
  LucideChevronRight,
  LucideDollarSign,
  LucidePiggyBank,
  LucideRotateCwClock,
  LucideTrendingDown,
  LucideTrendingUp,
} from "lucide-react";
import { useState } from "react";
import { SpendingPieChart } from "./SpendingPieChart";
import type { Category, Transaction } from "../../types/types";
import { centsToEuros } from "../../utils/formatMoney";

interface Props {
  transactions: Transaction[] | null;
  categories: Category[] | null;
}

const Dashboard = ({ transactions, categories }: Props) => {
  const [isSelectedAllTime, setIsSelectedAllTime] = useState(false);
  const [selectedDate, setSelectedDate] = useState(() => new Date());

  const currentMonth = selectedDate.getMonth();
  const currentYear = selectedDate.getFullYear();

  const monthName = selectedDate.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  const changeMonth = (amount: number) => {
    setSelectedDate((prev) => {
      const newDate = new Date(prev);
      newDate.setMonth(newDate.getMonth() + amount);
      return newDate;
    });
  };

  const filteredTransactions = isSelectedAllTime
    ? transactions
    : transactions?.filter((trans) => {
        const date = new Date(trans.date);

        return (
          date.getMonth() === currentMonth && date.getFullYear() === currentYear
        );
      });

  const totalIncome =
    filteredTransactions
      ?.filter((trans) => trans.type === "income")
      .reduce((acc, trans) => acc + trans.amount, 0) ?? 0;

  const totalExpenses =
    filteredTransactions
      ?.filter((trans) => trans.type === "expense")
      .reduce((acc, trans) => acc + trans.amount, 0) ?? 0;

  const totalSavings = totalIncome - totalExpenses;

  const totalSavingsRate =
    totalIncome > 0 ? (totalSavings * 100) / totalIncome : 0;

  return (
    <div className="flex flex-col">
      {/* Top */}
      <div className="flex flex-col md:flex-row justify-between gap-4 items-center">
        <div className="text-center md:text-left">
          <h1 className="text-2xl font-bold">Financial Dashboard</h1>
          <p className="text-gray-400">
            Overview for{" "}
            <span>{isSelectedAllTime ? "All time" : monthName}</span>
          </p>
        </div>
        {/* Date Selector */}
        <div className="flex flex-col min-[400px]:flex-row w-fit bg-slate-800/40 rounded-xl border border-white/10">
          <div className="flex items-center gap-3 text-gray-400 min-[400px]:border-r border-b min-[400px]:border-b-0 p-2.5 border-white/10">
            <LucideChevronLeft
              className={`transition-colors ${
                isSelectedAllTime
                  ? "opacity-30 pointer-events-none"
                  : "hover:text-white cursor-pointer"
              }`}
              onClick={() => changeMonth(-1)}
            />

            <span className="text-white w-32 text-center capitalize">
              {isSelectedAllTime ? "All time" : monthName}
            </span>

            <LucideChevronRight
              className={`transition-colors ${
                isSelectedAllTime
                  ? "opacity-30 pointer-events-none"
                  : "hover:text-white cursor-pointer"
              }`}
              onClick={() => changeMonth(1)}
            />
          </div>

          <div className="grid grid-cols-[1fr_auto_1fr] gap-3 text-gray-400 p-1.5">
            <div
              className={`text-center whitespace-nowrap transition-all cursor-pointer py-1 px-2 border border-transparent rounded hover:text-white ${
                !isSelectedAllTime
                  ? "bg-blue-500/20 shadow-sm border-white/10 text-white"
                  : ""
              }`}
              onClick={() => setIsSelectedAllTime(false)}>
              Month
            </div>

            <div className="border-l border-white/10" />

            <div
              className={`text-center whitespace-nowrap transition-all cursor-pointer py-1 px-2 border border-transparent rounded hover:text-white ${
                isSelectedAllTime
                  ? "bg-blue-500/20 shadow-sm text-white border-white/10"
                  : ""
              }`}
              onClick={() => setIsSelectedAllTime(true)}>
              All Time
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="mt-4 dashboard-grid">
        {/* Income */}
        <div className="[grid-area:a] card space-y-2 bg-green-500/15 border-green-500/10">
          <div className="bg-green-500/15 p-3 text-green-300 rounded-xl w-fit">
            <LucideTrendingUp />
          </div>
          <p className="tracking-wider text-gray-400">Total Income</p>
          <p className="font-semibold text-xl">
            $<span className="text-2xl">{centsToEuros(totalIncome ?? 0)}</span>
          </p>
        </div>

        {/* Expenses */}
        <div className="[grid-area:b] card space-y-2 bg-red-500/15 border-red-500/10">
          <div className="bg-red-500/15 p-3 text-red-300 rounded-xl w-fit">
            <LucideTrendingDown />
          </div>
          <p className="tracking-wider text-gray-400">Total Expenses</p>
          <p className="font-semibold text-xl text-gray-300">
            {totalExpenses ?? 0 > 0 ? (
              <>
                -$
                <span className="text-2xl">
                  {centsToEuros(totalExpenses ?? 0)}
                </span>
              </>
            ) : (
              <>
                $<span className="text-2xl">{totalExpenses}</span>
              </>
            )}
          </p>
        </div>

        {/* Savings */}
        <div className="[grid-area:c] card space-y-2 bg-blue-500/15 border-blue-500/10">
          <div className="bg-blue-500/15 p-3 text-blue-300 rounded-xl w-fit">
            <LucidePiggyBank />
          </div>
          <p className="tracking-wider text-gray-400">Net Savings</p>
          {totalSavings !== 0 ? (
            totalSavings > 0 ? (
              <p className="font-semibold text-xl text-green-400">
                $
                <span className="text-2xl 0">{centsToEuros(totalSavings)}</span>
              </p>
            ) : (
              <p className="font-semibold text-xl text-red-400">
                -$
                <span className="text-2xl 0">
                  {centsToEuros(Math.abs(totalSavings))}
                </span>
              </p>
            )
          ) : (
            <p className="font-semibold text-xl text-gray-300">
              $<span className="text-2xl 0">{totalSavings}</span>
            </p>
          )}
        </div>

        {/* Savings rate */}
        <div className="[grid-area:d] card space-y-2 bg-yellow-500/15 border-yellow-500/10 ">
          <div className="bg-yellow-500/15 p-3 text-yellow-300 rounded-xl w-fit">
            <LucideDollarSign />
          </div>
          <p className="tracking-wider text-gray-400">Savings rate</p>
          <p className="font-semibold text-xl text-gray-300">
            <span className="text-2xl">{totalSavingsRate.toFixed(2)}</span>%
          </p>
        </div>

        {/* Expenses chart */}
        <div className="[grid-area:e] card space-y-2">
          <div className="flex items-center gap-2">
            <div className="bg-slate-500/15 p-3 text-slate-300 rounded-xl w-fit">
              <LucideChartPie />
            </div>
            <p className="tracking-wider font-semibold text-gray-200">
              Spending by Category
            </p>
          </div>
          <div className="">
            <SpendingPieChart
              transactions={transactions}
              categories={categories}
            />
          </div>
        </div>

        {/* Budgets */}
        {/* <div className="[grid-area:f] card space-y-2">
          <div className="flex items-center gap-2">
            <div className="bg-slate-500/15 p-3 text-slate-300 rounded-xl w-fit">
              <LucideCalculator />
            </div>
            <p className="tracking-wider font-semibold text-gray-200">
              Budgets
            </p>
          </div>
          <div className="overflow-y-auto space-y-3">
            <div className="space-y-1">
              <div className="flex justify-between">
                <div>This is a budget</div>
                <div className="font-semibold">100 / 200</div>
              </div>
              <div className="bg-gray-700 h-2 rounded">
                <div className="w-[20%] h-full rounded bg-green-400" />
              </div>
            </div>
          </div>
        </div> */}

        {/* Recent Transactions */}
        <div className="[grid-area:g] card p-0 space-y-2">
          <div className="flex items-center gap-2 border-b border-white/10 p-5">
            <div className="bg-slate-500/15 p-3 text-slate-300 rounded-xl w-fit">
              <LucideRotateCwClock />
            </div>
            <p className="tracking-wider font-semibold text-gray-200">
              Recent Transactions
            </p>
          </div>

          {/* Transactions container */}
          <div className="max-h-120 overflow-y-auto mb-4">
            <table className="w-full table-fixed ">
              <thead className="sticky top-0 bg-slate-900 shadow-xl border-b border-white/10 z-10">
                <tr className="relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-px after:bg-white/10">
                  <th className="py-2 w-[50%] sm:w-[30%] ">Name</th>
                  <th className="py-2 w-[0%] sm:w-[50%] overflow-hidden">
                    Description
                  </th>
                  <th className="py-2 w-[50%] sm:w-[20%]">Amount</th>
                </tr>
              </thead>

              <tbody>
                {/* Transaction 1 */}
                {transactions?.map((transaction) => (
                  <tr
                    key={`transaction-${transaction.id}`}
                    className="bg-linear-90 from-slate-900/50 to-slate-950/30 text-center border-b border-white/10">
                    <td className="py-3 truncate">{transaction.name}</td>
                    <td className="truncate text-gray-400">
                      {transaction.description}
                    </td>
                    <td
                      className={` ${
                        transaction.type === "income"
                          ? "text-green-400"
                          : "text-red-400"
                      }`}>
                      {" "}
                      {transaction.type === "income" ? (
                        <span>$</span>
                      ) : (
                        <span>- $</span>
                      )}
                      <span className="text-xl font-semibold">
                        {centsToEuros(transaction.amount)}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {transactions?.length === 0 && (
              <div className="text-center p-2 mt-2 text-gray-400">
                No transactions yet.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
