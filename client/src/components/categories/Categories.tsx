import {
  LucideHandCoins,
  LucideLandmark,
  LucideListSortDescending,
} from "lucide-react";
import React, { useState } from "react";
import CategoryItem from "./CategoryItem";
import type { Category, Transaction } from "../../types/types";
import { HexColorPicker } from "react-colorful";
import IconPicker from "./IconPicker";
import { centsToEuros } from "../../utils/formatMoney";

interface Props {
  categories: Category[] | null;
  fetchCategoriesData: () => void;
  transactions: Transaction[] | null;
}

const Categories = ({
  categories,
  fetchCategoriesData,
  transactions,
}: Props) => {
  const [color, setColor] = useState<string>("#ffffff");
  const [icon, setIcon] = useState<string>("House");
  const [selectedCategoryId, setSelectedCategoryId] = useState<number | null>(
    null
  );
  const [selectedIncCategoryDisplay, setSelectedIncCategoryDisplay] = useState<
    number | null
  >(null);
  const [selectedExpCategoryDisplay, setSelectedExpCategoryDisplay] = useState<
    number | null
  >(null);
  const [openCreateModal, setCreateModal] = useState<boolean>(false);
  const [openUpdateModal, setOpenUpdateModal] = useState<boolean>(false);
  const [openDelModal, setOpenDelModal] = useState<boolean>(false);
  const [activeInCategoryId, setActiveInCategoryId] = useState<number | null>(
    null
  );

  const [category, setCategory] = useState({
    name: "",
    type: "income",
    color: "#ffffff",
    icon: "House",
  });

  const updateCategory = (field: keyof typeof category, value: string) => {
    setCategory((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const createCategory = async () => {
    try {
      const response = await fetch("/api/categories", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...category,
          color: color,
          icon: icon,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to create category");
      }

      setCreateModal(false);

      setCategory({
        name: "",
        type: "income",
        color: "#ffffff",
        icon: "House",
      });

      await fetchCategoriesData();
    } catch (error) {
      console.error("Something went wrong creating a category: ", error);
    }
  };

  const handleCreateCategory = async (e: React.FormEvent) => {
    e.preventDefault();

    await createCategory();
  };

  const updateCreatedCategory = async (id: number) => {
    try {
      const response = await fetch(`/api/categories/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...category,
          color: color,
          icon: icon,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to update category");
      }

      setOpenUpdateModal(false);

      setCategory({
        name: "",
        type: "income",
        color: "#ffffff",
        icon: "House",
      });

      await fetchCategoriesData();
    } catch (error) {
      console.error("Error updating category:", error);
    }
  };

  const startEdit = (categoryId: number) => {
    const oldCategory = categories?.find(
      (category) => category.id === categoryId
    );

    if (!oldCategory) return;

    setCategory({
      name: oldCategory.name,
      type: oldCategory.type,
      color: oldCategory.color,
      icon: oldCategory.icon,
    });

    setColor(oldCategory.color);
    setIcon(oldCategory.icon);

    setOpenUpdateModal(true);
  };

  const cancelEdit = () => {
    setCategory({
      name: "",
      type: "income",
      color: "#ffffff",
      icon: "House",
    });
    setColor("#ffffff");
    setIcon("House");
    setOpenUpdateModal(false);
  };

  const handleUpdateCategory = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!selectedCategoryId) throw new Error("Missing selected id");

    await updateCreatedCategory(selectedCategoryId);
  };

  const deleteCategory = async (id: number | null) => {
    if (!id) throw new Error("Can't delete. Missing selected id");
    try {
      const response = await fetch(`/api/categories/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Failed to delete category");
      }

      setOpenDelModal(false);

      await fetchCategoriesData();
    } catch (error) {
      console.error("Error deleting category:", error);
    }
  };

  return (
    <div className="flex flex-col">
      <div className="text-center md:text-left space-y-3 justify-between">
        <h1 className="text-2xl font-bold">Categories</h1>
        <button className="button-primary" onClick={() => setCreateModal(true)}>
          + New Category
        </button>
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
            {categories?.filter((category) => category.type === "income")
              ?.length === 0 && (
              <div className="text-gray-400">No categories yet.</div>
            )}
            {categories?.map((category) => {
              if (category.type !== "income") return null;
              return (
                <CategoryItem
                  key={category.id}
                  category={category}
                  activeCategoryId={activeInCategoryId}
                  setActiveCategoryId={setActiveInCategoryId}
                  setOpenDelModal={setOpenDelModal}
                  startEdit={startEdit}
                  setSelectedCategoryId={setSelectedCategoryId}
                />
              );
            })}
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
              value={String(selectedIncCategoryDisplay)}
              onChange={(e) =>
                setSelectedIncCategoryDisplay(
                  e.target.value === "" ? null : Number(e.target.value)
                )
              }
              className="bg-slate-900 border border-white/10 rounded-full py-2 px-4 cursor-pointer hover:border-white/30 transition-colors outline-none focus:border-green-400">
              <option value={""} className="bg-slate-900 text-white">
                All
              </option>
              {categories?.map((category) => {
                if (category.type !== "income") return null;
                return (
                  <option
                    key={`income-category-${category.id}`}
                    value={category.id}
                    className="bg-slate-900 text-white">
                    {category.name}
                  </option>
                );
              })}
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
                {transactions
                  ?.filter(
                    (trans) =>
                      trans.type === "income" &&
                      (selectedIncCategoryDisplay === null ||
                        trans.category_id === selectedIncCategoryDisplay)
                  )
                  .map((trans) => (
                    <tr
                      key={trans.id}
                      className="bg-linear-90 from-slate-900/50 to-slate-950/30 text-center border-b border-white/10">
                      <td className="py-3 truncate">{trans.name}</td>
                      <td className="truncate">
                        {new Date(trans.date).toLocaleDateString()}
                      </td>
                      <td className="text-green-400">
                        <span>$</span>
                        <span className="text-xl font-semibold">
                          {centsToEuros(trans.amount)}
                        </span>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
            {transactions?.filter(
              (trans) =>
                trans.type === "income" &&
                (selectedIncCategoryDisplay === null ||
                  trans.category_id === selectedIncCategoryDisplay)
            ).length === 0 && (
              <div className="flex items-center justify-center mt-6 w-full text-gray-400">
                No incomes for this category.
              </div>
            )}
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
            {categories?.filter((category) => category.type === "expense")
              ?.length === 0 && (
              <div className="text-gray-400">No categories yet.</div>
            )}
            {categories?.map((category) => {
              if (category.type !== "expense") return null;
              return (
                <CategoryItem
                  key={category.id}
                  category={category}
                  activeCategoryId={activeInCategoryId}
                  setActiveCategoryId={setActiveInCategoryId}
                  setOpenDelModal={setOpenDelModal}
                  startEdit={startEdit}
                  setSelectedCategoryId={setSelectedCategoryId}
                />
              );
            })}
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
            <label htmlFor="income-category">Select a category:</label>
            <select
              id="income-category"
              value={String(selectedExpCategoryDisplay)}
              onChange={(e) =>
                setSelectedExpCategoryDisplay(
                  e.target.value === "" ? null : Number(e.target.value)
                )
              }
              className="bg-slate-900 border border-white/10 rounded-full py-2 px-4 cursor-pointer hover:border-white/30 transition-colors outline-none focus:border-green-400">
              <option value={""} className="bg-slate-900 text-white">
                All
              </option>
              {categories?.map((category) => {
                if (category.type !== "expense") return null;
                return (
                  <option
                    key={`expense-category-${category.id}`}
                    value={category.id}
                    className="bg-slate-900 text-white">
                    {category.name}
                  </option>
                );
              })}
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
                {transactions
                  ?.filter(
                    (trans) =>
                      trans.type === "expense" &&
                      (selectedExpCategoryDisplay === null ||
                        trans.category_id === selectedExpCategoryDisplay)
                  )
                  .map((trans) => (
                    <tr
                      key={trans.id}
                      className="bg-linear-90 from-slate-900/50 to-slate-950/30 text-center border-b border-white/10">
                      <td className="py-3 truncate">{trans.name}</td>
                      <td className="truncate">
                        {new Date(trans.date).toLocaleDateString()}
                      </td>
                      <td className="text-red-400">
                        <span>- $</span>
                        <span className="text-xl font-semibold">
                          {centsToEuros(trans.amount)}
                        </span>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
            {transactions?.filter(
              (trans) =>
                trans.type === "expense" &&
                (selectedExpCategoryDisplay === null ||
                  trans.category_id === selectedExpCategoryDisplay)
            ).length === 0 && (
              <div className="flex items-center justify-center mt-6 w-full text-gray-400">
                No expenses for this category.
              </div>
            )}
          </div>
        </div>
      </div>
      {/* Create New Category Modal */}
      <div
        className={`bg-black/40 backdrop-blur-[2px] p-4 justify-center z-50 fixed inset-0 overflow-y-auto ${
          openCreateModal ? "flex opacity-100" : "hidden opacity-0"
        } transition-opacity`}>
        <div className="my-auto">
          <form
            className="card bg-linear-135 from-slate-900/50 to-slate-600/25 space-y-4"
            onSubmit={handleCreateCategory}>
            <div className="font-semibold text-center">Create a Category</div>
            <div className="flex flex-col gap-2">
              <label htmlFor="name">Category Name</label>
              <input
                type="text"
                value={category.name}
                onChange={(e) => updateCategory("name", e.target.value)}
                placeholder="name"
                className="border border-white/10 hover:border-white/3 transition-colors outline-none focus:border-white p-2 rounded"
                required
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="type">Type</label>
              <select
                id="type"
                required
                value={category.type}
                onChange={(e) => updateCategory("type", e.target.value)}
                className="bg-slate-900 border border-white/10 rounded p-2.5 cursor-pointer hover:border-white/30 transition-colors outline-none focus:border-white">
                <option value="income" className="bg-slate-900 text-white">
                  Income
                </option>
                <option value="expense" className="bg-slate-900 text-white">
                  Expense
                </option>
              </select>
            </div>

            <div className="flex flex-col justify-center gap-2">
              <label>Pick a color</label>
              <HexColorPicker
                color={color}
                onChange={setColor}
                className="mx-auto"
              />
            </div>

            <div className="flex flex-col justify-center gap-2">
              <label>Pick an icon</label>
              <IconPicker value={icon} onChange={setIcon} />
            </div>

            <div className="flex justify-between gap-2">
              <button
                type="button"
                className="button-cancel"
                onClick={() => setCreateModal(false)}>
                Cancel
              </button>
              <button type="submit" className="button-accept">
                Create
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* UpdateModal */}
      <div
        className={`bg-black/40 backdrop-blur-[2px] p-4 justify-center z-50 fixed inset-0 overflow-y-auto ${
          openUpdateModal ? "flex opacity-100" : "hidden opacity-0"
        } transition-opacity`}>
        <div className="my-auto">
          <form
            className="card bg-linear-135 from-slate-900/50 to-slate-600/25 space-y-4"
            onSubmit={handleUpdateCategory}>
            <div className="font-semibold text-center">Update a Category</div>
            <div className="flex flex-col gap-2">
              <label htmlFor="name">New Category Name</label>
              <input
                type="text"
                value={category.name}
                onChange={(e) => updateCategory("name", e.target.value)}
                placeholder="name"
                className="border border-white/10 hover:border-white/3 transition-colors outline-none focus:border-white p-2 rounded"
                required
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="type">Type</label>
              <select
                id="type"
                required
                value={category.type}
                onChange={(e) => updateCategory("type", e.target.value)}
                className="bg-slate-900 border border-white/10 rounded p-2.5 cursor-pointer hover:border-white/30 transition-colors outline-none focus:border-white">
                <option value="income" className="bg-slate-900 text-white">
                  Income
                </option>
                <option value="expense" className="bg-slate-900 text-white">
                  Expense
                </option>
              </select>

              <div className="flex flex-col justify-center gap-2">
                <label>Pick a new color</label>
                <HexColorPicker
                  color={color}
                  onChange={setColor}
                  className="mx-auto"
                />
              </div>

              <div className="flex flex-col justify-center gap-2">
                <label>Pick an icon</label>
                <IconPicker value={icon} onChange={setIcon} />
              </div>
            </div>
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
          <div>Do you wish to delete this category?</div>
          <div className="flex justify-between gap-2">
            <button
              className="button-cancel"
              onClick={() => {
                setOpenDelModal(false);
                setSelectedCategoryId(null);
              }}>
              Cancel
            </button>
            <button
              className="button-accept"
              onClick={() => deleteCategory(selectedCategoryId)}>
              Accept
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Categories;
