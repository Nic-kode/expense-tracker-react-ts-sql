import { useRef } from "react";
import { LucideX } from "lucide-react";

interface Props {
  expense: {
    id: number;
    name: string;
    amount: number;
  };
  activeExpenseId: number | null;
  setActiveExpenseId: React.Dispatch<React.SetStateAction<number | null>>;
  setOpenDelModal: React.Dispatch<React.SetStateAction<boolean>>;
}

const ExpenseItem = ({
  expense,
  activeExpenseId,
  setActiveExpenseId,
  setOpenDelModal,
}: Props) => {
  const touchStart = useRef<number | null>(null);

  const isActive = activeExpenseId === expense.id;

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStart.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStart.current === null) return;

    const touchEnd = e.changedTouches[0].clientX;
    const difference = touchStart.current - touchEnd;

    if (difference > 50) {
      setActiveExpenseId(expense.id);
    } else if (difference < -50) {
      setActiveExpenseId(null);
    }

    touchStart.current = null;
  };

  return (
    <div
      className="flex justify-between py-1 border-b border-white/10 group"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}>
      <div>
        <h3 className="font-semibold">{expense.name}</h3>
        <p className="text-gray-400 text-[14px]">
          Every month · Day <span>1</span>
        </p>
      </div>

      <div className="flex">
        <div className="text-center">
          <p className="text-red-400 font-semibold">- ${expense.amount}</p>
          <p className="text-[12px] py-1 px-2 rounded-full text-red-400 bg-red-400/50">
            Active
          </p>
        </div>

        <div
          className={`button-cross ${isActive ? "show-cross" : ""}`}
          onClick={() => setOpenDelModal(true)}>
          <LucideX />
        </div>
      </div>
    </div>
  );
};

export default ExpenseItem;
