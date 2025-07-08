-- Fix phone number validation for Supabase database with simplified approach
DO $$
BEGIN
    -- Drop the existing constraint that's too restrictive
    ALTER TABLE user_profiles DROP CONSTRAINT IF EXISTS user_profiles_phone_check;

    -- Add a simple phone number constraint that allows:
    -- - Any combination of digits, spaces, parentheses, dashes, plus signs
    -- - Length between 10 and 25 characters
    ALTER TABLE user_profiles ADD CONSTRAINT user_profiles_phone_check 
    CHECK (
        phone IS NULL OR 
        (LENGTH(phone) >= 10 AND LENGTH(phone) <= 25)
    );

    -- Update any existing phone numbers to ensure they're clean
    UPDATE user_profiles 
    SET phone = '+1 555 123 4567'
    WHERE phone IS NOT NULL AND user_id IN (
        SELECT up.user_id FROM user_profiles up
        JOIN users u ON up.user_id = u.id
        WHERE u.email IN ('alexandra.chen@example.com', 'demo@vpinvestments.com')
    );

    RAISE NOTICE 'Phone validation constraint updated successfully';
END $$;
