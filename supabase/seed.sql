-- Run this in your Supabase SQL Editor
-- Project: https://app.supabase.com → SQL Editor → New Query

-- 1. Create the courses table
create table if not exists courses (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  progress integer not null default 0 check (progress >= 0 and progress <= 100),
  icon_name text not null default 'BookOpen',
  created_at timestamptz default now()
);

-- 2. Enable Row Level Security (recommended)
alter table courses enable row level security;

-- 3. Allow public read access (anon key can read)
create policy "Allow public read"
  on courses for select
  using (true);

-- 4. Seed with mock data
insert into courses (title, progress, icon_name) values
  ('Advanced React Patterns', 75, 'Layers'),
  ('TypeScript Mastery', 42, 'Code2'),
  ('System Design Fundamentals', 91, 'Network'),
  ('GraphQL & API Design', 28, 'Globe');
