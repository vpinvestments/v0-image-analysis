-- Check if test users exist
SELECT id, email, name, password, is_admin, created_at 
FROM users 
WHERE email IN ('test@example.com', 'admin@vpinvestments.com');

-- If they don't exist, create them
INSERT INTO users (email, name, password, is_admin, created_at) 
VALUES 
  ('test@example.com', 'Test User', 'password123', false, NOW()),
  ('admin@vpinvestments.com', 'Admin User', 'admin123', true, NOW())
ON CONFLICT (email) DO NOTHING;
