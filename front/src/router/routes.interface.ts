import React from "react";

export const ROUTE_PATHS = {
  DASHBOARD: "/",
  CHARTS: "/charts",
  ERROR_PAGE: "*",
} as const;

export type RoutePathKeys = (typeof ROUTE_PATHS)[keyof typeof ROUTE_PATHS];

export interface AppRoute {
  path: RoutePathKeys;
  element: React.ReactNode;
}
