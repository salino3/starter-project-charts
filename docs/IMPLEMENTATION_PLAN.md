# Implementation Plan: AppRouter and Lazy-Loaded Layouts

This plan outlines the step-by-step implementation of the routing system with lazy-loaded layouts.

## Files to be Created

1. **Layouts**:
   - `front/src/layouts/dashboard/dashboard.layout.tsx`
   - `front/src/layouts/dashboard/dashboard.styles.scss`
   - `front/src/layouts/charts/charts.layout.tsx`
   - `front/src/layouts/charts/charts.styles.scss`
   - `front/src/layouts/error-page/error-page.layout.tsx`
   - `front/src/layouts/error-page/error-page.styles.scss`

2. **Router**:
   - `front/src/router/routes.interface.ts`
   - `front/src/router/AppRouter.tsx`

## Files to be Modified

- For now don't spend a lot of effort on styles layouts'
- AppRouter component you can use it inside App file
- `front/src/App.tsx`: Replace the default content with the `AppRouter` component.

---

## Micro-Tasks

### Phase 1: Layouts Creation

- [x] **Task 1.1**: Create `front/src/layouts/dashboard/dashboard.layout.tsx` and its styles `dashboard.styles.scss`.
- [x] **Task 1.2**: Create `front/src/layouts/charts/charts.layout.tsx` and its styles `charts.styles.scss`.
- [x] **Task 1.3**: Create `front/src/layouts/error-page/error-page.layout.tsx` and its styles `error-page.styles.scss`.

### Phase 2: Router Setup

- [x] **Task 2.1**: Create `front/src/router/routes.interface.ts` defining the route paths and the `AppRoute` interface.
- [x] **Task 2.2**: Create `front/src/router/AppRouter.tsx` using `react-router-dom` (v7) and React `lazy()` to load the layouts.

### Phase 3: Integration & Verification

- [x] **Task 3.1**: Modify `front/src/App.tsx` to render `AppRouter`.
- [x] **Task 3.2**: Run build check (`npm run build` or `pnpm build`) to verify TypeScript and Vite compilation.
