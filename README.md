# Nexus — Student Dashboard

A futuristic learning dashboard built with **Next.js 14**, **Supabase**, **Framer Motion**, and **Tailwind CSS**.

---

## 🚀 Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. Set up Supabase

1. Create a free project at [supabase.com](https://supabase.com)
2. Go to **SQL Editor** and run:

```sql
create table courses (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  progress integer not null default 0,
  icon_name text not null default 'BookOpen',
  created_at timestamptz default now()
);

-- Seed data
insert into courses (title, progress, icon_name) values
  ('Advanced React Patterns', 75, 'Layers'),
  ('TypeScript Mastery', 42, 'Code2'),
  ('System Design Fundamentals', 91, 'Network'),
  ('GraphQL & API Design', 28, 'Globe');
```

3. Copy your credentials from **Project Settings → API**

### 3. Configure environment
```bash
cp .env.example .env.local
# Fill in your NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY
```

### 4. Run the dev server
```bash
npm run dev
```

> **Note**: The app ships with fallback data, so it works even without Supabase configured.

---

## 🏗️ Architecture

### Server / Client Component Split

| Component | Type | Reason |
|---|---|---|
| `app/dashboard/page.tsx` | **Server Component** | Fetches course data from Supabase via RSC |
| `components/dashboard/BentoGrid.tsx` | **Client Component** | Framer Motion stagger animations require `useEffect` |
| `components/dashboard/Sidebar.tsx` | **Client Component** | Manages collapsed state with `useState` |
| `components/dashboard/CourseCard.tsx` | **Client Component** | `whileHover`, `useInView` animation hooks |
| `components/ui/ProgressBar.tsx` | **Client Component** | `useInView` + `useMotionValue` for animated fill |

### Data Fetching Strategy
- `lib/data.ts` → `getCourses()` runs **server-side** inside a Server Component
- Falls back to static mock data if Supabase env vars are missing (great for demo/review)
- `Suspense` boundary in `page.tsx` shows skeleton loaders during fetch

### Animation Architecture
- **Page load**: `staggerChildren` variant in `BentoGrid` — tiles fade+translateY in sequence
- **Hover**: `whileHover` with `type: "spring", stiffness: 300, damping: 20` on all cards
- **Progress bars**: `useInView` triggers `width` animation from 0 → value on first visibility
- **Sidebar active state**: `layoutId="sidebar-active-bg"` — background slides between nav items
- **Zero layout shifts**: All animations use only `transform` and `opacity` (GPU-composited)

### Responsive Breakpoints
- **Mobile (`< 768px`)**: Single column grid, sidebar hidden, bottom nav bar shown
- **Tablet (`768–1024px`)**: 2-column grid, sidebar visible (collapses to icon-only via spring animation)
- **Desktop (`> 1024px`)**: 3-column bento grid, full sidebar

---

## 🎨 Design Decisions

- **Font**: DM Serif Display (headings) + DM Sans (body) + DM Mono (data/labels) — chosen for their editorial quality
- **Color system**: Deep near-black base (`#080b12`) with cyan/violet/emerald accents — avoids the cliché purple gradient
- **Noise textures**: SVG-based grain overlay on tiles for tactile depth
- **Grid pattern**: Subtle dot grid in hero tile background for depth without distraction

---

## 📦 Deployment (Vercel)

1. Push to GitHub
2. Import repo in Vercel
3. Add environment variables in Vercel dashboard
4. Deploy

Never commit `.env.local` — it's in `.gitignore`.
