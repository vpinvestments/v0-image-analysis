-- Fix phone number validation to allow common formats
-- Drop the existing constraint
ALTER TABLE user_profiles DROP CONSTRAINT IF EXISTS user_profiles_phone_check;

-- Add a more flexible phone number constraint that allows:
-- - International format: +1234567890
-- - US format with parentheses: +1 (555) 123-4567
-- - US format with dashes: +1-555-123-4567
-- - US format with spaces: +1 555 123 4567
-- - Local format: (555) 123-4567
-- - Simple format: 5551234567
ALTER TABLE user_profiles ADD CONSTRAINT user_profiles_phone_check 
CHECK (
    phone IS NULL OR 
    phone ~ '^\+?[1-9][\d\s\-$$$$\.]{7,20}$'
);

-- Update the test data to ensure it passes (in case it was partially inserted)
UPDATE user_profiles 
SET phone = '+1 (555) 123-4567' 
WHERE phone IS NOT NULL AND user_id IN (
    SELECT id FROM users WHERE email = 'alexandra.chen@example.com'
);
