# SchoolPortal

A school management web app for students, parents, and staff — covering homework, fees, attendance, syllabus tracking, and admin controls, all with localStorage persistence.

## Run & Operate

- `pnpm --filter @workspace/school-mgmt run dev` — run the frontend (via workflow)
- `pnpm --filter @workspace/api-server run dev` — run the API server (port 8080)
- `pnpm run typecheck` — full typecheck across all packages
- Admin password (default): `admin123` — stored in localStorage key `school_admin_password`

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: React + Vite + Tailwind CSS v4 + shadcn/ui
- Routing: wouter
- State: React Context (SchoolContext) + localStorage
- API: Express 5 (backend exists but app is frontend-only/localStorage)
- No database required for the school app (localStorage only)

## Where things live

- `artifacts/school-mgmt/src/` — main app
  - `pages/student/` — Dashboard, Diary, Syllabus, Fees, Teachers, Notebooks, Attendance
  - `pages/admin/` — Login, Dashboard, Homework, Notebooks, Fees, Notices
  - `components/` — MainLayout, AdminLayout, ThemeProvider, shadcn ui/
  - `context/SchoolContext.tsx` — global state + localStorage sync
  - `lib/storage.ts` — types, seed data, localStorage helpers

## Architecture decisions

- Pure frontend SPA — all data in localStorage, no backend calls from school app
- SchoolContext wraps the entire app; all pages read/write via context which persists to localStorage immediately
- Admin route protection via `isAdmin` state + `sessionStorage` (survives page refresh in same tab)
- Wouter used for routing with `BASE_URL` as base path
- ThemeProvider syncs dark/light mode to localStorage and toggles `.dark` class on `<html>`

## Product

Student/parent view: Dashboard summary, Digital Diary (homework + done toggle), Syllabus Tracker (per-subject checklists with progress bars), Fee Status (paid/pending history), Teacher Contact (email/call links), Notebook Status (checked/pending/needs attention), Attendance calendar + notices.

Admin view (password: admin123): Add/delete homework, toggle notebook statuses, mark fees as paid, post/delete school notices.

## User preferences

- Indian rupee (₹) formatting for fees
- Indian date formatting (en-IN locale)
- Dark mode toggle in sidebar

## Gotchas

- Admin session uses `sessionStorage` — logging out or closing the tab ends the session
- To reset all data, clear localStorage keys prefixed with `school_`
- The API server (`/api`) exists but is not used by the school app — it's the monorepo shared backend

## Pointers

- See `pnpm-workspace` skill for workspace/TypeScript setup
- shadcn components live in `artifacts/school-mgmt/src/components/ui/`
