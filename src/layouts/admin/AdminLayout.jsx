import { Helmet } from "react-helmet-async";
import { Navbar } from "../../components/navbar/Navbar";
import { CONFIG } from "../../config/main.config";
import { jwtDecode } from "jwt-decode";
import AppHeader from "../../components/header/AppHeader";
import { useState } from "react";

const AppLayout = ({ children, title = "App", page = "Home" }) => {
  const token = localStorage.getItem(CONFIG.TOKEN_KEY);
  const dataUser = jwtDecode(token);
  const role = dataUser.role;
  const [isShowNavbar, setIsShowNavbar] = useState(false);

  return (
    <div className="flex flex-row">
      <Helmet>
        <title>
          {title} | {role?.toLowerCase() === "admin" ? "Admin" : ""} Performa
          360
        </title>
      </Helmet>
      <Navbar
        page={page}
        role={role}
        isShow={isShowNavbar}
        setIsShow={setIsShowNavbar}
      />
      <main className="flex-1 bg-[#F2F2F2] overflow-x-auto">
        <div className="bg-[#fff]">
          <AppHeader
            pageTitle={page}
            user={{ name: "Cihuy", role: "admin" }}
            onClickMenuBtn={() => setIsShowNavbar((prev) => !prev)}
          />
        </div>
        <div className="px-2 sm:px-4 md:px-5 py-3">{children}</div>
      </main>
    </div>
  );
};

export default AppLayout;
