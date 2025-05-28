import { Link } from "react-router";
import { Icons } from "../../assets/icons/Icons";
import { NavLink } from "./NavLink";

export const Navbar = ({ activeNav = "dashboard", role = "user" }) => {
  return (
    <div className="flex flex-col items-center justify-between w-60 text-text_primary bg-[#fff] rounded-[0_28px_28px_0] h-screen sticky top-0 left-0 shadow-md">
      <div className="w-full">
        <Link to={"/dashboard"} className="flex items-center py-6 px-4">
          <img
            className="w-full cursor-pointer"
            src="/logos/bps_logo/logo bps kota semarang hitam.png"
            alt="BPS Kota Semarang Logo"
          />
        </Link>
        <nav className="w-full">
          {role == "admin" ? (
            <>
              <NavLink
                isActive={activeNav == "Dashboard" ? true : false}
                hrefto="/dashboard"
                text="Dashboard"
              >
                <Icons.HomeIcon />
              </NavLink>
              <NavLink
                hrefto="/survei"
                isActive={activeNav == "Survei" ? true : false}
                text="Survei"
              >
                <Icons.ReportIcon />
              </NavLink>
              <NavLink
                hrefto="/anggota"
                isActive={activeNav == "Anggota" ? true : false}
                text="Anggota"
              >
                <Icons.CustomersIcon />
              </NavLink>
              <NavLink
                hrefto="/penilaian"
                isActive={activeNav == "Penilaian" ? true : false}
                text="Penilaian"
              >
                <Icons.BookIcon />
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
      <div className="w-full">
        <NavLink isDanger={true} isActive={true} hrefto="/logout" text="Logout">
          <Icons.LogoutIcon />
        </NavLink>
      </div>
    </div>
  );
};
