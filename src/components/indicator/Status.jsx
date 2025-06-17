export const Status = ({ text = "success", type = "success" }) => {
  const typeStyles = {
    success: "bg-green-200 text-green-800",
    info: "bg-blue-200 text-blue-800",
    cool: "bg-gray-200 text-gray-800",
    warning: "bg-yellow-200 text-yellow-800",
    danger: "bg-red-200 text-red-800",
  };

  const baseStyle =
    "lowercase cursor-default w-fit px-2.5 py-0.5 text-sm rounded-full";

  const finalClass = `${baseStyle} ${typeStyles[type] || typeStyles.success}`;

  return <div className={finalClass}>{text}</div>;
};