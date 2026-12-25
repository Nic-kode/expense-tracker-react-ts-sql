import {
  LucideChevronLeft,
  LucideChevronRight,
  LucideDollarSign,
  LucidePiggyBank,
  LucideTrendingDown,
  LucideTrendingUp,
} from "lucide-react";
import { useState } from "react";

const Dashboard = () => {
  const [isSelectedAllTime, setIsSelectedAllTime] = useState<boolean>(false);
  return (
    <div className="flex flex-col">
      {/* Top */}
      <div className="flex flex-col sm:flex-row justify-between gap-4 items-center">
        <div>
          <h1 className="text-xl font-bold">Financial Dashboard</h1>
          <p className="text-gray-400">
            Overview for <span>All time</span>
          </p>
        </div>
        {/* Date Selector */}
        <div className=" flex flex-col min-[400px]:flex-row w-fit bg-slate-800/40  rounded-xl border border-white/10 ">
          <div className="flex items-center gap-3 text-gray-400 min-[400px]:border-r border-b min-[400px]:border-b-0 p-2.5 border-white/10">
            <LucideChevronLeft className="hover:text-white transition-colors cursor-pointer" />
            <span className="text-white w-25 text-center">All time</span>
            <LucideChevronRight className="hover:text-white transition-colors cursor-pointer" />
          </div>
          <div className="grid grid-cols-[1fr_auto_1fr] gap-3 text-gray-400 p-1.5">
            <div
              className={`text-center whitespace-nowrap transition-all cursor-pointer py-1 px-2 border border-transparent rounded ${
                isSelectedAllTime
                  ? ""
                  : "bg-blue-500/20 shadow-sm border-white/10 text-white"
              }`}
              onClick={() => setIsSelectedAllTime(false)}>
              Month
            </div>

            <div className="border-l border-white/10" />

            <div
              className={`text-center whitespace-nowrap transition-all cursor-pointer py-1 px-2 border border-transparent rounded ${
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
        <div className="[grid-area:a] p-4 space-y-2 bg-green-500/15 border-2 border-green-500/10 rounded-xl">
          <div className="bg-green-500/15 p-3 text-green-300 rounded-xl w-fit">
            <LucideTrendingUp />
          </div>
          <p className="tracking-wider text-gray-400">Total Income</p>
          <p className="font-semibold text-xl">
            $<span className="text-2xl">3000</span>
          </p>
        </div>

        {/* Expenses */}
        <div className="[grid-area:b] p-4 space-y-2 bg-red-500/15 border-2 border-red-500/10 rounded-xl">
          <div className="bg-red-500/15 p-3 text-red-300 rounded-xl w-fit">
            <LucideTrendingDown />
          </div>
          <p className="tracking-wider text-gray-400">Total Expenses</p>
          <p className="font-semibold text-xl text-gray-300">
            $<span className="text-2xl">1000</span>
          </p>
        </div>

        {/* Savings */}
        <div className="[grid-area:c] p-4 space-y-2 bg-blue-500/15 border-2 border-blue-500/10 rounded-xl">
          <div className="bg-blue-500/15 p-3 text-blue-300 rounded-xl w-fit">
            <LucidePiggyBank />
          </div>
          <p className="tracking-wider text-gray-400">Net Savings</p>
          <p className="font-semibold text-xl text-gray-300">
            $<span className="text-2xl">1000</span>
          </p>
        </div>

        {/* Savings rate */}
        <div className="[grid-area:d] p-4 space-y-2 bg-yellow-500/15 border-2 border-yellow-500/10 rounded-xl">
          <div className="bg-yellow-500/15 p-3 text-yellow-300 rounded-xl w-fit">
            <LucideDollarSign />
          </div>
          <p className="tracking-wider text-gray-400">Net Savings</p>
          <p className="font-semibold text-xl text-gray-300">
            <span className="text-2xl">66.6</span>%
          </p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
