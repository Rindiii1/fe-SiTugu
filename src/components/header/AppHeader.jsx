import { MenuOutlined, PersonOutlined, LogoutOutlined, NotificationsOutlined } from "@mui/icons-material";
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
    <div className="flex items-center justify-between px-4 sm:px-8 py-3 bg-white shadow-lg border-b border-gray-100 backdrop-blur-sm">
      {/* Breadcrumb / Page Title */}
      <div className="flex items-center space-x-4">
        <div 
          onClick={onClickMenuBtn} 
          className="cursor-pointer block sm:hidden duration-200 active:scale-95 hover:bg-gray-100 p-2.5 rounded-xl transition-all"
        >
          <MenuOutlined className="text-gray-900" />
        </div>
        <div className="hidden sm:block">
          <h1 className="text-lg font-bold text-gray-900 tracking-tight">
            {pageTitle}
          </h1>
        </div>
        <div className="block sm:hidden">
          <h1 className="text-base font-bold text-gray-900 tracking-tight">
            {pageTitle}
          </h1>
        </div>
      </div>

      {/* User Info and Notification */}
      <div className="flex items-center space-x-4 relative" ref={dropdownRef}>
        {/* Notification Icon */}
        <div className="cursor-pointer duration-200 active:scale-95 hover:bg-gray-100 p-2.5 rounded-xl transition-all">
          <NotificationsOutlined className="text-gray-900" />
        </div>

        {/* Elegant Divider */}
        <div className="h-8 w-px bg-gray-300"></div>

        <div
          className="flex items-center space-x-3 cursor-pointer group hover:bg-gray-100 px-3 py-1.5 rounded-2xl transition-all duration-300"
          onClick={toggleDropdown}
        >
          <div className="text-right">
            <div className="text-sm font-semibold text-gray-900 group-hover:text-blue-600 transition-colors duration-200">
              {user.name || "Nama Pengguna"}
            </div>
            <div className="text-xs text-gray-600 capitalize font-medium tracking-wide">
              {user.role || "user"}
            </div>
          </div>
          <div className="relative">
            <img
              src="/img/user.png"
              alt="User"
              className="w-8 h-8 rounded-full object-cover border-2 border-white shadow-lg group-hover:shadow-xl transition-all duration-300"
            />
            <div className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-green-400 rounded-full border-2 border-white"></div>
          </div>
        </div>

        {/* Enhanced Dropdown */}
        {dropDownUser && (
          <div className="absolute right-0 top-14 w-52 bg-white rounded-2xl shadow-xl border border-gray-100 z-[901] overflow-hidden backdrop-blur-sm">
            <div className="py-2">
              {user.role === "admin" && (
                <Link
                  to={`${user.role === "admin" ? "/admin/profil" : "/profil"}`}
                  className="flex items-center px-4 py-3 text-sm font-medium text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-all duration-200 group"
                  onClick={() => setDropDownUser(false)}
                >
                  <PersonOutlined className="w-4 h-4 mr-3 text-gray-500 group-hover:text-blue-500" />
                  Profil Saya
                </Link>
              )}
              <hr className="my-1 border-gray-100" />
              <Link
                to="/logout"
                className="flex items-center px-4 py-3 text-sm font-medium text-red-500 hover:bg-red-50 hover:text-red-600 transition-all duration-200 group"
                onClick={() => setDropDownUser(false)}
              >
                <LogoutOutlined className="w-4 h-4 mr-3 text-red-400 group-hover:text-red-500" />
                Keluar
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AppHeader;