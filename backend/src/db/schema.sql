-- PostgreSQL Schema for Suman Das Interactive Engineering Portfolio

CREATE TABLE IF NOT EXISTS profile (
  id INTEGER PRIMARY KEY DEFAULT 1,
  full_name TEXT NOT NULL,
  studio_handle TEXT NOT NULL,
  tagline TEXT NOT NULL,
  bio TEXT NOT NULL,
  location TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  linkedin_url TEXT NOT NULL,
  focus_pillars JSONB NOT NULL DEFAULT '[]'::jsonb,
  principles JSONB NOT NULL DEFAULT '[]'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS projects (
  id SERIAL PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  subtitle TEXT NOT NULL,
  domain_tag TEXT NOT NULL,
  accent_color TEXT NOT NULL DEFAULT '#22d3ee',
  summary TEXT NOT NULL,
  architecture_flow JSONB NOT NULL DEFAULT '[]'::jsonb,
  tech_stack JSONB NOT NULL DEFAULT '[]'::jsonb,
  interactive_demo JSONB NOT NULL DEFAULT '{}'::jsonb,
  stars INTEGER NOT NULL DEFAULT 0,
  display_order INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS skills (
  id SERIAL PRIMARY KEY,
  category TEXT NOT NULL,
  name TEXT NOT NULL,
  is_core BOOLEAN NOT NULL DEFAULT FALSE,
  display_order INTEGER NOT NULL DEFAULT 0,
  UNIQUE (category, name)
);

CREATE TABLE IF NOT EXISTS contact_messages (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  company TEXT DEFAULT '',
  inquiry_type TEXT NOT NULL DEFAULT 'Collaboration',
  message TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_skills_category ON skills (category, display_order);
CREATE INDEX IF NOT EXISTS idx_projects_order ON projects (display_order);
CREATE INDEX IF NOT EXISTS idx_contact_created ON contact_messages (created_at DESC);
