-- Check what users actually exist in the database
DO $$
DECLARE
    user_record RECORD;
    user_count INTEGER;
BEGIN
    -- Get count of all users
    SELECT COUNT(*) INTO user_count FROM users;
    
    RAISE NOTICE '📊 Total users in database: %', user_count;
    RAISE NOTICE '';
    
    IF user_count = 0 THEN
        RAISE NOTICE '❌ No users found in database!';
        RAISE NOTICE 'The database tables exist but no demo users were created.';
        RAISE NOTICE 'Run the initialization script to create demo users.';
        RETURN;
    END IF;
    
    -- Show all users with their details
    RAISE NOTICE '👥 Users in database:';
    RAISE NOTICE '==================';
    
    FOR user_record IN 
        SELECT 
            u.id,
            u.email,
            u.email_verified,
            u.is_active,
            u.created_at,
            up.first_name,
            up.last_name,
            us.plan_name
        FROM users u
        LEFT JOIN user_profiles up ON u.id = up.user_id
        LEFT JOIN user_subscriptions us ON u.id = us.user_id
        ORDER BY u.created_at DESC
    LOOP
        RAISE NOTICE '';
        RAISE NOTICE '📧 Email: %', user_record.email;
        RAISE NOTICE '👤 Name: % %', user_record.first_name, user_record.last_name;
        RAISE NOTICE '✅ Verified: %', user_record.email_verified;
        RAISE NOTICE '🟢 Active: %', user_record.is_active;
        RAISE NOTICE '💼 Plan: %', user_record.plan_name;
        RAISE NOTICE '📅 Created: %', user_record.created_at;
        RAISE NOTICE '🆔 ID: %', user_record.id;
        RAISE NOTICE '🔑 Password: password123 (for all demo users)';
        RAISE NOTICE '---';
    END LOOP;
    
    RAISE NOTICE '';
    RAISE NOTICE '🔐 All demo users use password: password123';
    RAISE NOTICE '⚠️  Remember to add NEXTAUTH_SECRET to your environment variables!';
    
END $$;
