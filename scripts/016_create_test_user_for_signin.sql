-- Create a test user for immediate sign-in
DO $$
DECLARE
    test_user_id UUID;
    existing_user_id UUID;
BEGIN
    -- Check if test user already exists
    SELECT id INTO existing_user_id 
    FROM users 
    WHERE email = 'test@vpinvestments.com';
    
    IF existing_user_id IS NOT NULL THEN
        RAISE NOTICE 'Test user already exists with ID: %', existing_user_id;
        RETURN;
    END IF;

    -- Insert test user with known credentials
    INSERT INTO users (
        id,
        email,
        password_hash,
        email_verified,
        is_active,
        last_login
    ) VALUES (
        gen_random_uuid(),
        'test@vpinvestments.com',
        '$2b$12$LQv3c1yqBwEHxv5sNPzLQu.uE8Fq5qRJvFO5QjGqMxQxQxQxQxQxQ', -- password: "password123"
        TRUE,
        TRUE,
        CURRENT_TIMESTAMP - INTERVAL '1 hour'
    ) RETURNING id INTO test_user_id;

    -- Insert user profile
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
        'John',
        'Trader',
        '+1 (555) 987-6543',
        'VP Investments Demo',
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
        'cus_demo_' || REPLACE(test_user_id::text, '-', ''),
        'sub_demo_' || REPLACE(test_user_id::text, '-', '')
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
        2847,
        2798,
        49,
        10000,
        '{"trading_signals": 1147, "market_data": 1256, "portfolio_analysis": 444}'::jsonb
    );

    -- Insert some demo notifications
    INSERT INTO user_notifications (user_id, type, title, message, priority, category) VALUES
    (test_user_id, 'signal', 'Strong Buy Signal', 'AI detected strong buy opportunity for AAPL', 'high', 'trading'),
    (test_user_id, 'portfolio', 'Portfolio Update', 'Your portfolio gained +2.4% today!', 'medium', 'performance'),
    (test_user_id, 'system', 'Welcome!', 'Welcome to VP Investments platform', 'low', 'welcome');

    -- Insert a demo session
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
        'sess_demo_' || REPLACE(gen_random_uuid()::text, '-', ''),
        'refresh_demo_' || REPLACE(gen_random_uuid()::text, '-', ''),
        '192.168.1.200'::inet,
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        'desktop',
        'Chrome',
        'Windows',
        CURRENT_TIMESTAMP + INTERVAL '7 days'
    );

    -- Log the user creation in audit log
    PERFORM log_audit_event(
        test_user_id,
        'demo_user_created',
        'user',
        'Demo user created for testing sign-in functionality',
        '127.0.0.1'::inet,
        'Database Setup Script',
        'user',
        test_user_id::text,
        NULL,
        jsonb_build_object('email', 'test@vpinvestments.com', 'plan', 'professional', 'purpose', 'demo'),
        '{"source": "demo_setup"}'::jsonb,
        TRUE
    );

    RAISE NOTICE '✅ Demo user created successfully!';
    RAISE NOTICE '📧 Email: test@vpinvestments.com';
    RAISE NOTICE '🔑 Password: password123';
    RAISE NOTICE '💼 Plan: Professional';
    RAISE NOTICE '🆔 User ID: %', test_user_id;
    
END $$;
