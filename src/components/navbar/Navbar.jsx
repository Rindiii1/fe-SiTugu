import { Icons } from "../../assets/icons/Icons";
import { NavLink } from "./NavLink";

export const Navbar = ({ activeNav = "dashboard" }) => {
  return (
    <div className="flex flex-col items-center w-fit text-[#EFF2FB] bg-[#2D55B4] rounded-[0_28px_28px_0] h-screen sticky top-0 left-0">
      <div className="p-8">
        <h1>Aplikasi Gue</h1>
      </div>
      <nav>
        <NavLink isActive={activeNav == "dashboard" ? true : false} text="Dashboard">
            <Icons.HomeIcon />
        </NavLink>
        <NavLink isActive={activeNav == "" ? true : false} text="Dashboard">
            <Icons.HomeIcon />
        </NavLink>
      </nav>
    </div>
  );
};
