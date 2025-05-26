import { createContext, useEffect, useState } from "react";
import { CONFIG } from "../config/main.config";
import { isTokenExpired } from "../utils/TokenJWT";

export const AuthContext = createContext();

export const AuthContextProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const dataUser = localStorage.getItem(CONFIG.DATA_USER);
    return JSON.parse(dataUser);
  });
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    const token = localStorage.getItem(CONFIG.TOKEN_KEY);
    return token && !isTokenExpired(token);
  });

  useEffect(() => {
    const token = localStorage.getItem(CONFIG.TOKEN_KEY);
    if (!token || isTokenExpired(token)) {
      localStorage.removeItem(CONFIG.TOKEN_KEY);
      setIsLoggedIn(false);
    }
  }, []);

  const value = {
    isLoggedIn,
    setIsLoggedIn,
    role: user?.role || null,
    setUser,
    user,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
