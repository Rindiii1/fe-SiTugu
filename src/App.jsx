import { useContext, useState } from "react";
import { HelmetProvider } from "react-helmet-async";
import { createBrowserRouter, Navigate } from "react-router";
import { RouterProvider } from "react-router-dom";
import LoginPage from "./pages/auth/LoginPage";
import { AuthContext } from "./context/AuthContext";

function App() {

  const { isLoggedIn } = useContext(AuthContext);

  const RequireAuth = ({ children }) => {
    return isLoggedIn ? children : <Navigate to="/login" />
  }

  const myRouter = createBrowserRouter([
    {
      path: "/",
      element: <RequireAuth><h1>Dashboard</h1></RequireAuth>
    },
    {
      path: "/login",
      element: <LoginPage />,
    },
  ]);
  return (
    <>
      <HelmetProvider>
        <RouterProvider router={myRouter} />
      </HelmetProvider>
    </>
  );
}

export default App;
