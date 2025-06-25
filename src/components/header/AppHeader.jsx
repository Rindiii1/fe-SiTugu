import { MenuOutlined } from "@mui/icons-material";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

export const AppHeader = ({ pageTitle = "Performa 360", user = {}, onClickMenuBtn }) => {
  const [dropDownUser, setDropDownUser] = useState(false);
  const dropdownRef = useRef(null);

  const toggleDropdown = () => {
    setDropDownUser((prev) => !prev);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropDownUser(false);
      }
    };

    if (dropDownUser) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [dropDownUser]);

  return (
    <div className="flex items-center justify-between px-2 sm:px-6 py-3 bg-white shadow-sm border-b">
      {/* Breadcrumb / Page Title */}
      <div className="text-sm text-gray-500">
        <div onClick={onClickMenuBtn} className="cursor-pointer block sm:hidden duration-75 active:bg-gray-200 hover:bg-gray-100 p-2 rounded-md">
          <MenuOutlined color="inherit" />
        </div>
        <span className="hidden sm:block font-medium text-gray-700">{pageTitle}</span>
      </div>

      {/* User Info */}
      <div className="flex items-center space-x-4 relative" ref={dropdownRef}>
        {/* Vertical Divider */}
        <div className="h-8 w-px bg-gray-300"></div>

        <div
          className="flex items-center space-x-3 cursor-pointer"
          onClick={toggleDropdown}
        >
          <div className="text-right">
            <div className="text-sm font-medium text-gray-700">
              {user.name || "Nama Pengguna"}
            </div>
            <div className="text-xs text-gray-400 capitalize">
              {user.role || "user"}
            </div>
          </div>
          <img
            src="/img/user.png"
            alt="User"
            className="w-8 aspect-square rounded-full object-cover border"
          />
        </div>

        {/* Dropdown */}
        {dropDownUser && (
          <div className="absolute right-0 top-14 w-44 bg-white rounded shadow-md border z-[901]">
            {user.role == "admin" ? (<>
              <Link
                to={`${user.role == "admin" ? "/admin/profil" : "/profil"}`}
                className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
              >
                Profil Saya
              </Link>
            </>) : ""}
            <Link
              to="/logout"
              className="block px-4 py-2 text-sm text-red-500 hover:bg-red-300"
            >
              Keluar
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default AppHeader;
