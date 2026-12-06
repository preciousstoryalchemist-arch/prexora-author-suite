-- Run this SQL in your Supabase project's SQL editor.
create table if not exists public.contact_submissions (
  id bigint generated always as identity primary key,
  name text not null,
  email text not null,
  "projectType" text not null,
  genre text,
  stage text not null,
  "wordCount" text,
  "servicesNeeded" text,
  "bookLink" text,
  description text not null,
  timeline text,
  "siteLanguage" text not null,
  created_at timestamptz not null default now()
);
alter table public.contact_submissions enable row level security;
-- Do not create an anonymous insert policy. The server uses the service-role key.
