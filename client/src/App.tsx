import { Route, Routes } from "react-router";
import Categories from "./components/categories/Categories";
import Dashboard from "./components/dashboard/Dashboard";
import Expenses from "./components/expenses/Expenses";
import Income from "./components/income/Income";
import Navbar from "./components/Navbar";
import AddTransaction from "./components/AddTransaction";
import { useEffect, useState } from "react";
import type { Category, Transaction } from "./types/types";

const App = () => {
  const [transactions, setTransactions] = useState<Transaction[] | null>(null);
  const [categories, setCategories] = useState<Category[] | null>(null);

  const fetchCategoriesData = async () => {
    try {
      const response = await fetch("/api/categories");

      if (!response.ok) {
        throw new Error("Failed to fetch categories");
      }

      const responseData: Category[] = await response.json();

      setCategories(responseData);
    } catch (error) {
      console.error("Something went wrong fetching categories: ", error);
    }
  };

  const fetchTransactionsData = async () => {
    try {
      const response = await fetch("/api/transactions");

      if (!response.ok) {
        throw new Error("Failed to fetch transactions");
      }

      const responseData: Transaction[] = await response.json();

      setTransactions(responseData);
    } catch (error) {
      console.error("Something went wrong fetching transactions: ", error);
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      await Promise.all([fetchTransactionsData(), fetchCategoriesData()]);
    };

    fetchData();
  }, []);

  // useEffect(() => {
  //   // console.log(transactions);
  //   // console.log(categories);
  // }, [categories]);

  return (
    <div className="font-inter min-h-screen flex bg-linear-135 from-slate-950 to-slate-900 text-gray-300">
      <Navbar />
      <div className="h-full w-full p-4 pb-30 lg:pb-4">
        <Routes>
          <Route
            path="/"
            element={
              <Dashboard transactions={transactions} categories={categories} />
            }
          />
          <Route
            path="/income"
            element={
              <Income
                categories={categories}
                transactions={transactions}
                fetchTransactionsData={fetchTransactionsData}
              />
            }
          />
          <Route
            path="/expenses"
            element={
              <Expenses
                categories={categories}
                transactions={transactions}
                fetchTransactionsData={fetchTransactionsData}
              />
            }
          />
          <Route
            path="/categories"
            element={
              <Categories
                categories={categories}
                fetchCategoriesData={fetchCategoriesData}
                transactions={transactions}
              />
            }
          />
          <Route
            path="/add-transaction"
            element={
              <AddTransaction
                categories={categories}
                fetchTransactionsData={fetchTransactionsData}
              />
            }
          />
        </Routes>
      </div>
    </div>
  );
};

export default App;
