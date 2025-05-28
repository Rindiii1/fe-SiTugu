import { Helmet } from "react-helmet-async";
import { Navbar } from "../../components/navbar/Navbar";
import { CONFIG } from "../../config/main.config";
import { jwtDecode } from "jwt-decode";

const AppLayout = ({ children, title = "App", page = "Home" }) => {
  const token = localStorage.getItem(CONFIG.TOKEN_KEY);
  const dataUser = jwtDecode(token);
  const role = dataUser.role;

  return (
    <div className="flex flex-row">
      <Helmet>
        <title>{title} | {role?.toLowerCase() === "admin" ? "Admin" : ""} Performa 360</title>
      </Helmet>
      <Navbar activeNav={page} role={role} />
      <main className="flex-1">{children}</main>
    </div>
  );
};

export default AppLayout;
