import { StrictMode, useContext } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { AuthContextProvider } from "./context/AuthContext.jsx";
import { ToastContainer } from "react-toastify";
import { UtilityContext, UtilityContextProvider } from "./context/UtilityContext.jsx";
import { SimpleBackdrop } from "./components/backdrop/BackDrop.jsx";

const AppWrap = () => {
  const { isLoading } = useContext(UtilityContext);

  return (
    <>
      <ToastContainer />
      <SimpleBackdrop isLoading={isLoading} />
      <App />
    </>
  );
};

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthContextProvider>
      <UtilityContextProvider>
        <AppWrap />
      </UtilityContextProvider>
    </AuthContextProvider>
  </StrictMode>
);
