import { HelmetProvider } from "react-helmet-async";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router-dom";
import LoginPage from "./pages/auth/LoginPage";
import RequireAuth from "./utils/auth/RequireAuth";
import RedirectIfLoggedIn from "./utils/auth/RedirectIfLoggedIn";
import { PenilaianPage } from "./pages/user/PenilaianPage";

function App() {
  const myRouter = createBrowserRouter([
    {
      path: "/login",
      element: (
        <RedirectIfLoggedIn>
          <LoginPage />
        </RedirectIfLoggedIn>
      ),
    },
    {
      element: <RequireAuth />,
      children: [
        {
          path: "/",
          element: <h1>Main</h1>
        },
        {
          path: "/admin",
          element: <h1>Dashboard Admin</h1>,
        },
        {
          path: "/nilai",
          element: <PenilaianPage />,
        },
      ],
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
