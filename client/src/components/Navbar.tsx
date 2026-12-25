import {
  LucideHandCoins,
  LucideLandmark,
  LucideListSortDescending,
  LucideQrCode,
} from "lucide-react";
import { NavLink } from "react-router";

const Navbar = () => {
  return (
    <nav className="space-y-4 p-3 bg-black/20 border-r border-white/10">
      <div className="space-y-1">
        <h1 className="text-2xl font-bold tracking-wider bg-linear-90 from-blue-400 to-blue-200 bg-clip-text text-transparent">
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
          <LucideQrCode />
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
      </div>
    </nav>
  );
};

export default Navbar;
