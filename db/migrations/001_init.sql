-- WonderNest Hybrid Platform — PostgreSQL Schema ("Data Is King")
-- Compatible with Neon Serverless Postgres (scales to zero, never pauses on idle) & local Postgres 16+

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Users & Profiles (server-side auth; never trust client localStorage)
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  display_name TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'user' CHECK (role IN ('user', 'parent', 'teacher', 'admin')),
  age_group TEXT DEFAULT 'Ages 5–8',
  favourite_subjects TEXT[] DEFAULT '{}',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Subscriptions & Entitlements (updated ONLY by signed Stripe webhooks)
CREATE TABLE IF NOT EXISTS subscriptions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  stripe_customer_id TEXT UNIQUE,
  stripe_subscription_id TEXT UNIQUE,
  plan TEXT NOT NULL DEFAULT 'free' CHECK (plan IN ('free', 'family', 'classroom')),
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'trialing', 'past_due', 'canceled')),
  current_period_end TIMESTAMPTZ,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Content catalog (experiments & printables) with SEO metadata
CREATE TABLE IF NOT EXISTS content_items (
  id TEXT PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  kind TEXT NOT NULL CHECK (kind IN ('experiment', 'printable')),
  title TEXT NOT NULL,
  subject TEXT NOT NULL,
  age_group TEXT NOT NULL,
  difficulty TEXT,
  seo_title TEXT,
  seo_description TEXT,
  is_premium BOOLEAN NOT NULL DEFAULT FALSE,
  published_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- First-party event telemetry ("data is the king")
-- Tracks views, likes, dislikes, completions, searches, SEO referrers, and drop-offs
CREATE TABLE IF NOT EXISTS analytics_events (
  id BIGSERIAL PRIMARY KEY,
  user_id UUID REFERENCES users(id) ON DELETE SET NULL,
  session_id TEXT NOT NULL,
  event_name TEXT NOT NULL CHECK (event_name IN (
    'page_view', 'experiment_view', 'printable_view',
    'like', 'dislike', 'complete', 'search', 'signup',
    'checkout_start', 'checkout_complete', 'pdf_download'
  )),
  item_id TEXT REFERENCES content_items(id) ON DELETE SET NULL,
  search_query TEXT,
  utm_source TEXT,
  utm_medium TEXT,
  utm_campaign TEXT,
  referrer TEXT,
  metadata JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_events_name_time ON analytics_events (event_name, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_events_item ON analytics_events (item_id, created_at DESC);

-- User progress (per-user likes/dislikes/completions)
CREATE TABLE IF NOT EXISTS user_progress (
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  item_id TEXT NOT NULL REFERENCES content_items(id) ON DELETE CASCADE,
  liked BOOLEAN NOT NULL DEFAULT FALSE,
  disliked BOOLEAN NOT NULL DEFAULT FALSE,
  completed BOOLEAN NOT NULL DEFAULT FALSE,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, item_id)
);

-- Security audit log (admin actions, webhook events, auth changes)
CREATE TABLE IF NOT EXISTS audit_logs (
  id BIGSERIAL PRIMARY KEY,
  actor_user_id UUID REFERENCES users(id) ON DELETE SET NULL,
  action TEXT NOT NULL,
  target TEXT,
  ip_hash TEXT,
  details JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Analytics view: Top experiments & printables by engagement score
CREATE OR REPLACE VIEW v_top_content AS
SELECT
  c.id,
  c.slug,
  c.kind,
  c.title,
  c.subject,
  COUNT(*) FILTER (WHERE e.event_name IN ('experiment_view', 'printable_view')) AS views,
  COUNT(*) FILTER (WHERE e.event_name = 'like') AS likes,
  COUNT(*) FILTER (WHERE e.event_name = 'dislike') AS dislikes,
  COUNT(*) FILTER (WHERE e.event_name = 'complete') AS completions,
  COUNT(*) FILTER (WHERE e.event_name = 'pdf_download') AS downloads,
  (
    COUNT(*) FILTER (WHERE e.event_name IN ('experiment_view', 'printable_view')) * 1 +
    COUNT(*) FILTER (WHERE e.event_name = 'like') * 3 +
    COUNT(*) FILTER (WHERE e.event_name = 'complete') * 5 -
    COUNT(*) FILTER (WHERE e.event_name = 'dislike') * 2
  ) AS engagement_score
FROM content_items c
LEFT JOIN analytics_events e ON e.item_id = c.id
GROUP BY c.id, c.slug, c.kind, c.title, c.subject
ORDER BY engagement_score DESC;

-- Row Level Security (RLS) so users can ONLY access their own rows
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE subscriptions ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_progress ENABLE ROW LEVEL SECURITY;

CREATE POLICY users_self_select ON users
  FOR SELECT USING (id = NULLIF(current_setting('app.current_user_id', true), '')::uuid);

CREATE POLICY progress_self_all ON user_progress
  FOR ALL USING (user_id = NULLIF(current_setting('app.current_user_id', true), '')::uuid)
  WITH CHECK (user_id = NULLIF(current_setting('app.current_user_id', true), '')::uuid);

CREATE POLICY subs_self_select ON subscriptions
  FOR SELECT USING (user_id = NULLIF(current_setting('app.current_user_id', true), '')::uuid);
