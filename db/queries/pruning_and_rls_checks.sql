-- 1. Content pruning candidates (negative or zero engagement after views)
SELECT
  id,
  slug,
  kind,
  title,
  subject,
  views,
  likes,
  dislikes,
  completions,
  engagement_score
FROM v_top_content
WHERE engagement_score < 0
   OR (views >= 5 AND completions = 0 AND likes = 0)
ORDER BY engagement_score ASC, views DESC;

-- 2. RLS verification (run as wn_app or non-superuser role with FORCE ROW LEVEL SECURITY)
BEGIN;
INSERT INTO users (id, email, role) VALUES
  ('11111111-1111-1111-1111-111111111111', 'parent-a@example.com', 'parent'),
  ('22222222-2222-2222-2222-222222222222', 'parent-b@example.com', 'parent')
ON CONFLICT (id) DO NOTHING;

INSERT INTO user_progress (user_id, item_id, status, score) VALUES
  ('11111111-1111-1111-1111-111111111111', 'exp-01', 'completed', 100),
  ('22222222-2222-2222-2222-222222222222', 'exp-03', 'in_progress', 50)
ON CONFLICT DO NOTHING;

-- Check policies present on user_progress
SELECT schemaname, tablename, policyname, permissive, cmd, qual
FROM pg_policies
WHERE tablename IN ('users', 'subscriptions', 'user_progress');

-- Test session context for parent A
SELECT set_config('app.current_user_id', '11111111-1111-1111-1111-111111111111', true);
SELECT user_id, item_id, status FROM user_progress;
ROLLBACK;
