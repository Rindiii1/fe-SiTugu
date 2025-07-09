import { Link } from "react-router";
import { Icons } from "../../assets/icons/Icons";
import { NavLink } from "./NavLink";
import {
  AssignmentOutlined,
  AssignmentTurnedInOutlined,
  DashboardOutlined,
  DescriptionOutlined,
  GroupsOutlined,
  LogoutOutlined,
  PeopleOutlineOutlined,
  Person2Outlined,
  SummarizeOutlined,
} from "@mui/icons-material";
import { useEffect, useRef } from "react";

export const Navbar = ({
  role = "user",
  page,
  isShow = true,
  setIsShow = () => { },
}) => {
  const asideRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        isShow &&
        asideRef.current &&
        !asideRef.current.contains(event.target)
      ) {
        setIsShow(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isShow, setIsShow]);

  return (
    <aside
      ref={asideRef}
      className={`
        w-3/5
        ${isShow ? "translate-x-0" : "-translate-x-full"}
        fixed
        flex
        flex-col
        sm:translate-x-0
        sm:w-48
        sm:sticky
        md:w-60
        lg:w-64
        duration-100
        bg-[#0B131C]
        h-screen
        top-0
        z-[997]
      `}
    >
      <Link to={"#"} className="px-8 py-6">
        <img
          src="/logos/bps_logo/logo bps kota semarang putih.png"
          className="w-52"
          alt="BPS Logo"
          loading="lazy"
        />
      </Link>
      <nav className="px-4 flex flex-col gap-1 h-full">
        {role === "admin" ? (
          <>
            <NavLink
              text={"Dashboard"}
              isActive={page === "Dashboard"}
              hrefTo={"/admin"}
            >
              <DashboardOutlined fontSize="small" color="currentColor" />
            </NavLink>
            <NavLink
              text={"Survei"}
              isActive={page === "Survei"}
              hrefTo={"/admin/survei"}
            >
              <DescriptionOutlined fontSize="small" color="currentColor" />
            </NavLink>
            <NavLink
              text={"Data Penilaian"}
              isActive={page === "Data Penilaian"}
              hrefTo={"/admin/data-penilaian"}
            >
              <SummarizeOutlined fontSize="small" color="currentColor" />
            </NavLink>
            <NavLink
              text={"Semua Pengguna"}
              isActive={page === "Semua Pengguna"}
              hrefTo={"/admin/pengguna"}
            >
              <GroupsOutlined fontSize="small" color="currentColor" />
            </NavLink>
            <NavLink
              text={"Profil Saya"}
              isActive={page === "Profil Saya"}
              hrefTo={"/admin/profil"}
            >
              <Person2Outlined fontSize="small" color="currentColor" />
            </NavLink>
          </>
        ) : role === "user" ? (
          <>
            <NavLink hrefTo={"/dashboard"} text={"Dashboard"} isActive={page === "Dashboard"}>
              <DashboardOutlined fontSize="small" color="currentColor" />
            </NavLink>
            <NavLink hrefTo={"/nilai"} text={"Penilaian"} isActive={page === "Penilaian"}>
              <AssignmentOutlined fontSize="small" color="currentColor" />
            </NavLink>
            <NavLink
              text={"Hasil Penilaian"}
              isActive={page === "Hasil Penilaian"}
              hrefTo={"/hasil"}
            >
              <AssignmentTurnedInOutlined fontSize="small" color="currentColor" />
            </NavLink>
            <NavLink
              text={"Profil"}
              isActive={page === "Profil Saya"}
              hrefTo={"/profil"}
            >
              <Person2Outlined fontSize="small" color="currentColor" />
            </NavLink>
          </>
        ) : null}
      </nav>
      <div className="px-4 my-6">
        <NavLink isDanger={true} text={"Keluar"} hrefTo={"/logout"}>
          <LogoutOutlined fontSize="small" color="currentColor" />
        </NavLink>
      </div>
    </aside>
  );
};
