import { LucideHandCoins, LucideLandmark, LucideListSortDescending } from "lucide-react";
import { useState } from "react";
import CategoryItem from "./CategoryItem";

const Categories = () => {
  const [activeCategoryId, setActiveCategoryId] = useState<number | null>(null);

  const incomeCategories = [
    { id: 1, name: "Salary" },
    { id: 2, name: "Freelance" },
    { id: 3, name: "Extras" },
  ];

  const expensesCategories = [
    { id: 1, name: "Food" },
    { id: 2, name: "Rent" },
    { id: 3, name: "Subscriptions" },
  ];

  return (
    <div className="flex flex-col">
      <div className="text-center md:text-left">
        <h1 className="text-2xl font-bold">Categories</h1>
      </div>
      <div className="mt-4 categories-grid">
        {/* Income Categories */}
        <div className="[grid-area:a] card space-y-2 bg-green-500/15 border-green-500/10">
          <div className="flex items-center gap-2">
            <div className="bg-green-500/15 p-3 text-green-300 rounded-xl w-fit">
              <LucideLandmark />
            </div>
            <p className="tracking-wider text-gray-200">Income Categories</p>
          </div>
          <div className="max-h-120 overflow-auto">
            {/* Categories - 2 */}
            {incomeCategories.map((category) => (
              <CategoryItem
                key={category.id}
                category={category}
                activeCategoryId={activeCategoryId}
                setActiveCategoryId={setActiveCategoryId}
              />
            ))}
            <div className="flex justify-end mt-4">
              <button className="button-primary">+ Add</button>
            </div>
          </div>
        </div>

        {/* Income By Category */}
        <div className="[grid-area:c] card space-y-2">
          <div className="flex items-center gap-2">
            <div className="bg-slate-500/15 p-3 text-slate-300 rounded-xl w-fit">
              <LucideListSortDescending />
            </div>
            <p className="tracking-wider text-gray-200">Incomes by Category</p>
          </div>
          <div className="flex items-center py-2 gap-2">
            <label htmlFor="income-category">Select a category:</label>
            <select
              id="income-category"
              className="bg-slate-900 border border-white/10 rounded-full py-2 px-4 cursor-pointer hover:border-white/30 transition-colors outline-none focus:border-green-400">
              {incomeCategories.map((category) => (
                <option
                  key={`income-category-${category.id}`}
                  value="job"
                  className="bg-slate-900 text-white">
                  {category.name}
                </option>
              ))}
            </select>
          </div>
          <div className="max-h-120 overflow-y-auto mb-4">
            <table className="w-full table-fixed ">
              <thead className="sticky top-0 bg-slate-900 shadow-xl border-b border-white/10 z-10">
                <tr className="relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-px after:bg-white/10">
                  <th className="py-2 w-[50%] sm:w-[33.33%] ">Name</th>
                  <th className="py-2 w-[0%] sm:w-[33.33%] overflow-hidden">
                    Date
                  </th>
                  <th className="py-2 w-[50%] sm:w-[33.33%]">Amount</th>
                </tr>
              </thead>

              <tbody>
                {/* Transaction 1 */}
                <tr className="bg-linear-90 from-slate-900/50 to-slate-950/30 text-center border-b border-white/10">
                  <td className="py-3 truncate">Rent</td>
                  <td className="truncate">Dec 01</td>
                  <td className="text-green-400">
                    <span>$</span>
                    <span className="text-xl font-semibold">2000</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Expenses Categories */}
        <div className="[grid-area:b] card space-y-2 bg-red-500/15 border-red-500/10">
          <div className="flex items-center gap-2">
            <div className="bg-red-500/15 p-3 text-red-300 rounded-xl w-fit">
              <LucideHandCoins />
            </div>
            <p className="tracking-wider text-gray-200">Expenses Categories</p>
          </div>
          <div className="max-h-120 overflow-auto">
            {/* Categories - 2 */}
            {expensesCategories.map((category) => (
              <CategoryItem
                key={category.id}
                category={category}
                activeCategoryId={activeCategoryId}
                setActiveCategoryId={setActiveCategoryId}
              />
            ))}
            <div className="flex justify-end mt-4">
              <button className="button-primary">+ Add</button>
            </div>
          </div>
        </div>

        {/* Expenses By Category */}
        <div className="[grid-area:d] card space-y-2">
          <div className="flex items-center gap-2">
            <div className="bg-slate-500/15 p-3 text-slate-300 rounded-xl w-fit">
              <LucideListSortDescending />
            </div>
            <p className="tracking-wider text-gray-200">Expenses by Category</p>
          </div>
          <div className="flex items-center py-2 gap-2">
            <label htmlFor="expenses-category">Select a category:</label>
            <select
              id="expenses-category"
              className="bg-slate-900 border border-white/10 rounded-full py-2 px-4 cursor-pointer hover:border-white/30 transition-colors outline-none focus:border-red-400">
              {expensesCategories.map((category) => (
                <option
                  key={`expenses-category-${category.id}`}
                  value="job"
                  className="bg-slate-900 text-white">
                  {category.name}
                </option>
              ))}
            </select>
          </div>
          <div className="max-h-120 overflow-y-auto mb-4">
            <table className="w-full table-fixed ">
              <thead className="sticky top-0 bg-slate-900 shadow-xl border-b border-white/10 z-10">
                <tr className="relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-px after:bg-white/10">
                  <th className="py-2 w-[50%] sm:w-[33.33%] ">Name</th>
                  <th className="py-2 w-[0%] sm:w-[33.33%] overflow-hidden">
                    Date
                  </th>
                  <th className="py-2 w-[50%] sm:w-[33.33%]">Amount</th>
                </tr>
              </thead>

              <tbody>
                {/* Transaction 1 */}
                <tr className="bg-linear-90 from-slate-900/50 to-slate-950/30 text-center border-b border-white/10">
                  <td className="py-3 truncate">Rent</td>
                  <td className="truncate">Dec 01</td>
                  <td className="text-red-400">
                    <span>- $</span>
                    <span className="text-xl font-semibold">2000</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Categories;
