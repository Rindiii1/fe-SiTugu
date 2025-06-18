import CircularProgress from "@mui/material/CircularProgress";

export const Button = ({
  text = "Button",
  name,
  isLoading = false,
  isDisabled = false,
  onClick,
  type = "primary",
  icon = null,
  variant,
}) => {
  const baseClass = `
  ${variant}
  px-3.5
  py-1.5
  rounded-md
  text-base
  font-medium
  text-white
  duration-150
  flex flex-col gap-5 justify-center
  focus:outline-none
  focus:ring-2
  focus:ring-offset-2
`;

  const typeClasses = {
    primary:
      "bg-blue-600 hover:bg-blue-800 active:bg-blue-900 focus:ring-blue-500",
    success:
      "bg-green-600 hover:bg-green-800 active:bg-green-900 focus:ring-green-500",
    info: "bg-blue-400 hover:bg-blue-600 active:bg-blue-700 focus:ring-blue-400",
    danger: "bg-red-600 hover:bg-red-800 active:bg-red-900 focus:ring-red-500",
    warning:
      "bg-yellow-500 hover:bg-yellow-700 active:bg-yellow-800 text-black focus:ring-yellow-500",
    ghost:
      "bg-gray-100 hover:bg-gray-200 active:bg-gray-300 text-gray-800 border border-gray-300 focus:ring-gray-400",
  };

  const classes = `${baseClass} ${typeClasses[type] || typeClasses.primary} ${
    isDisabled ? "disabled:opacity-70 cursor-not-allowed" : ""
  }`;

  return (
    <button
      name={name}
      id={name}
      className={classes}
      onClick={onClick}
      disabled={isLoading || isDisabled}
    >
      {isLoading ? (
        <CircularProgress size={20} color="inherit" />
      ) : (
        <div className="flex items-center gap-2">
          {icon && <span className="text-lg">{icon}</span>}
          <span>{text}</span>
        </div>
      )}
    </button>
  );
};
