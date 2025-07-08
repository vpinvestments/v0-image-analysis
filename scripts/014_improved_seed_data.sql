-- Improved seed data script with conflict handling
DO $$
DECLARE
    test_user_id UUID;
    existing_user_id UUID;
BEGIN
    -- Check if test user already exists
    SELECT id INTO existing_user_id 
    FROM users 
    WHERE email = 'alexandra.chen@example.com';
    
    IF existing_user_id IS NOT NULL THEN
        RAISE NOTICE 'Test user already exists with ID: %', existing_user_id;
        RETURN;
    END IF;

    -- Insert test user (Alexandra Chen)
    INSERT INTO users (
        id,
        email,
        password_hash,
        email_verified,
        is_active,
        last_login
    ) VALUES (
        gen_random_uuid(),
        'alexandra.chen@example.com',
        '$2b$12$LQv3c1yqBwEHxv5sNPzLQu.uE8Fq5qRJvFO5QjGqMxQxQxQxQxQxQ', -- hashed "password123"
        TRUE,
        TRUE,
        CURRENT_TIMESTAMP - INTERVAL '2 hours'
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
        'Alexandra',
        'Chen',
        '+1 (555) 123-4567',
        'Quantum Capital LLC',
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

    -- Insert subscription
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
        'cus_test_' || REPLACE(test_user_id::text, '-', ''),
        'sub_test_' || REPLACE(test_user_id::text, '-', '')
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
        3247,
        3198,
        49,
        10000,
        '{"trading_signals": 1247, "market_data": 1456, "portfolio_analysis": 544}'::jsonb
    );

    -- Insert some test notifications
    INSERT INTO user_notifications (user_id, type, title, message, priority, category) VALUES
    (test_user_id, 'signal', 'New Trading Signal', 'Strong buy signal detected for TSLA', 'high', 'trading'),
    (test_user_id, 'portfolio', 'Portfolio Milestone', 'Your portfolio has reached $250K!', 'medium', 'achievement'),
    (test_user_id, 'system', 'New Feature Available', 'Multisignature Vaults now in beta', 'low', 'product');

    -- Insert a test session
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
        'sess_' || REPLACE(gen_random_uuid()::text, '-', ''),
        'refresh_' || REPLACE(gen_random_uuid()::text, '-', ''),
        '192.168.1.100'::inet,
        'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36',
        'desktop',
        'Chrome',
        'macOS',
        CURRENT_TIMESTAMP + INTERVAL '7 days'
    );

    -- Log the user creation in audit log
    PERFORM log_audit_event(
        test_user_id,
        'user_created',
        'user',
        'Test user Alexandra Chen created for development',
        '127.0.0.1'::inet,
        'Development Seed Script',
        'user',
        test_user_id::text,
        NULL,
        jsonb_build_object('email', 'alexandra.chen@example.com', 'plan', 'professional'),
        '{"source": "seed_script"}'::jsonb,
        TRUE
    );

    RAISE NOTICE 'Test user created successfully with ID: %', test_user_id;
    RAISE NOTICE 'Email: alexandra.chen@example.com';
    RAISE NOTICE 'Password: password123';
    RAISE NOTICE 'Plan: Professional';
END $$;
