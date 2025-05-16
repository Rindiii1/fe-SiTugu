import { useState } from "react";
import { HelmetProvider } from "react-helmet-async";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router-dom";
import LoginPage from "./pages/auth/LoginPage";

function App() {
  const myRouter = createBrowserRouter([
    {
      path: "/",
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
