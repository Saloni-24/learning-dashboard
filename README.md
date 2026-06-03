# LearnOS — Student Dashboard

A futuristic, high-fidelity learning dashboard built with Next.js App Router, Supabase, Tailwind CSS, and Framer Motion.

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 15 (App Router) |
| Database | Supabase (PostgreSQL) |
| Styling | Tailwind CSS v4 |
| Animations | Framer Motion |
| Icons | Lucide React |
| Language | TypeScript |

---

## Architecture Decisions

### Server / Client Component Split

- **Server Components** handle all Supabase data fetching. No credentials are ever sent to the browser.
- **Client Components** (`'use client'`) are used only where interactivity is required: Sidebar state, Framer Motion animations, mobile nav.
- `CoursesSection` is wrapped in `<Suspense>` enabling streaming + skeleton fallbacks.

### Data Fetching Flow

```
app/dashboard/page.tsx (Server)
  └── <Suspense fallback={<CourseGridSkeleton />}>
        └── <CoursesSection /> (async Server Component)
              └── getCourses() → Supabase → CourseGrid (Client)
```

`getCourses()` falls back to mock data if Supabase env vars are absent — zero-config local dev.

### Animation Strategy

All animations use `transform` and `opacity` exclusively — zero layout shifts, GPU-accelerated:

- **Staggered entrance**: variants + staggerChildren in CourseGrid
- **Card hover**: whileHover with spring physics (stiffness: 300, damping: 20)
- **Sidebar collapse**: motion.nav animating width with spring
- **Active nav**: layoutId="sidebar-active" for FLIP transitions
- **Progress bars**: motion.div from width 0 to fetched value

---

## Getting Started

```bash
git clone <your-repo-url>
cd learning-dashboard
npm install
cp .env.example .env.local
# Edit .env.local with your Supabase credentials
# (leave blank to use built-in mock data)
npm run dev
```

## Supabase Setup

Run `supabase/seed.sql` in the Supabase SQL Editor to create and seed the `courses` table.

## Deployment

Deploy to Vercel and add env vars in project settings.
