-- Brand Generation Platform - Initial Schema
-- Run this in Supabase SQL Editor or via Supabase CLI

-- Brand configurations (voice guidelines, prompt templates)
CREATE TABLE IF NOT EXISTS brand_configs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  voice_guidelines JSONB DEFAULT '{}',
  prompt_templates JSONB DEFAULT '[]',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Generated images (from NanoBanana Pro)
CREATE TABLE IF NOT EXISTS generated_images (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  task_id TEXT UNIQUE NOT NULL,
  url TEXT NOT NULL,
  prompt TEXT,
  brand_config_id UUID REFERENCES brand_configs(id),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Optional: Copy history
CREATE TABLE IF NOT EXISTS copy_history (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  input TEXT,
  output TEXT,
  brand_config_id UUID REFERENCES brand_configs(id),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Optional: Brief history
CREATE TABLE IF NOT EXISTS brief_history (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  input TEXT,
  feedback TEXT,
  improved_brief TEXT,
  brand_config_id UUID REFERENCES brand_configs(id),
  created_at TIMESTAMPTZ DEFAULT NOW()
);
