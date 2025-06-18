import { Helmet } from "react-helmet-async";
import { Navbar } from "../../components/navbar/Navbar";
import { CONFIG } from "../../config/main.config";
import { jwtDecode } from "jwt-decode";
import AppHeader from "../../components/header/AppHeader";
import { useContext, useState } from "react";
import { AuthContext } from "../../context/AuthContext";

const AppLayout = ({ children, title = "App", page = "Home" }) => {
  const token = localStorage.getItem(CONFIG.TOKEN_KEY);
  const { user } = useContext(AuthContext); 
  const tokenParsed = jwtDecode(token);
  const role = tokenParsed.role;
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
            user={{ name: user?.name || "Pengguna", role: role || user?.role || "user" }}
            onClickMenuBtn={() => setIsShowNavbar((prev) => !prev)}
          />
        </div>
        <div className="px-2 sm:px-4 md:px-5 py-3">{children}</div>
      </main>
    </div>
  );
};

export default AppLayout;
