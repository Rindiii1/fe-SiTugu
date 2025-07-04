import { useContext, useEffect } from "react";
import { useNavigate } from "react-router";
import { AuthContext } from "../context/AuthContext";
import { CONFIG } from "../config/main.config";

export const LogoutPage = () => {
  const navigate = useNavigate();
  const { setIsLoggedIn } = useContext(AuthContext);

  useEffect(() => {
    const doLogout = async () => {
      try {
        const refreshToken = localStorage.getItem(CONFIG.REFRESH_TOKEN_KEY);

        await fetch(`${CONFIG.BASE_URL}/logout`, {
          method: "POST",
          headers: {
            "Authorization": `Bearer ${refreshToken}`,
            "Content-Type": "application/json",
          }
        });

      } catch (error) {
        console.error("Logout error:", error);
      } finally {
        localStorage.removeItem(CONFIG.DATA_USER);
        localStorage.removeItem(CONFIG.TOKEN_KEY);
        localStorage.removeItem(CONFIG.REFRESH_TOKEN_KEY);
        localStorage.removeItem(CONFIG.DRAFT_PENILAIAN);
        localStorage.removeItem(CONFIG.DATA_USER_LIST);
        localStorage.removeItem(CONFIG.NOTIF_PASSWORD);
        setIsLoggedIn(false);

        navigate("/login");
      }
    };

    doLogout();
  }, []);

  return null;
};
