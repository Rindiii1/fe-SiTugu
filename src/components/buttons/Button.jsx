import CircularProgress from "@mui/material/CircularProgress";

export const Button = ({
  text = "Button",
  isLoading = false,
  isDisabled = false,
  onClick,
  variant = "primary", // 'primary', 'success', 'danger', 'secondary', 'info'
  icon = null,
  type = "button", 
}) => {

  // Base styles untuk semua tombol
  const baseClass = `
    px-4 py-2
    rounded-md
    text-base
    font-semibold
    duration-150
    flex items-center justify-center gap-2
    focus:outline-none focus:ring-2 focus:ring-offset-2
    disabled:opacity-60 disabled:cursor-not-allowed
  `;

  // Kumpulan style untuk setiap variant
  const variantClasses = {
    primary: "bg-blue-600 hover:bg-blue-700 focus:ring-blue-500 text-white",
    success: "bg-green-600 hover:bg-green-700 focus:ring-green-500 text-white",
    danger:  "bg-red-600 hover:bg-red-700 focus:ring-red-500 text-white",
    secondary: "bg-gray-200 hover:bg-gray-300 text-gray-800 border border-gray-300 focus:ring-gray-400",
    info: "bg-indigo-600 hover:bg-indigo-700 focus:ring-indigo-500 text-white",
  };

  // Menggabungkan base class dengan class dari variant yang dipilih
  const classes = `${baseClass} ${variantClasses[variant] || variantClasses.primary}`;

  return (
    <button
      type={type}
      className={classes}
      onClick={onClick}
      disabled={isLoading || isDisabled}
    >
      {isLoading ? (
        <>
          <CircularProgress size={20} color="inherit" />
          <span className="ml-2">Loading...</span>
        </>
      ) : (
        <>
          {icon && <span>{icon}</span>}
          <span>{text}</span>
        </>
      )}
    </button>
  );
};