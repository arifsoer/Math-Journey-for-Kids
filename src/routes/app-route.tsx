import { Navigate, Outlet, Route, Routes } from "react-router";
import { ProtectedRoute, PublicOnlyRoute } from "../components/route-guards";
import PrivateLayout from "../layouts/private-layout";
import { DashboardPage } from "../pages/dashboard";
import { LoginPage } from "../pages/login";
import SimulateTest from "../pages/simulate-test";
import type React from "react";

type TRouteLibrary = { [path: string]: React.JSX.Element };

const publicRoute: TRouteLibrary = {
  "/login": <LoginPage />,
};

const privateRoute: TRouteLibrary = {
  "/dashboard": <DashboardPage />,
  "/simulate-test": <SimulateTest />,
};

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<PublicOnlyRoute />}>
        {Object.entries(publicRoute).map(([path, element]) => (
          <Route key={path} path={path} element={element} />
        ))}
      </Route>
      <Route element={<ProtectedRoute />}>
        <Route
          element={
            <PrivateLayout>
              <Outlet />
            </PrivateLayout>
          }
        >
          {Object.entries(privateRoute).map(([path, element]) => (
            <Route key={path} path={path} element={element} />
          ))}
        </Route>
      </Route>
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
