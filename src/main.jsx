import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { AuthContextProvider } from "./context/AuthContext.jsx";
import { ToastContainer } from "react-toastify";
import { UtilityContextProvider } from "./context/UtilityContext.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthContextProvider>
      <UtilityContextProvider>
        <ToastContainer />
        <App />
      </UtilityContextProvider>
    </AuthContextProvider>
  </StrictMode>
);
