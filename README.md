# Pathly

**Master AI. Build Your Future.**

Pathly is a full-stack AI-powered learning platform for students built with **Next.js (App Router)**, **React**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion**, **Supabase**, and the **Google Gemini API**.

## Features

- **Landing Experience (`/`)** — Dark obsidian UI (`#08090F`) with violet/cyan/pink accents, custom 3D-inspired SVG/CSS orbital learning-path visual, 8 task categories, featured tools, interactive roadmap preview, tutor/tasks preview, and portfolio showcase.
- **AI Tool Discovery (`/explore`, `/explore/[slug]`)** — 32 curated AI tools across 8 categories (Coding, Presentations, Design, Research, Automation, Writing, Data Analysis, Media) with live search, category/difficulty/access-model/saved filters, persistent bookmarks, side-by-side comparison (up to 4 tools), learning objectives, practical tasks, official links, and pricing-verification notes.
- **Intelligent Onboarding (`/onboarding`)** — Validated 4-step flow capturing career goal (7 tracks), skill level, focus interests, and daily learning pace.
- **Personalised Roadmap Engine (`/roadmap`)** — Deterministic roadmap generator producing milestones, prerequisites, estimated hours/days, recommended tools, practical exercises, interactive completion tracking, regeneration, and direct tutor links.
- **Gemini Study Tutor (`/tutor`)** — Multi-turn AI tutor powered server-side by `/api/tutor` (`gemini-3.5-flash-lite` default), anchored to the learner's active roadmap milestone and practical exercise.
- **Practical Tasks & Gemini Evaluation (`/tasks`)** — Submit completed work for rubric-based scoring (0–100), strengths, improvement suggestions, deduplicated XP rewards (`+100 XP` once per passed task), and 1-click conversion into portfolio entries.
- **Dashboard & Learning Analytics (`/dashboard`)** — Tracks real XP, level progression, UTC activity streaks, earned badges, activity history, saved tools, next recommended lesson, and active roadmap progress.
- **Portfolio Builder (`/portfolio`, `/portfolio/[id]`)** — Convert passed tasks or add custom projects, toggle **Public / Private** privacy enforced by Supabase RLS, and share public `/portfolio/[id]` URLs.
- **Secure Admin Dashboard (`/admin`)** — Protected by `public.admin_users` + RLS (`public.is_pathly_admin()`) for creating, publishing, and deleting managed AI tools and practical learning tasks.
- **Email Authentication & Sync (`/login`, `/auth/callback`)** — Supabase Auth with Next.js 16 `src/proxy.ts` session refresh and automatic upward migration from localStorage on first sign-in.

## Tech Stack

- **Framework:** Next.js 16.5 (App Router, Turbopack, Cache Components, Partial Prefetching)
- **UI & Motion:** React 19, TypeScript, Tailwind CSS v4, Lucide React, Framer Motion
- **Auth & Database:** Supabase (`@supabase/supabase-js`, `@supabase/ssr`) with Row-Level Security
- **AI Backend:** Google Gemini API (`GEMINI_API_KEY`, server-side only)

## Local Setup

1. **Install dependencies**
   ```bash
   cd pathly-app
   npm install
   ```

2. **Configure Supabase**
   - Create a Supabase project and enable Email Authentication.
   - In **SQL Editor**, run both migrations in order:
     1. `supabase/schema.sql` (auth-scoped `learner_states` + RLS)
     2. `supabase/phase4_migration.sql` (`task_submissions`, deduplicated `xp_events`, `portfolio_entries`, `admin_users`, `managed_tools`, `managed_tasks` + RLS)
   - Under **Authentication → URL Configuration → Redirect URLs**, add:
     - `http://localhost:3000/auth/callback`
     - `https://<your-production-domain>/auth/callback`
   - To grant yourself admin access on `/admin`, run in SQL Editor:
     ```sql
     insert into public.admin_users (user_id)
     select id from auth.users where email = 'you@example.com'
     on conflict (user_id) do nothing;
     ```

3. **Configure environment variables**
   Copy `.env.example` to `.env.local` and fill in your values:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=
   NEXT_PUBLIC_SUPABASE_ANON_KEY=
   GEMINI_API_KEY=
   GEMINI_MODEL=gemini-3.5-flash-lite
   ```
   > Keep `GEMINI_API_KEY` server-side only. Never prefix it with `NEXT_PUBLIC_` or commit `.env.local`.

4. **Run the development server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000).

## Essential Checks

```bash
npx next typegen
npx tsc --noEmit
npm run lint
npm run build
```

## Deploy to GitHub & Vercel

1. **Push to GitHub**
   - Confirm `.env.local` is ignored (`git status` should not list it).
   - Commit and push the `pathly-app` repository to GitHub.
2. **Import into Vercel**
   - Create a new Vercel project linked to your GitHub repo.
   - If the repository root is the parent folder (`Pathly`), set **Root Directory** to `pathly-app`.
   - Add `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `GEMINI_API_KEY`, and optionally `GEMINI_MODEL` under **Project Settings → Environment Variables**.
   - Deploy and add your final Vercel URL (`https://<project>.vercel.app/auth/callback`) to Supabase Redirect URLs.

## Security Notes

- All learner tables enforce strict RLS (`auth.uid() = user_id`).
- `public.xp_events` enforces `unique (user_id, event_key)` so XP cannot be awarded twice for the same milestone, task, or portfolio publish.
- `public.portfolio_entries` exposes rows publicly **only** when `is_public = true`.
- `public.admin_users` blocks client writes; admin mutations require membership verified by `public.is_pathly_admin()`.
- `GEMINI_API_KEY` is read only inside server-side route handlers (`/api/tutor`, `/api/tasks/evaluate`).
