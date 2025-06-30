-- First, let's check what users exist
SELECT id, email, name, password, is_admin, created_at 
FROM users 
WHERE email IN ('test@example.com', 'admin@vpinvestments.com');

-- Delete existing test users if they exist (to ensure clean state)
DELETE FROM users WHERE email IN ('test@example.com', 'admin@vpinvestments.com');

-- Create the test users with correct credentials
INSERT INTO users (email, name, password, is_admin, kyc_status, created_at) 
VALUES 
  ('test@example.com', 'Test User', 'password123', false, 'not_started', NOW()),
  ('admin@vpinvestments.com', 'Admin User', 'admin123', true, 'approved', NOW());

-- Verify the users were created
SELECT id, email, name, password, is_admin, kyc_status, created_at 
FROM users 
WHERE email IN ('test@example.com', 'admin@vpinvestments.com');
