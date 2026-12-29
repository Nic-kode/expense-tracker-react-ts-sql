import { availableIcons } from "../../constants/icons";

interface Props {
  name: string;
}

const CategoryIcon = ({ name }: Props) => {
  const Icon = availableIcons[name] ?? availableIcons.House;

  return <Icon size={20} />;
};

export default CategoryIcon;
