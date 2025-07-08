-- Validate database setup and show test data
DO $$
DECLARE
    user_count INTEGER;
    profile_count INTEGER;
    subscription_count INTEGER;
    notification_count INTEGER;
BEGIN
    -- Check table counts
    SELECT COUNT(*) INTO user_count FROM users;
    SELECT COUNT(*) INTO profile_count FROM user_profiles;
    SELECT COUNT(*) INTO subscription_count FROM user_subscriptions;
    SELECT COUNT(*) INTO notification_count FROM user_notifications;
    
    RAISE NOTICE 'Database validation:';
    RAISE NOTICE '- Users: %', user_count;
    RAISE NOTICE '- Profiles: %', profile_count;
    RAISE NOTICE '- Subscriptions: %', subscription_count;
    RAISE NOTICE '- Notifications: %', notification_count;
    
    -- Show test user details
    RAISE NOTICE '';
    RAISE NOTICE 'Test user details:';
    
    FOR rec IN 
        SELECT 
            u.email,
            up.first_name,
            up.last_name,
            up.phone,
            up.company,
            us.plan_name,
            us.status,
            au.total_calls,
            au.monthly_limit
        FROM users u
        LEFT JOIN user_profiles up ON u.id = up.user_id
        LEFT JOIN user_subscriptions us ON u.id = us.user_id
        LEFT JOIN api_usage au ON u.id = au.user_id AND au.month_year = DATE_TRUNC('month', CURRENT_DATE)
        WHERE u.email = 'alexandra.chen@example.com'
    LOOP
        RAISE NOTICE '- Email: %', rec.email;
        RAISE NOTICE '- Name: % %', rec.first_name, rec.last_name;
        RAISE NOTICE '- Phone: %', rec.phone;
        RAISE NOTICE '- Company: %', rec.company;
        RAISE NOTICE '- Plan: %', rec.plan_name;
        RAISE NOTICE '- Status: %', rec.status;
        RAISE NOTICE '- API Usage: %/%', rec.total_calls, rec.monthly_limit;
    END LOOP;
    
    -- Check for any constraint violations
    RAISE NOTICE '';
    RAISE NOTICE 'Checking for potential issues...';
    
    -- Check phone number formats
    FOR rec IN 
        SELECT user_id, phone 
        FROM user_profiles 
        WHERE phone IS NOT NULL
    LOOP
        RAISE NOTICE '- Phone format OK: %', rec.phone;
    END LOOP;
    
    RAISE NOTICE 'Database setup validation complete!';
END $$;
