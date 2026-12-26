import { useRef } from "react";
import { LucideX } from "lucide-react";

interface Props {
  income: {
    id: number;
    name: string;
    amount: number;
  };
  activeIncomeId: number | null;
  setActiveIncomeId: React.Dispatch<React.SetStateAction<number | null>>;
}

const IncomeItem = ({ income, activeIncomeId, setActiveIncomeId }: Props) => {
  const touchStart = useRef<number | null>(null);

  const isActive = activeIncomeId === income.id;

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStart.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStart.current === null) return;

    const touchEnd = e.changedTouches[0].clientX;
    const difference = touchStart.current - touchEnd;

    if (difference > 50) {
      setActiveIncomeId(income.id);
    } else if (difference < -50) {
      setActiveIncomeId(null);
    }

    touchStart.current = null;
  };

  return (
    <div
      className="flex justify-between py-1 border-b border-white/10 group"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}>
      <div>
        <h3 className="font-semibold">{income.name}</h3>
        <p className="text-gray-400 text-[14px]">
          Every month · Day <span>1</span>
        </p>
      </div>

      <div className="flex">
        <div className="text-center">
          <p className="text-green-400 font-semibold">${income.amount}</p>
          <p className="text-[12px] py-1 px-2 rounded-full text-green-400 bg-green-400/50">
            Active
          </p>
        </div>

        <div
          className={`button-cross ${isActive ? "show-cross" : ""}`}
          onClick={() => console.log("Delete:", income.id)}>
          <LucideX />
        </div>
      </div>
    </div>
  );
};

export default IncomeItem;
