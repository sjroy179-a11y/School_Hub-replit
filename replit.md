# SchoolPortal

A school management platform for students, parents, and staff — web app + mobile app. Covers homework, fees, attendance, syllabus tracking, and admin controls.

## Run & Operate

- `pnpm --filter @workspace/school-mgmt run dev` — web frontend (via workflow, port dynamic)
- `pnpm --filter @workspace/school-mobile run dev` — Expo mobile app (via workflow, port 20242)
- `pnpm --filter @workspace/api-server run dev` — API server (port 8080)
- `pnpm run typecheck` — full typecheck across all packages
- Admin password (default): `admin123`

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- **Web**: React + Vite + Tailwind CSS v4 + shadcn/ui + wouter routing + localStorage
- **Mobile**: Expo SDK 54 + expo-router + React Native + AsyncStorage
- API: Express 5 (exists but not used by either app — all data is local)

## Where things live

- `artifacts/school-mgmt/src/` — web app
  - `pages/student/` — Dashboard, Diary, Syllabus, Fees, Teachers, Notebooks, Attendance
  - `pages/admin/` — Login, Dashboard, Homework, Notebooks, Fees, Notices
  - `context/SchoolContext.tsx` — global state + localStorage sync
  - `lib/storage.ts` — types, seed data, localStorage helpers
- `artifacts/school-mobile/` — Expo mobile app
  - `app/(tabs)/` — Home, Diary, Syllabus, Fees, More (5 tabs)
  - `app/teachers|notebooks|attendance|profile.tsx` — stack screens from More tab
  - `app/admin/` — Admin login + Homework/Notebooks/Fees/Notices management
  - `context/SchoolContext.tsx` — same shape as web, AsyncStorage-backed
  - `lib/storage.ts` — types + seed data + AsyncStorage helpers
  - `constants/colors.ts` — synced color palette from web app

## Architecture decisions

- Pure frontend apps — all data in localStorage (web) / AsyncStorage (mobile), no backend calls
- Both apps share the same color palette: primary #2B4BA8 (navy), secondary #F59E0B (amber)
- Mobile uses NativeTabs with liquid glass on iOS 26+, falls back to classic BlurView tabs
- Admin route protection via isAdmin context state (persisted to storage across sessions on mobile)
- Mobile UUID generation uses `Date.now() + Math.random()` (no uuid package — crypto issue on RN)

## Product

Student/parent view: Dashboard (6 stat cards), Digital Diary (homework + done toggle), Syllabus Tracker (per-subject checklists with progress bars), Fee Status (paid/pending history), Teacher Contact (email/call links), Notebook Status, Attendance calendar + notices.

Admin view (password: admin123): Add/delete homework, toggle notebook statuses, mark fees as paid, post/delete school notices.

## User preferences

- Indian rupee (₹) formatting for fees
- Indian date formatting (en-IN locale)

## Gotchas

- Web admin session uses `sessionStorage` — closing tab resets it; mobile admin uses AsyncStorage (persists)
- To reset mobile data: clear AsyncStorage keys prefixed with `school_`
- Android testing: scan Expo QR code with Expo Go app. iOS publishing: use Replit's Expo Launch.

## Pointers

- See `pnpm-workspace` skill for workspace/TypeScript setup
- shadcn components live in `artifacts/school-mgmt/src/components/ui/`
