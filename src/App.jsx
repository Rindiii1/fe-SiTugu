import { HelmetProvider } from "react-helmet-async";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router-dom";
import LoginPage from "./pages/auth/LoginPage";
import RequireAuth from "./utils/auth/RequireAuth";
import RedirectIfLoggedIn from "./utils/auth/RedirectIfLoggedIn";
import { PenilaianPage } from "./pages/user/PenilaianPage";
import DashboardAdmin from "./pages/admin/DashboardAdmin";
import HomePage from "./pages/HomePage";
import "./styles/main.css";
import { LogoutPage } from "./pages/LogoutPage";
import { SurveiPage } from "./pages/admin/SurveiPage";
import ProfilePage from "./pages/ProfilePage";
import UsersPage from "./pages/admin/UsersPage";
import AssessmentDataPage from "./pages/admin/AssessmentDataPage";
import { DashboardPage } from "./pages/user/DashboardPage";
import HasilPenilaianPage from "./pages/user/HasilPenilaianPage";

function App() {
  const myRouter = createBrowserRouter([
    {
      path: "/",
      element: <HomePage />,
    },
    {
      path: "/login",
      element: (
        <LoginPage />
      ),
    },
    {
      path: "/logout",
      element: <LogoutPage />,
    },

    {
      element: <RequireAuth />,
      children: [
        {
          path: "/dashboard",
          element: <DashboardPage />,
        },
        {
          path: "/nilai",
          element: <PenilaianPage />,
        },
        {
          path: "/hasil",
          children: [
            {
              index: true,
              element: <HasilPenilaianPage />,
            },
            {
              path: "detail/:id",
              element: <HasilPenilaianPage />,
            }
          ],
        },
        {
          path: "/profil",
          element: <ProfilePage />
        },
      ],
    },

    {
      path: "/admin",
      element: <RequireAuth />,
      children: [
        {
          path: "",
          element: <DashboardAdmin />,
        },
        {
          path: "survei",
          children: [
            {
              index: true,
              element: <SurveiPage />,
            },
            {
              path: "tambah",
              element: <SurveiPage />,
            },
            {
              path: "ubah/:id",
              element: <SurveiPage />,
            }
          ]
        },
        {
          path: "profil",
          element: <ProfilePage />,
        },
        {
          path: "pengguna",
          element: <UsersPage />,
        },
        {
          path: "data-penilaian",
          children: [
            {
              index: true,
              element: <AssessmentDataPage />,
            },
            {
              path: "detail/:id",
              element: <AssessmentDataPage />,
            }
          ]
        },
      ],
    },
  ]);

  return (
    <HelmetProvider>
      <RouterProvider router={myRouter} />
    </HelmetProvider>
  );
}


export default App;
