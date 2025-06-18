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

  const role = parsedToken.role;

  if (!isLoggedIn) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // 🔐 Cek role yang valid
  const validRoles = ["admin", "user"];
  if (!validRoles.includes(role)) {
    return <Navigate to="/logout" replace />;
  }

  const path = location.pathname;

  // 🔒 Admin-only route
  if (path.startsWith("/admin") && role !== "admin") {
    return <Navigate to="/dashboard" replace />;
  }

  // 🔒 User-only route
  if ((path.startsWith("/dashboard") || path.startsWith("/nilai")) && role !== "user") {
    return <Navigate to="/admin" replace />;
  }

  return <Outlet />;
};


export default RequireAuth;
