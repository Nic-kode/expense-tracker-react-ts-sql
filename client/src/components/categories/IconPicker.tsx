import { availableIcons } from "../../constants/icons";

interface Props {
  value: string;
  onChange: (icon: string) => void;
}

const IconPicker = ({ value, onChange }: Props) => {
  return (
    <div className="grid grid-cols-4 gap-2">
      {Object.entries(availableIcons).map(([name, Icon]) => (
        <button
          key={name}
          type="button"
          onClick={() => onChange(name)}
          className={`p-3 rounded-lg border flex items-center justify-center transition-colors ${
            value === name ? "border-blue-500 bg-blue-500/10" : ""
          }`}>
          <Icon size={22} />
        </button>
      ))}
    </div>
  );
};

export default IconPicker;
