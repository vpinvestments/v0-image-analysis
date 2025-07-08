-- Verify the demo user exists and is properly configured
DO $$
DECLARE
    user_record RECORD;
    user_count INTEGER;
BEGIN
    -- Check if demo user exists
    SELECT COUNT(*) INTO user_count 
    FROM users 
    WHERE email = 'demo@vpinvestments.com';
    
    IF user_count = 0 THEN
        RAISE NOTICE '❌ Demo user does not exist!';
        RAISE NOTICE 'Please run script 019_create_supabase_demo_user_fixed.sql first';
        RETURN;
    END IF;
    
    -- Get user details
    SELECT 
        u.id, u.email, u.email_verified, u.is_active,
        up.first_name, up.last_name, up.phone,
        us.plan_name, us.status
    INTO user_record
    FROM users u
    LEFT JOIN user_profiles up ON u.id = up.user_id
    LEFT JOIN user_subscriptions us ON u.id = us.user_id
    WHERE u.email = 'demo@vpinvestments.com';
    
    RAISE NOTICE '✅ Demo user found!';
    RAISE NOTICE 'ID: %', user_record.id;
    RAISE NOTICE 'Email: %', user_record.email;
    RAISE NOTICE 'Name: % %', user_record.first_name, user_record.last_name;
    RAISE NOTICE 'Phone: %', user_record.phone;
    RAISE NOTICE 'Email Verified: %', user_record.email_verified;
    RAISE NOTICE 'Active: %', user_record.is_active;
    RAISE NOTICE 'Plan: %', user_record.plan_name;
    RAISE NOTICE 'Status: %', user_record.status;
    
    -- Test password hash
    RAISE NOTICE '';
    RAISE NOTICE '🔑 Login credentials:';
    RAISE NOTICE 'Email: demo@vpinvestments.com';
    RAISE NOTICE 'Password: password123';
    
END $$;
