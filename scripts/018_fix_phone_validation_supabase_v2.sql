-- Fix phone number validation for Supabase database
DO $$
BEGIN
    -- Drop the existing constraint that's too restrictive
    ALTER TABLE user_profiles DROP CONSTRAINT IF EXISTS user_profiles_phone_check;

    -- Add a more flexible phone number constraint that allows common formats:
    -- - International format: +1234567890
    -- - US format with parentheses: +1 (555) 123-4567
    -- - US format with dashes: +1-555-123-4567
    -- - US format with spaces: +1 555 123 4567
    -- - Local format: (555) 123-4567
    -- - Simple format: 5551234567
    -- - Formats with extensions: +1 (555) 123-4567 ext 123
    ALTER TABLE user_profiles ADD CONSTRAINT user_profiles_phone_check 
    CHECK (
        phone IS NULL OR 
        LENGTH(phone) >= 10 AND LENGTH(phone) <= 25 AND
        phone ~ '^[\+]?[0-9\s\-$$$$\.ext]{10,25}$'
    );

    -- Update any existing phone numbers that might not match
    UPDATE user_profiles 
    SET phone = REGEXP_REPLACE(phone, '[^0-9\+\-$$$$\s\.]', '', 'g')
    WHERE phone IS NOT NULL;

    RAISE NOTICE 'Phone validation constraint updated successfully';
END $$;
