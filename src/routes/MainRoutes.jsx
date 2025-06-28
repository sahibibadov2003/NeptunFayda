import {
  Navigate,
  RouterProvider,
  createBrowserRouter,
} from "react-router-dom";
import PrivateRoute from "./PrivateRoute";
import PublicOnlyRoute from "./PublicOnlyRoute";
import InnerContent from "./InnerContent";
import Home from "../pages/home";
import Admins from "../pages/admin/admins";
import Login from "../pages/admin/login";
import AddAdmin from "../pages/admin/admins/add";
import Notifications from "../pages/admin/notifications";
import AddNotification from "../pages/admin/notifications/add";
import SelectWallet from "../pages/admin/notifications/selectWallet";
import ErrorBoundary from "../pages/error";
import RoleBasedRoute from "./RoleBaseRoute";
import StaticData from "../pages/admin/static-data";
import AddStaticData from "../pages/admin/static-data/add";
import Markets from "../pages/admin/markets";
import AddMarket from "../pages/admin/markets/add";
import Banner from "../pages/admin/banner";
import AddBanner from "../pages/admin/banner/add";
import UserProfile from "../pages/admin/user-profile";

const MainRoutes = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Home />,
      errorElement: <ErrorBoundary />,
    },
    {
      path: "/admn",
      element: <PublicOnlyRoute />,
      errorElement: <ErrorBoundary />,
      children: [
        {
          path: "login",
          element: <Login />,
        },
      ],
    },
    {
      path: "/admn",
      element: <PrivateRoute />,
      errorElement: <ErrorBoundary />,
      children: [
        {
          path: "",
          element: <Navigate to="notifications" replace />,
        },
        {
          path: "",
          element: <InnerContent />,
          children: [
            {
              path: "admins",
              element: (
                <RoleBasedRoute allowedRoles={["ADMIN"]}>
                  <Admins />
                </RoleBasedRoute>
              ),
            },
            {
              path: "admins/add",
              element: (
                <RoleBasedRoute allowedRoles={["ADMIN"]}>
                  <AddAdmin />
                </RoleBasedRoute>
              ),
            },
            {
              path: "admins/:id",
              element: (
                <RoleBasedRoute allowedRoles={["ADMIN"]}>
                  <AddAdmin />
                </RoleBasedRoute>
              ),
            },
            {
              path: "notifications",
              element: <Notifications />,
            },
            {
              path: "notifications/add",
              element: <SelectWallet />,
            },
            {
              path: "notifications/add/google",
              element: <AddNotification />,
            },
            {
              path: "notifications/add/apple",
              element: <AddNotification />,
            },
            {
              path: "notifications/:id",
              element: <AddNotification />,
            },
            {
              path: "static-data",
              element: <StaticData />,
            },
            {
              path: "static-data/add",
              element: <AddStaticData />,
            },
            {
              path: "static-data/:id",
              element: <AddStaticData />,
            },
            {
              path: "markets",
              element: <Markets />,
            },
            {
              path: "markets/add",
              element: <AddMarket />,
            },
            {
              path: "markets/:id",
              element: <AddMarket />,
            },
            {
              path: "banner",
              element: <Banner />,
            },
            {
              path: "banner/add",
              element: <AddBanner />,
            },
             {
              path: "userprofile",
              element: <UserProfile />,
            },
          ],
        },
      ],
    },
  ]);

  return <RouterProvider router={router} />;
};

export default MainRoutes;
