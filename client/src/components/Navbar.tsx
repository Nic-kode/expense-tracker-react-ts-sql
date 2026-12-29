import {
  LucideHandCoins,
  LucideLandmark,
  LucideLayoutGrid,
  LucideListSortDescending,
  LucideMenu,
  LucidePlus,
} from "lucide-react";
import { useState } from "react";
import { NavLink } from "react-router";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState<boolean>(false);
  return (
    <>
      {/* Big Screens */}
      <nav className="hidden lg:block sticky top-0 h-screen space-y-4 p-3 bg-black/20 border-r border-white/10">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold tracking-wider bg-linear-90 from-blue-400 to-blue-200 bg-clip-text text-transparent whitespace-nowrap">
            Expense Tracker
          </h1>
          <p className="text-sm text-gray-400">Manage your finances</p>
        </div>
        <div className="flex flex-col gap-2">
          <NavLink
            to={"/"}
            className={({ isActive }) =>
              `flex items-center p-4 gap-2 font-semibold border rounded-xl
            transition-all duration-300 ease-in-out
            ${
              isActive
                ? "selected text-white border-blue-400/20 bg-blue-500/10"
                : "text-gray-400 border-transparent hover:text-white hover:bg-white/5"
            }`
            }>
            <LucideLayoutGrid />
            Dashboard
          </NavLink>
          <NavLink
            to={"/income"}
            className={({ isActive }) =>
              `flex items-center p-4 gap-2 font-semibold border rounded-xl
            transition-all duration-300 ease-in-out
            ${
              isActive
                ? "selected text-white border-blue-400/20 bg-blue-500/10"
                : "text-gray-400 border-transparent hover:text-white hover:bg-white/5"
            }`
            }>
            <LucideLandmark />
            Income
          </NavLink>
          <NavLink
            to={"/expenses"}
            className={({ isActive }) =>
              `flex items-center p-4 gap-2 font-semibold border rounded-xl
            transition-all duration-300 ease-in-out
            ${
              isActive
                ? "selected text-white border-blue-400/20 bg-blue-500/10"
                : "text-gray-400 border-transparent hover:text-white hover:bg-white/5"
            }`
            }>
            <LucideHandCoins />
            Expenses
          </NavLink>
          <NavLink
            to={"/categories"}
            className={({ isActive }) =>
              `flex items-center p-4 gap-2 font-semibold border rounded-xl
            transition-all duration-300 ease-in-out
            ${
              isActive
                ? "selected text-white border-blue-400/20 bg-blue-500/10"
                : "text-gray-400 border-transparent hover:text-white hover:bg-white/5"
            }`
            }>
            <LucideListSortDescending />
            Categories
          </NavLink>
          <NavLink
            to={"/add-transaction"}
            className={({ isActive }) =>
              `flex items-center p-4 gap-2 font-semibold border rounded-xl
            transition-all duration-300 ease-in-out whitespace-nowrap
            ${
              isActive
                ? "selected text-white border-blue-400/20 bg-blue-500/10"
                : "text-gray-400 border-transparent hover:text-white hover:bg-white/5"
            }`
            }>
            <LucidePlus />
            New Transaction
          </NavLink>
        </div>
      </nav>

      {/* Small Screens */}
      <nav className="z-50  fixed lg:hidden bottom-0 left-1/2 -translate-x-1/2 mb-10">
        <div className="bg-black/20 border border-white/10 rounded-xl overflow-hidden p-4 backdrop-blur-3xl ">
          <div
            className={`flex flex-col  gap-2 overflow-hidden transition-all duration-400 ease-in-out ${
              menuOpen
                ? "max-h-96 max-w-96 opacity-100 mb-5"
                : "max-h-0 max-w-0 opacity-0 mb-0"
            }`}>
            <NavLink
              to={"/"}
              className={({ isActive }) =>
                `flex items-center p-4 gap-2 font-semibold border rounded-xl
            transition-all duration-300 ease-in-out
            ${
              isActive
                ? "selected text-white border-blue-400/20 bg-blue-500/10"
                : "text-gray-400 border-transparent hover:text-white hover:bg-white/5"
            }`
              }>
              <LucideLayoutGrid />
              Dashboard
            </NavLink>
            <NavLink
              to={"/income"}
              className={({ isActive }) =>
                `flex items-center p-4 gap-2 font-semibold border rounded-xl
            transition-all duration-300 ease-in-out
            ${
              isActive
                ? "selected text-white border-blue-400/20 bg-blue-500/10"
                : "text-gray-400 border-transparent hover:text-white hover:bg-white/5"
            }`
              }>
              <LucideLandmark />
              Income
            </NavLink>
            <NavLink
              to={"/expenses"}
              className={({ isActive }) =>
                `flex items-center p-4 gap-2 font-semibold border rounded-xl
            transition-all duration-300 ease-in-out
            ${
              isActive
                ? "selected text-white border-blue-400/20 bg-blue-500/10"
                : "text-gray-400 border-transparent hover:text-white hover:bg-white/5"
            }`
              }>
              <LucideHandCoins />
              Expenses
            </NavLink>
            <NavLink
              to={"/categories"}
              className={({ isActive }) =>
                `flex items-center p-4 gap-2 font-semibold border rounded-xl
            transition-all duration-300 ease-in-out
            ${
              isActive
                ? "selected text-white border-blue-400/20 bg-blue-500/10"
                : "text-gray-400 border-transparent hover:text-white hover:bg-white/5"
            }`
              }>
              <LucideListSortDescending />
              Categories
            </NavLink>
            <NavLink
              to={"/add-transaction"}
              className={({ isActive }) =>
                `flex items-center p-4 gap-2 font-semibold border rounded-xl
            transition-all duration-300 ease-in-out
            ${
              isActive
                ? "selected text-white border-blue-400/20 bg-blue-500/10"
                : "text-gray-400 border-transparent hover:text-white hover:bg-white/5"
            }`
              }>
              <LucidePlus />
              New Transaction
            </NavLink>
          </div>
          <p
            className="cursor-pointer w-fit mx-auto text-gray-400 hover:text-white transition-colors"
            onClick={() => setMenuOpen((prev) => !prev)}>
            <LucideMenu
              className={`transition-transform duration-300 ${
                menuOpen ? "rotate-90" : "rotate-0"
              }`}
            />
          </p>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
