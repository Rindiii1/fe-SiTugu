import { Helmet } from "react-helmet-async";
import { Navbar } from "../../components/navbar/Navbar";
import { CONFIG } from "../../config/main.config";
import { jwtDecode } from "jwt-decode";
import AppHeader from "../../components/header/AppHeader";
import { useContext, useState } from "react";
import { AuthContext } from "../../context/AuthContext";

const AppLayout = ({ children, title = "App", page = "Home" }) => {
  const { user } = useContext(AuthContext);
  const [isShowNavbar, setIsShowNavbar] = useState(false);

  const rawToken = localStorage.getItem(CONFIG.TOKEN_KEY);
  let tokenParsed = null;
  let role = null;

  if (rawToken && rawToken !== "[]" && rawToken !== "null" && rawToken.trim() !== "") {
    try {
      tokenParsed = jwtDecode(rawToken);
      role = tokenParsed?.role || null;
    } catch (error) {
      console.warn("Token tidak valid atau gagal di-decode:", error);
    }
  } else {
    console.warn("Token kosong atau tidak ditemukan.");
  }

  return (
    <div className="flex flex-row">
      <Helmet>
        <title>
          {title} | {role?.toLowerCase() === "admin" ? "Admin" : ""} SiTuguMuda
        </title>
      </Helmet>
      <Navbar
        page={page}
        role={role}
        isShow={isShowNavbar}
        setIsShow={setIsShowNavbar}
      />
      <main className="flex-1 bg-[#F2F2F2] overflow-x-auto">
        <div className="bg-[#fff] relative z-[1000]">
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
