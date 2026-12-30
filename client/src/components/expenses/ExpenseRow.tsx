import CategoryIcon from "../categories/CategoryIcon";
import type { Category, Transaction } from "../../types/types";
import { centsToEuros } from "../../utils/formatMoney";
import { useRef } from "react";
import { LucideSquarePen, LucideX } from "lucide-react";

interface Props {
  transaction: Transaction;
  category: Category | null;
  activeExpenseId: number | null;
  setActiveExpenseId: React.Dispatch<React.SetStateAction<number | null>>;
  startEdit: (transaction: Transaction) => void;
  setSelectedTransaction: React.Dispatch<
    React.SetStateAction<Transaction | null>
  >;
  setOpenDelModal: React.Dispatch<React.SetStateAction<boolean>>;
}

const ExpenseRow = ({
  transaction,
  category,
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
  return (
    <tr
      key={transaction.id}
      className="relative bg-linear-90 from-slate-900/50 to-slate-950/30 text-center border-b border-white/10 group"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}>
      <td className="py-3 truncate">{transaction.name}</td>
      <td className="truncate" style={{ color: category?.color ?? "white" }}>
        <div className="flex items-center justify-center gap-2">
          {category && <CategoryIcon name={category?.icon} />}
          {category?.name ? (
            category.name
          ) : (
            <p className="text-gray-400">None</p>
          )}
        </div>
      </td>
      <td className="truncate">
        {new Date(transaction.date).toLocaleDateString()}
      </td>
      <td className="text-red-400">
        <span>- $</span>
        <span className="text-xl font-semibold">
          {centsToEuros(transaction.amount)}
        </span>
      </td>
      <td className="absolute inset-y-0 right-0 p-0">
        <div className="flex h-full">
          <div
            className={`button-edit ${isActive ? "show-edit" : ""}`}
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
      </td>
    </tr>
  );
};

export default ExpenseRow;
