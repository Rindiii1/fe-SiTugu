import { DescriptionOutlined } from "@mui/icons-material"
import { Link } from "react-router"

export const QuickAccessBox = ({ title = "Quick Access", desc, actText = "Link to", hrefTo, color = "#1643F3", icon = <DescriptionOutlined sx={{ color: "#1643F3" }} /> }) => {
    return (
        <div className="flex flex-col gap-4 bg-white rounded-lg shadow-sm w-full duration-100 hover:shadow-lg">
            <div className="pt-4 px-5 flex flex-col gap-3 flex-1">
              <div
                className="w-fit h-fit rounded-full p-2.5"
                style={{ backgroundColor: `${color}26` }} // 26 = 15% opacity in hex
              >
                {icon}
              </div>
              <div>
                <h2 className="text-base font-semibold">{title}</h2>
                <p className="opacity-80 text-sm">
                  {desc}
                </p>
              </div>
            </div>
            <Link to={hrefTo} className="text-primary text-sm px-5 py-4 cursor-pointer bg-[#F9FAFB] duration-75 hover:bg-[#eaecee] rounded-b-lg arrow-front">
              {actText}
            </Link>
          </div>
    )
}