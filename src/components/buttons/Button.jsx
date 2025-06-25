import CircularProgress from "@mui/material/CircularProgress";

export const Button = ({
  text = "Button",
  name,
  isLoading = false,
  isDisabled = false,
  onClick,
  typeVariant = "primary",
  icon = null,
  variant,
  type,
}) => {
  const baseClass = `
  ${variant}
  px-3.5
  py-1.5
  rounded-md
  text-base
  font-medium
  duration-150
  flex flex-col gap-5 justify-center
  focus:outline-none
  focus:ring-2
  focus:ring-offset-2
`;

  const typeClasses = {
    primary:
      "bg-blue-600 hover:bg-blue-800 active:bg-blue-900 focus:ring-blue-500 text-white",
    success:
      "bg-green-600 hover:bg-green-800 active:bg-green-900 focus:ring-green-500 text-white",
    info: "bg-blue-400 hover:bg-blue-600 active:bg-blue-700 focus:ring-blue-400 text-white",
    danger: "bg-red-600 hover:bg-red-800 active:bg-red-900 focus:ring-red-500 text-white",
    warning:
      "bg-yellow-500 hover:bg-yellow-700 active:bg-yellow-800 text-black focus:ring-yellow-500 text-white",
    ghost:
      "bg-gray-100 hover:bg-gray-200 active:bg-gray-300 text-gray-600 border border-gray-300 focus:ring-gray-400",
  };

  const classes = `${baseClass} ${typeClasses[typeVariant] || typeClasses.primary} ${
    isDisabled ? "disabled:opacity-70 cursor-not-allowed" : ""
  }`;

  return (
    <button
      name={name}
      id={name}
      className={classes}
      onClick={onClick}
      disabled={isLoading || isDisabled}
      type={type}
    >
      {isLoading ? (
        <CircularProgress size={20} color="inherit" />
      ) : (
        <div className="flex items-center justify-center gap-2 text-inherit">
          {icon && <span className="text-lg">{icon}</span>}
          <span className="text-inherit">{text}</span>
        </div>
      )}
    </button>
  );
};
