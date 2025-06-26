import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../context/AuthContext";
import { CONFIG } from "../../config/main.config";
import { jwtDecode } from "jwt-decode";
import Swal from "sweetalert2";


const RequireAuth = () => {
  const { setIsLoggedIn } = useContext(AuthContext);
  const location = useLocation();

  const [isAuthChecked, setIsAuthChecked] = useState(false);
  const [allowAccess, setAllowAccess] = useState(false);

  useEffect(() => {
    const checkAuth = async () => {
      const token = localStorage.getItem(CONFIG.TOKEN_KEY);
      if (!token) {
        return redirectToLogin(false);
      }

      let parsedToken;
      try {
        parsedToken = jwtDecode(token);
      } catch (err) {
        console.error("Token tidak valid:", err);
        return redirectToLogin();
      }

      const now = Date.now() / 1000;
      if (parsedToken.exp < now) {
        // Token expired, coba refresh
        const refreshToken = localStorage.getItem(CONFIG.REFRESH_TOKEN_KEY);
        if (!refreshToken) return redirectToLogin();

        try {
          const response = await fetch(`${CONFIG.BASE_URL}/refresh-token`, {
            method: "POST",
            headers: {
              "Authorization": `Bearer ${refreshToken}`,
              "Content-Type": "application/json",
            },
          });

          if (!response.ok) throw new Error("Refresh gagal");

          const result = await response.json();

          // Simpan token baru
          if (result.accessToken) {
            localStorage.setItem(CONFIG.REFRESH_TOKEN_KEY, result.accessToken?.accessToken || NULL);
          }

          setIsLoggedIn(true);
          setAllowAccess(true);
        } catch (err) {
          console.error("Gagal refresh token:", err);
          return redirectToLogin();
        }
      } else {
        // Token masih valid
        const role = parsedToken.role;
        const path = location.pathname;

        const validRoles = ["admin", "user"];
        if (!validRoles.includes(role)) {
          return navigateToLogout();
        }

        // Hanya admin yang boleh ke /admin dan turunannya
        if (path.startsWith("/admin") && role !== "admin") {
          return navigateTo("/dashboard");
        }

        // Selain /admin, hanya user yang boleh akses
        if (!path.startsWith("/admin") && role !== "user") {
          return navigateTo("/admin");
        }

        setAllowAccess(true);
      }

      setIsAuthChecked(true);
    };

    const redirectToLogin = (isSwal = true) => {
      if (isSwal) {
        Swal.fire({
          icon: "warning",
          title: "Sesi Telah Habis",
          text: "Silakan login kembali untuk melanjutkan.",
          confirmButtonText: "Login",
        }).then(() => {
          setIsAuthChecked(true);
          setAllowAccess(false);
        });
      } else {
        setIsAuthChecked(true);
        setAllowAccess(false);
      }
    };


    const navigateToLogout = () => {
      setIsAuthChecked(true);
      setAllowAccess(false);
    };

    const navigateTo = (path) => {
      setIsAuthChecked(true);
      setAllowAccess(path);
    };

    checkAuth();
  }, [location.pathname, setIsLoggedIn]);

  // Saat auth masih dicek, jangan render apa-apa
  if (!isAuthChecked) return null;

  // Jika redirect ke path khusus
  if (typeof allowAccess === "string") {
    return <Navigate to={allowAccess} replace />;
  }

  // Jika tidak boleh akses
  if (!allowAccess) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <Outlet />;
};



export default RequireAuth;
