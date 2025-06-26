import { createContext, useState } from "react";

export const UtilityContext = createContext();

export const UtilityContextProvider = ({ children }) => {
  const [isLoading, setIsLoading] = useState(false);

  const value = {
    isLoading,
    setIsLoading
  };

  return <UtilityContext.Provider value={value}>{children}</UtilityContext.Provider>;
};
