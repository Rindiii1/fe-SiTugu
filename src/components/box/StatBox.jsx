import { DescriptionOutlined } from "@mui/icons-material";

export const StatBox = ({
  title = "Stat Box",
  subtitle = "",
  value = 0,
  icon = <DescriptionOutlined />,
  color = "#1643F3"
}) => {
  return (
    <div
      className="shadow-sm bg-white flex flex-row py-4 px-5 rounded-lg w-full border-l-4 hover:shadow-lg duration-100"
      style={{ borderLeftColor: color }}
    >
      <div className="flex-1 flex flex-col justify-center">
        <h3 className="text-base font-semibold">{title}</h3>
        <h2 className="font-bold text-4xl">{value}</h2>
        <small className="font-light text-sm opacity-65">{subtitle}</small>
      </div>
      <div className="flex items-center">
        <div
          className="w-fit h-fit rounded-full p-2.5"
          style={{ backgroundColor: `${color}26` }} // 26 = 15% opacity in hex
        >
          {icon}
        </div>
      </div>
    </div>
  );
};


export const StatBoxLoading = () => {
  return (
    <div className="shadow-sm bg-white flex flex-row py-4 px-5 rounded-lg w-full border-l-4 border-gray-200 hover:shadow-lg duration-100">
      <div className="flex-1 flex flex-col justify-center gap-2">
        <div className="h-4 w-3/4 shimmer rounded-md" />
        <div className="h-8 w-1/2 shimmer rounded-md" />
        <div className="h-3 w-1/3 shimmer rounded-md" />
      </div>
      <div className="flex items-center">
        <div className="w-10 h-10 shimmer rounded-full" />
      </div>
    </div>
  );
};
