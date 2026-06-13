import React, { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ROUTE_PATHS } from "./routes.interface";

// Lazy load the layout components
const DashboardLayout = lazy(
  () => import("../layouts/dashboard/dashboard.layout"),
);
const ChartsLayout = lazy(() => import("../layouts/charts/charts.layout"));
const ErrorPageLayout = lazy(
  () => import("../layouts/error-page/error-page.layout"),
);

const LoadingFallback: React.FC = () => (
  <div
    className="loading-fallback"
    style={{ padding: "2rem", color: "#e1e1e6", textAlign: "center" }}
  >
    <h2>Loading...</h2>
  </div>
);

const AppRouter: React.FC = () => {
  return (
    <BrowserRouter>
      <Suspense fallback={<LoadingFallback />}>
        <Routes>
          <Route path={ROUTE_PATHS.DASHBOARD} element={<DashboardLayout />} />
          <Route path={ROUTE_PATHS.CHARTS} element={<ChartsLayout />} />
          <Route path={ROUTE_PATHS.ERROR_PAGE} element={<ErrorPageLayout />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
};

export default AppRouter;
