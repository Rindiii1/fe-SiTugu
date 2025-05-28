import { useContext, useEffect } from "react";
import { useNavigate } from "react-router";
import { AuthContext } from "../context/AuthContext";
import { CONFIG } from "../config/main.config";

export const LogoutPage = () => {
    const navigate = useNavigate();

    const { setIsLoggedIn } = useContext(AuthContext);

  useEffect(() => {
    localStorage.removeItem(CONFIG.DATA_USER);
    localStorage.removeItem(CONFIG.TOKEN_KEY);

    setIsLoggedIn(false);
    
    navigate("/login");
  }, []);

  return null;
}