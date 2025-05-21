import { createContext, useEffect, useState } from "react";
import { CONFIG } from "../config/main.config";
import { getToken, isTokenExpired } from "../utils/TokenJWT";

export const AuthContext = createContext();

export const AuthContextProvider = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    const token = localStorage.getItem(CONFIG.TOKEN_KEY);
    return token && !isTokenExpired(token);
  });

  useEffect(() => {
    const token = localStorage.getItem(CONFIG.TOKEN_KEY);
    if(!token || isTokenExpired(token)){
      localStorage.removeItem(CONFIG.TOKEN_KEY);
      setIsLoggedIn(false);
    }
  })

  return (
    <AuthContext.Provider value={{ isLoggedIn, setIsLoggedIn }}>
      {children}
    </AuthContext.Provider>
  );
};