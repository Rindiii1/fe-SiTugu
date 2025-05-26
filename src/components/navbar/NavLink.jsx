import { Link } from "react-router";

export const NavLink = ({ text = "", children, isActive = false }) => {
    return (
        <Link className={`${isActive ? "border-gray-300 bg-[#284da1]" : "bg-[#2D55B4] border-transparent"} hover:bg-[#294fa8] duration-100 flex border-l-4 rounded-sm gap-3 items-center px-8 py-4`}>
          <div className="flex-1">
            {children}
          </div>
          <small className="text-base">{text}</small>
        </Link>
    )
}