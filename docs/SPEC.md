# Specification: AppRouter and Routing Structure with Lazy-Loaded Layouts

## 1. Overview

This specification defines the routing architecture for the frontend application using `react-router-dom` (v7). The goal is to establish a clean, typed routing system with a dedicated `AppRouter` component, a route interface defining the routes for Dashboard, Charts, and an Error Page, and lazy-loaded layout components.

## 2. Requirements (EARS Notation)

- **System Route Definition**:
  - **WHEN** the application is initialized, **THEN** the system shall define a strongly-typed interface/structure representing the available routes (`dashboard`, `charts`, `error-page`).
- **Dashboard Route**:
  - **WHEN** the user navigates to the root path (`/`) or `/dashboard`, **THEN** the system shall render the lazy-loaded `DashboardLayout` component.
- **Charts Route**:
  - **WHEN** the user navigates to `/charts`, **THEN** the system shall render the lazy-loaded `ChartsLayout` component.
- **Error Page Route**:
  - **WHEN** the user navigates to an undefined path, **THEN** the system shall render the lazy-loaded `ErrorPageLayout` component.
- **Lazy Loading**:
  - **WHEN** routes are loaded, **THEN** the system shall use React's `lazy()` function to dynamically import the layout components, wrapped in a `Suspense` fallback.

## 3. File Structure & Components

The files will be organized as follows:

### Layouts Folder (`front/src/layouts/`)

- `front/src/layouts/dashboard/dashboard.layout.tsx`: Dashboard layout component.
- `front/src/layouts/dashboard/dashboard.styles.scss`: Styles for the Dashboard layout.
- `front/src/layouts/charts/charts.layout.tsx`: Charts layout component.
- `front/src/layouts/charts/charts.styles.scss`: Styles for the Charts layout.
- `front/src/layouts/error-page/error-page.layout.tsx`: Error page layout component.
- `front/src/layouts/error-page/error-page.styles.scss`: Styles for the Error page layout.

### Router Folder (`front/src/router/`)

- `front/src/router/routes.interface.ts`: Defines the TypeScript interfaces, types, and constants for the routes.
- `front/src/router/AppRouter.tsx`: The main router component configuring the `react-router-dom` routes using React `lazy()` imports.

## 4. Interface Definition

The interface file (`routes.interface.ts`) will define:

- An enum or constant object for route paths.
- A TypeScript interface representing the route configuration or route metadata.

```typescript
export interface AppRoute {
  path: string;
  name: string;
  element: React.ReactNode;
}
```

## 5. Edge Cases & Error Handling

- **Invalid URL**: Any URL that does not match `/`, `/dashboard`, or `/charts` must be caught by a wildcard route (`*`) and render the `ErrorPageLayout` component.
- **Type Safety**: All route paths used in navigation must be referenced from the route interface/constants to prevent hardcoded string errors.
- **Loading State**: A loading fallback (e.g., a spinner or simple text) must be displayed while lazy-loaded components are being fetched.
