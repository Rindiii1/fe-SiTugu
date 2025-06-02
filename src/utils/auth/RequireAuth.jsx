import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../../context/AuthContext";
import { CONFIG } from "../../config/main.config";
import { jwtDecode } from "jwt-decode";

const RequireAuth = () => {
  const { isLoggedIn } = useContext(AuthContext);
  const location = useLocation();

  const token = localStorage.getItem(CONFIG.TOKEN_KEY);
  const parsedToken = jwtDecode(token);

  if (!isLoggedIn) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  const isAdminRoute = location.pathname.startsWith("/admin");

  if (isAdminRoute && parsedToken.role !== "admin") {
    return <Navigate to="/dashboard" replace />;
  }

  return <Outlet />;
};

export default RequireAuth;
