import { createBrowserRouter } from "react-router-dom";
import { Home } from "../pages/Home";
import Login from "../pages/Login";
import MainLayout from "../components/MainLayout";
import Dashboard from "../pages/Dashboard";
import ProductedRoutes from "./ProductedRoutes";
export const router = createBrowserRouter([
  {
    element: <MainLayout />,
    path: "/",
    children: [
      {
        element: <Home />,
        path: "/",
      },
      {
        element: <Login />,
        path: "/login",
      },
      {
        path: "/dashboard",
        element: (
          <ProductedRoutes>
            <Dashboard />
          </ProductedRoutes>
        ),
      },
    ],
  },
]);
