import { HelmetProvider } from "react-helmet-async";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router-dom";
import LoginPage from "./pages/auth/LoginPage";
import RequireAuth from "./utils/auth/RequireAuth";
import RedirectIfLoggedIn from "./utils/auth/RedirectIfLoggedIn";

function App() {
  const myRouter = createBrowserRouter([
    {
      path: "/",
      element: (
        <RequireAuth>
          <h1>Dashboard</h1>
        </RequireAuth>
      ),
    },
    {
      path: "/login",
      element: (
        <RedirectIfLoggedIn>
          <LoginPage />
        </RedirectIfLoggedIn>
      ),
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
