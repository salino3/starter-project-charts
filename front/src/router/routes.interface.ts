import React from "react";

export interface AppRoute {
  path: string;
  name: string;
  element: React.ReactNode;
}

export const ROUTE_PATHS = {
  DASHBOARD: "/",
  CHARTS: "/charts",
  ERROR_PAGE: "*",
} as const;

export type RoutePathKeys = keyof typeof ROUTE_PATHS;
