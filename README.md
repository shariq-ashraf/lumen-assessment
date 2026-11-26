# Lumen: landing page + admin dashboard

Next.js 14 (App Router), TypeScript, Tailwind CSS, Recharts, lucide-react.

## Run
    npm install
    npm run dev   # http://localhost:3000

## Routes
- `/` landing page (navbar, hero, mockup, features, how it works, pricing with monthly/yearly toggle, testimonials, FAQ, footer)
- `/dashboard` overview: stat cards, revenue chart (7 days / 30 days / 12 months)
- `/dashboard/users` search, role/status filters, sorting, pagination, add/edit/delete with validation, toasts, skeletons, empty state
- `/dashboard/settings` profile, notification toggle, password form (demo only)

Dark mode toggle is in the dashboard top bar. Data comes from `src/lib/api.ts`, a mock async API held in memory (resets on refresh).

## Deploy
Push to GitHub, import the repo in Vercel, keep the defaults.
