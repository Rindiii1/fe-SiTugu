import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../../context/AuthContext";
import { CONFIG } from "../../config/main.config";
import { jwtDecode } from "jwt-decode";

const RequireAuth = () => {
  const { isLoggedIn } = useContext(AuthContext);
  const location = useLocation();

  const token = localStorage.getItem(CONFIG.TOKEN_KEY);

  if (!token) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  let parsedToken;
  try {
    parsedToken = jwtDecode(token);
  } catch (error) {
    console.error("Invalid token:", error);
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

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
