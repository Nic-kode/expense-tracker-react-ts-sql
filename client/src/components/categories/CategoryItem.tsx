import { useRef } from "react";
import { LucideSquarePen, LucideX } from "lucide-react";

interface Props {
  category: {
    id: number;
    name: string;
  };
  activeCategoryId: number | null;
  setActiveCategoryId: React.Dispatch<React.SetStateAction<number | null>>;
  setOpenDelModal: React.Dispatch<React.SetStateAction<boolean>>;
  setSelectedCategoryId: React.Dispatch<React.SetStateAction<number | null>>;
  startEdit: (id: number) => void;
}

const CategoryItem = ({
  category,
  activeCategoryId,
  setActiveCategoryId,
  setOpenDelModal,
  startEdit,
  setSelectedCategoryId,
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
      className="flex justify-between border-b border-white/10 group"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}>
      <div className="py-4">
        <h3 className="font-semibold">{category.name}</h3>
      </div>

      <div className="flex">
        <div
          className={`button-edit ${isActive ? "show-edit" : ""}`}
          onClick={() => {
            setSelectedCategoryId(category.id);
            startEdit(category.id);
          }}>
          <LucideSquarePen />
        </div>
        <div
          className={`button-cross ${isActive ? "show-cross" : ""}`}
          onClick={() => {
            setOpenDelModal(true);
            setSelectedCategoryId(category.id);
          }}>
          <LucideX />
        </div>
      </div>
    </div>
  );
};

export default CategoryItem;
