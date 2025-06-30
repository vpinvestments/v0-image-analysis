-- Create test users for login testing
INSERT INTO users (id, email, name, password, is_admin, kyc_status, created_at) 
VALUES 
  (gen_random_uuid(), 'test@example.com', 'Test User', 'password123', false, 'not_started', NOW()),
  (gen_random_uuid(), 'admin@vpinvestments.com', 'Admin User', 'admin123', true, 'approved', NOW())
ON CONFLICT (email) DO UPDATE SET
  password = EXCLUDED.password,
  is_admin = EXCLUDED.is_admin,
  kyc_status = EXCLUDED.kyc_status;
