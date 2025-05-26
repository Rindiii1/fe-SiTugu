import { Icons } from "../../assets/icons/Icons";
import { NavLink } from "./NavLink";

export const Navbar = ({ activeNav = "dashboard", role = "user" }) => {
  return (
    <div className="flex flex-col items-center w-fit text-[#EFF2FB] bg-[#2D55B4] rounded-[0_28px_28px_0] h-screen sticky top-0 left-0">
      <div className="p-8">
        <h1>Aplikasi Gue</h1>
      </div>
      <nav>
        {role == "admin" ? (
          <>
            <NavLink
              isActive={activeNav == "Dashboard" ? true : false}
              text="Dashboard"
            >
              <Icons.HomeIcon />
            </NavLink>
            <NavLink
              isActive={activeNav == "Survei" ? true : false}
              text="Survei"
            >
              <Icons.ReportIcon />
            </NavLink>
            <NavLink
              isActive={activeNav == "Anggota" ? true : false}
              text="Anggota"
            >
              <Icons.CustomersIcon />
            </NavLink>
            <NavLink
              isActive={activeNav == "Penilaian" ? true : false}
              text="Penilaian"
            >
              <Icons.BookIcon />
            </NavLink>
            <NavLink
              isActive={activeNav == "Users" ? true : false}
              text="Users"
            >
              <Icons.HomeIcon />
            </NavLink>
          </>
        ) : (
          <>
            <NavLink
              isActive={activeNav == "dashboard" ? true : false}
              text="Dashboard"
            >
              <Icons.HomeIcon />
            </NavLink>
          </>
        )}
      </nav>
    </div>
  );
};
