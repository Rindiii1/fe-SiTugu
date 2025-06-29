export const PersonCheckbox = ({ id, name, role, checked, onChange }) => {
  return (
    <label
      className={`flex items-start gap-3 border rounded-lg p-4 cursor-pointer transition-all
        ${checked ? "border-blue-500 bg-blue-50" : "border-gray-300 bg-white"}
        hover:border-blue-400 focus-within:ring-2 focus-within:ring-blue-300
      `}
    >
      <input
        type="checkbox"
        value={id || ""}
        checked={!!checked}
        onChange={onChange}
        className="mt-1 accent-blue-600 w-4 h-4"
      />
      <div>
        <p className="font-semibold">{name}</p>
        <p className="text-sm text-gray-500">{role}</p>
      </div>
    </label>
  );
};