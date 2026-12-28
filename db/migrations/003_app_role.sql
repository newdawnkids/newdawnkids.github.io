CREATE ROLE wn_web LOGIN NOSUPERUSER NOBYPASSRLS;
GRANT USAGE ON SCHEMA public TO wn_web;
GRANT SELECT ON content_items, v_top_content, users, subscriptions TO wn_web;
GRANT SELECT, INSERT, UPDATE, DELETE ON user_progress TO wn_web;
GRANT INSERT ON analytics_events, audit_logs TO wn_web;
GRANT USAGE ON SEQUENCE analytics_events_id_seq, audit_logs_id_seq TO wn_web;
GRANT SELECT (id) ON analytics_events TO wn_web;
GRANT SELECT (id, event_name, item_id, created_at) ON analytics_events TO wn_web;
