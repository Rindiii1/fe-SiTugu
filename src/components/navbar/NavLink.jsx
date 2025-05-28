import { Link } from "react-router";

export const NavLink = ({ text = "", children, isActive = false, hrefto = "", variant, isDanger = false }) => {
    return (
        <Link to={hrefto} className={`
        ${variant} 
        ${isActive ? isDanger ? "bg-red-500 text-white" : "bg-yellow-400 text-white" : "bg-[#fff]"}
        ${isDanger ? "hover:bg-red-400" : "hover:bg-yellow-300"}
        duration-100
        flex
        gap-3
        items-center
        px-8
        py-4
        `}>
          <div className="">
            {children}
          </div>
          <small className="text-base">{text}</small>
        </Link>
    )
}