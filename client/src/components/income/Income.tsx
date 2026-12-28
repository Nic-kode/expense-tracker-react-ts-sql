import {
  LucideBanknoteArrowUp,
  LucideCalendarDays,
  LucideCalendarSync,
  LucideChartLine,
  LucideClipboardClock,
  LucideGoal,
  LucideLandmark,
  LucideTrendingUp,
  LucideWallet,
} from "lucide-react";
import { IncomeLineChart } from "./IncomeLineChart";
import { IncomeSourcesDonut } from "./IncomeSourcesDonut";
import { incomeSource } from "../../constants/dummydata";
import IncomeItem from "./IncomeItem";
import { useState } from "react";
import type { Category, Transaction } from "../../types/types";
import { centsToEuros } from "../../utils/formatMoney";

interface Props {
  categories: Category[] | null;
  transactions: Transaction[] | null;
}

const Income = ({ categories, transactions }: Props) => {
  const [activeIncomeId, setActiveIncomeId] = useState<number | null>(null);
  const totalIncome = Array.from(incomeSource.values()).reduce((acc, val) => {
    return acc + val;
  }, 0);

  const income = [
    { id: 1, name: "Salary", amount: 2000 },
    { id: 2, name: "Freelance", amount: 500 },
    { id: 3, name: "Other", amount: 50 },
  ];

  return (
    <div className="flex flex-col">
      <div className="text-center md:text-left">
        <h1 className="text-2xl font-bold">Income</h1>
        <p className="text-gray-400">Overview</p>
      </div>
      <div className="mt-4 income-grid">
        {/* Total Income */}
        <div className="[grid-area:a] card space-y-2 bg-green-500/15 border-green-500/10">
          <div className="bg-green-500/15 p-3 text-green-300 rounded-xl w-fit">
            <LucideLandmark />
          </div>
          <p className="tracking-wider text-gray-400">Total Income</p>
          <p className="font-semibold text-xl text-green-400">
            $<span className="text-2xl">3000</span>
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
            $<span className="text-2xl">2000</span>
          </p>
          <p className="text-gray-400 text-[13px]">Last 6 months</p>
        </div>

        {/* Next income */}
        <div className="[grid-area:c] card space-y-2 bg-purple-500/15 border-purple-500/10">
          <div className="bg-purple-500/15 p-3 text-purple-300 rounded-xl w-fit">
            <LucideCalendarDays />
          </div>
          <p className="tracking-wider text-gray-400">Next Income</p>
          <p className="font-semibold text-xl text-gray-300">
            $<span className="text-2xl">1500</span>
          </p>
          <p className="text-gray-400 text-[13px]">Expected</p>
        </div>

        {/* Income sources */}
        <div className="[grid-area:d] card space-y-2 bg-yellow-500/15 border-yellow-500/10">
          <div className="bg-yellow-500/15 p-3 text-yellow-300 rounded-xl w-fit">
            <LucideWallet />
          </div>
          <p className="tracking-wider text-gray-400">Income Sources</p>
          <p className="font-semibold text-xl text-gray-300">
            <span className="text-2xl">4</span>
          </p>
          <p className="text-gray-400 text-[13px]">Active sources</p>
        </div>

        {/* Income Chart */}
        <div className="[grid-area:e] card flex flex-col gap-2 justify-between ">
          <div className="flex items-center gap-2">
            <div className="bg-slate-500/15 p-3 text-slate-300 rounded-xl w-fit">
              <LucideChartLine />
            </div>
            <p className="tracking-wider text-gray-200 font-semibold">
              Income Graph
            </p>
          </div>
          <IncomeLineChart />
        </div>

        {/* Income Sources Donut */}
        <div className="[grid-area:f] card space-y-2 ">
          <div className="flex items-center gap-2">
            <div className="bg-slate-500/15 p-3 text-slate-300 rounded-xl w-fit">
              <LucideBanknoteArrowUp />
            </div>
            <p className="tracking-wider text-gray-200 font-semibold">
              Income Sources
            </p>
          </div>
          <div className="flex gap-2 flex-col sm:flex-row min-w-0">
            <IncomeSourcesDonut />
            <div className="flex-1 space-y-2 ">
              <h2 className="font-semibold underline underline-offset-6">
                Income Ranking
              </h2>
              <div className="overflow-y-auto space-y-3 max-h-[400px]">
                {Array.from(incomeSource.entries()).map(([key, value]) => (
                  <div className="space-y-1" key={`income-${key}`}>
                    <div className="flex justify-between">
                      <div>{key}</div>
                      <div>{value}$</div>
                    </div>
                    <div className="bg-gray-700 h-2 rounded">
                      <div
                        className="h-full rounded bg-green-400"
                        style={{ width: `${(value * 100) / totalIncome}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Income History */}
        <div className="[grid-area:g] card p-0 space-y-2">
          <div className="flex items-center gap-2 border-b border-white/10 p-5">
            <div className="bg-slate-500/15 p-3 text-slate-300 rounded-xl w-fit">
              <LucideClipboardClock />
            </div>
            <p className="tracking-wider font-semibold text-gray-200">
              Income History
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
                  ?.filter((transaction) => transaction.type === "income")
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
                        <td className="text-green-400">
                          <span>$</span>
                          <span className="text-xl font-semibold">
                            {centsToEuros(transaction.amount)}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                {/* Transaction 1 */}
              </tbody>
            </table>
          </div>
        </div>

        {/* Recurring Income */}
        <div className="[grid-area:h] card flex flex-col gap-2 justify-between ">
          <div className="flex items-center gap-2">
            <div className="bg-slate-500/15 p-3 text-slate-300 rounded-xl w-fit">
              <LucideCalendarSync />
            </div>
            <p className="tracking-wider text-gray-200 font-semibold">
              Recurring Income
            </p>
          </div>

          <div className="max-h-120 overflow-auto">
            {income.map((income) => (
              <IncomeItem
                key={income.id}
                income={income}
                activeIncomeId={activeIncomeId}
                setActiveIncomeId={setActiveIncomeId}
              />
            ))}
          </div>
        </div>

        {/* Monthly Income Goal */}
        <div className="[grid-area:i] card flex flex-col gap-2 justify-between ">
          <div className="flex items-center gap-2">
            <div className="bg-slate-500/15 p-3 text-slate-300 rounded-xl w-fit">
              <LucideGoal />
            </div>
            <p className="tracking-wider text-gray-200 font-semibold">
              Monthly Income Goal
            </p>
          </div>
          <div className="space-y-1">
            <div className="font-semibold text-green-400 text-right">
              $3000 / $4000
            </div>
            <div className="bg-gray-700 h-2 rounded">
              <div className="w-[75%] h-full rounded bg-green-400" />
            </div>
            <div className="text-gray-400 text-[14px]">
              75% of your monthly target
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Income;
