import { useRef } from "react";
import { LucideSquarePen, LucideX } from "lucide-react";
import type { Transaction } from "../../types/types";
import { centsToEuros } from "../../utils/formatMoney";

interface Props {
  transaction: Transaction;
  activeExpenseId: number | null;
  setActiveExpenseId: React.Dispatch<React.SetStateAction<number | null>>;
  startEdit: (transaction: Transaction) => void;
  setSelectedTransaction: React.Dispatch<
    React.SetStateAction<Transaction | null>
  >;
  setOpenDelModal: React.Dispatch<React.SetStateAction<boolean>>;
}

const ExpenseItem = ({
  transaction,
  activeExpenseId,
  setActiveExpenseId,
  startEdit,
  setSelectedTransaction,
  setOpenDelModal,
}: Props) => {
  const touchStart = useRef<number | null>(null);

  const isActive = activeExpenseId === transaction.id;

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStart.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStart.current === null) return;

    const touchEnd = e.changedTouches[0].clientX;
    const difference = touchStart.current - touchEnd;

    if (difference > 50) {
      setActiveExpenseId(transaction.id);
    } else if (difference < -50) {
      setActiveExpenseId(null);
    }

    touchStart.current = null;
  };

  const date = new Date(transaction.next_payment_date ?? "");

  const formattedWeeklyDate = date.toLocaleDateString("en-GB", {
    month: "short",
    weekday: "short",
    day: "numeric",
  });

  const formattedMonthlyDate = date.toLocaleDateString("en-GB", {
    month: "short",
    weekday: "short",
    day: "numeric",
  });

  const formattedQuarterlyDate = date.toLocaleDateString();
  const formattedYearlyDate = date.toLocaleDateString();

  return (
    <div
      className="relative flex justify-between py-1 border-b border-white/10 group"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}>
      <div>
        <h3 className="font-semibold">{transaction.name}</h3>
        <p className="text-gray-400 text-[14px]">
          {transaction.recurrence_type &&
            transaction.recurrence_type.charAt(0).toUpperCase() +
              transaction.recurrence_type.slice(1)}{" "}
          · Next Payment{" >"}{" "}
          {transaction.recurrence_type === "daily" && "Tomorrow"}
          {transaction.recurrence_type === "weekly" && formattedWeeklyDate}
          {transaction.recurrence_type === "monthly" && formattedMonthlyDate}
          {transaction.recurrence_type === "quarterly" &&
            formattedQuarterlyDate}
          {transaction.recurrence_type === "yearly" && formattedYearlyDate}
        </p>
      </div>

      <div className="flex">
        <div className="text-center">
          <p className="text-red-400 font-semibold">
            - ${centsToEuros(transaction.amount)}
          </p>
          <p className="text-[12px] py-1 px-2 rounded-full text-red-400 bg-red-400/50">
            Active
          </p>
        </div>
      </div>
      {/* Controls */}
      <div className="absolute flex inset-y-0 right-0">
        <div
          className={`button-edit ml-0 ${isActive ? "show-edit" : ""}`}
          onClick={() => startEdit(transaction)}>
          <LucideSquarePen />
        </div>
        <div
          className={`button-cross ${isActive ? "show-cross" : ""}`}
          onClick={() => {
            setSelectedTransaction(transaction);
            setOpenDelModal(true);
          }}>
          <LucideX />
        </div>
      </div>
    </div>
  );
};

export default ExpenseItem;
