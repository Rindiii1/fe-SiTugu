import { createContext, useEffect, useState } from "react";
import { CONFIG } from "../config/main.config";
import { getToken } from "../utils/TokenJWT";

const INITIAL_STATE = getToken() ? true : false;
const INITIAL_NAME = localStorage.getItem(CONFIG.INITIAL_NAME) || "";

export const AuthContext = createContext();

export const AuthContextProvider = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(INITIAL_STATE);
  const [name, setName] = useState(INITIAL_NAME);

  useEffect(() => {
    localStorage.setItem(CONFIG.INITIAL_NAME, name);
  }, [name]);

  return (
    <AuthContext.Provider value={{ isLoggedIn, setIsLoggedIn, name, setName }}>
      {children}
    </AuthContext.Provider>
  );
};