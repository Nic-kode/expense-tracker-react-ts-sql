import { useRef } from "react";
import { LucideX } from "lucide-react";

interface Props {
  category: {
    id: number;
    name: string;
  };
  activeCategoryId: number | null;
  setActiveCategoryId: React.Dispatch<React.SetStateAction<number | null>>;
}

const CategoryItem = ({
  category,
  activeCategoryId,
  setActiveCategoryId,
}: Props) => {
  const touchStart = useRef<number | null>(null);

  const isActive = activeCategoryId === category.id;

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStart.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStart.current === null) return;

    const touchEnd = e.changedTouches[0].clientX;
    const difference = touchStart.current - touchEnd;

    if (difference > 50) {
      setActiveCategoryId(category.id);
    } else if (difference < -50) {
      setActiveCategoryId(null);
    }

    touchStart.current = null;
  };

  return (
    <div
      className="flex justify-between py-4 border-b border-white/10 group"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}>
      <div>
        <h3 className="font-semibold">{category.name}</h3>
      </div>

      <div className="flex">
        <div
          className={`button-cross ${isActive ? "show-cross" : ""}`}
          onClick={() => console.log("Delete:", category.id)}>
          <LucideX />
        </div>
      </div>
    </div>
  );
};

export default CategoryItem;
