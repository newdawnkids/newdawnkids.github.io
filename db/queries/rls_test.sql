BEGIN;
INSERT INTO users (id,email,display_name) VALUES
 ('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa','a@example.test','A'),
 ('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb','b@example.test','B');
INSERT INTO user_progress (user_id,item_id)
 SELECT u.id, c.id FROM users u, (SELECT id FROM content_items LIMIT 1) c
 WHERE u.email LIKE '%@example.test';
SET LOCAL ROLE wn_web;
SELECT set_config('app.current_user_id','aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',true);
SELECT user_id FROM user_progress;
ROLLBACK;
