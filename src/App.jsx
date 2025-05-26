import { HelmetProvider } from "react-helmet-async";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router-dom";
import LoginPage from "./pages/auth/LoginPage";
import RequireAuth from "./utils/auth/RequireAuth";
import RedirectIfLoggedIn from "./utils/auth/RedirectIfLoggedIn";
import { PenilaianPage } from "./pages/user/PenilaianPage";
import DashboardAdmin from "./pages/admin/DashboardAdmin";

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
          element: <DashboardAdmin />,
        },
        {
          path: "/admin",
          element: <DashboardAdmin />,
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
