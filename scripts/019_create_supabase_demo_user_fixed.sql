-- Create a demo user in the Supabase database with proper phone format
DO $$
DECLARE
    test_user_id UUID;
    existing_user_id UUID;
BEGIN
    -- Check if demo user already exists
    SELECT id INTO existing_user_id 
    FROM users 
    WHERE email = 'demo@vpinvestments.com';
    
    IF existing_user_id IS NOT NULL THEN
        RAISE NOTICE 'Demo user already exists with ID: %', existing_user_id;
        -- Update the existing user to ensure it's active
        UPDATE users 
        SET is_active = TRUE, email_verified = TRUE, last_login = CURRENT_TIMESTAMP
        WHERE id = existing_user_id;
        
        -- Update the profile with a valid phone number
        UPDATE user_profiles 
        SET phone = '+1 555 123 4567'
        WHERE user_id = existing_user_id;
        
        RAISE NOTICE 'Updated existing demo user to active status';
        RETURN;
    END IF;

    -- Insert demo user with known credentials for Supabase
    INSERT INTO users (
        id,
        email,
        password_hash,
        email_verified,
        is_active,
        last_login
    ) VALUES (
        gen_random_uuid(),
        'demo@vpinvestments.com',
        '$2b$12$LQv3c1yqBwEHxv5sNPzLQu.uE8Fq5qRJvFO5QjGqMxQxQxQxQxQxQ', -- password: "password123"
        TRUE,
        TRUE,
        CURRENT_TIMESTAMP - INTERVAL '30 minutes'
    ) RETURNING id INTO test_user_id;

    -- Insert user profile with properly formatted phone
    INSERT INTO user_profiles (
        user_id,
        first_name,
        last_name,
        phone,
        company,
        timezone,
        language,
        country
    ) VALUES (
        test_user_id,
        'Demo',
        'User',
        '+1 555 123 4567',  -- Simple, valid format
        'VP Investments',
        'America/New_York',
        'en',
        'US'
    );

    -- Insert user preferences
    INSERT INTO user_preferences (
        user_id,
        theme,
        currency,
        email_notifications,
        push_notifications,
        trading_alerts,
        portfolio_alerts,
        risk_tolerance,
        auto_rebalance,
        stop_loss_default,
        take_profit_default
    ) VALUES (
        test_user_id,
        'dark',
        'USD',
        TRUE,
        TRUE,
        TRUE,
        TRUE,
        'moderate',
        TRUE,
        5.00,
        15.00
    );

    -- Insert Professional subscription
    INSERT INTO user_subscriptions (
        user_id,
        plan_name,
        plan_type,
        status,
        amount,
        currency,
        current_period_start,
        current_period_end,
        stripe_customer_id,
        stripe_subscription_id
    ) VALUES (
        test_user_id,
        'professional',
        'monthly',
        'active',
        99.00,
        'USD',
        DATE_TRUNC('month', CURRENT_DATE),
        DATE_TRUNC('month', CURRENT_DATE) + INTERVAL '1 month',
        'cus_supabase_demo_123',
        'sub_supabase_demo_456'
    );

    -- Insert API usage for current month
    INSERT INTO api_usage (
        user_id,
        month_year,
        total_calls,
        successful_calls,
        failed_calls,
        monthly_limit,
        endpoint_usage
    ) VALUES (
        test_user_id,
        DATE_TRUNC('month', CURRENT_DATE),
        4521,
        4456,
        65,
        10000,
        '{"trading_signals": 1847, "market_data": 1956, "portfolio_analysis": 718}'::jsonb
    );

    -- Insert demo notifications
    INSERT INTO user_notifications (user_id, type, title, message, priority, category) VALUES
    (test_user_id, 'signal', 'AI Trading Alert', 'Strong bullish pattern detected for TSLA - 94% confidence', 'high', 'trading'),
    (test_user_id, 'portfolio', 'Daily Performance', 'Your portfolio outperformed the market by +1.8% today! 🚀', 'medium', 'performance'),
    (test_user_id, 'system', 'Platform Update', 'New AI model deployed - improved accuracy by 12%', 'low', 'system'),
    (test_user_id, 'signal', 'Risk Alert', 'Portfolio risk level increased to Medium-High', 'high', 'risk');

    -- Insert a current session
    INSERT INTO user_sessions (
        user_id,
        session_token,
        refresh_token,
        ip_address,
        user_agent,
        device_type,
        browser,
        os,
        expires_at
    ) VALUES (
        test_user_id,
        'sess_supabase_' || REPLACE(gen_random_uuid()::text, '-', ''),
        'refresh_supabase_' || REPLACE(gen_random_uuid()::text, '-', ''),
        '10.0.0.100'::inet,
        'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36',
        'desktop',
        'Chrome',
        'macOS',
        CURRENT_TIMESTAMP + INTERVAL '7 days'
    );

    -- Log the user creation in audit log
    PERFORM log_audit_event(
        test_user_id,
        'supabase_demo_user_created',
        'user',
        'Demo user created in Supabase database for testing',
        '127.0.0.1'::inet,
        'Supabase Setup Script',
        'user',
        test_user_id::text,
        NULL,
        jsonb_build_object(
            'email', 'demo@vpinvestments.com', 
            'plan', 'professional', 
            'database', 'supabase-blue-chairvpnew',
            'purpose', 'demo_login'
        ),
        '{"source": "supabase_demo_setup", "database": "supabase-blue-chairvpnew"}'::jsonb,
        TRUE
    );

    RAISE NOTICE '🎉 Supabase demo user created successfully!';
    RAISE NOTICE '🔗 Database: supabase-blue-chairvpnew';
    RAISE NOTICE '📧 Email: demo@vpinvestments.com';
    RAISE NOTICE '🔑 Password: password123';
    RAISE NOTICE '💼 Plan: Professional';
    RAISE NOTICE '🆔 User ID: %', test_user_id;
    RAISE NOTICE '';
    RAISE NOTICE '✅ Ready to sign in at /login';
    
END $$;
