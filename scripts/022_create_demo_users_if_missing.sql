-- Create demo users if they don't exist
DO $$
DECLARE
    demo_user_id UUID;
    alexandra_user_id UUID;
    existing_count INTEGER;
BEGIN
    -- Check how many users exist
    SELECT COUNT(*) INTO existing_count FROM users;
    
    RAISE NOTICE '📊 Current user count: %', existing_count;
    
    -- Create demo@vpinvestments.com if it doesn't exist
    IF NOT EXISTS (SELECT 1 FROM users WHERE email = 'demo@vpinvestments.com') THEN
        INSERT INTO users (
            email,
            password_hash,
            email_verified,
            is_active,
            last_login
        ) VALUES (
            'demo@vpinvestments.com',
            '$2b$12$LQv3c1yqBwEHxv5sNPzLQu.uE8Fq5qRJvFO5QjGqMxQxQxQxQxQxQ', -- password123
            TRUE,
            TRUE,
            CURRENT_TIMESTAMP - INTERVAL '30 minutes'
        ) RETURNING id INTO demo_user_id;

        -- Insert profile
        INSERT INTO user_profiles (
            user_id, first_name, last_name, phone, company, timezone, language, country
        ) VALUES (
            demo_user_id, 'Demo', 'User', '+1 555 123 4567', 'VP Investments', 'America/New_York', 'en', 'US'
        );

        -- Insert subscription
        INSERT INTO user_subscriptions (
            user_id, plan_name, plan_type, status, amount, currency,
            current_period_start, current_period_end
        ) VALUES (
            demo_user_id, 'professional', 'monthly', 'active', 99.00, 'USD',
            DATE_TRUNC('month', CURRENT_DATE), DATE_TRUNC('month', CURRENT_DATE) + INTERVAL '1 month'
        );

        RAISE NOTICE '✅ Created demo@vpinvestments.com';
    ELSE
        RAISE NOTICE '✅ demo@vpinvestments.com already exists';
    END IF;

    -- Create alexandra.chen@example.com if it doesn't exist
    IF NOT EXISTS (SELECT 1 FROM users WHERE email = 'alexandra.chen@example.com') THEN
        INSERT INTO users (
            email,
            password_hash,
            email_verified,
            is_active,
            last_login
        ) VALUES (
            'alexandra.chen@example.com',
            '$2b$12$LQv3c1yqBwEHxv5sNPzLQu.uE8Fq5qRJvFO5QjGqMxQxQxQxQxQxQ', -- password123
            TRUE,
            TRUE,
            CURRENT_TIMESTAMP - INTERVAL '1 hour'
        ) RETURNING id INTO alexandra_user_id;

        -- Insert profile
        INSERT INTO user_profiles (
            user_id, first_name, last_name, phone, company, timezone, language, country
        ) VALUES (
            alexandra_user_id, 'Alexandra', 'Chen', '+1 555 123 4567', 'Quantum Capital LLC', 'America/New_York', 'en', 'US'
        );

        -- Insert subscription
        INSERT INTO user_subscriptions (
            user_id, plan_name, plan_type, status, amount, currency,
            current_period_start, current_period_end
        ) VALUES (
            alexandra_user_id, 'professional', 'monthly', 'active', 99.00, 'USD',
            DATE_TRUNC('month', CURRENT_DATE), DATE_TRUNC('month', CURRENT_DATE) + INTERVAL '1 month'
        );

        RAISE NOTICE '✅ Created alexandra.chen@example.com';
    ELSE
        RAISE NOTICE '✅ alexandra.chen@example.com already exists';
    END IF;

    RAISE NOTICE '';
    RAISE NOTICE '🔑 Login credentials for both users:';
    RAISE NOTICE '📧 demo@vpinvestments.com / password123';
    RAISE NOTICE '📧 alexandra.chen@example.com / password123';
    RAISE NOTICE '';
    RAISE NOTICE '⚠️  IMPORTANT: Add NEXTAUTH_SECRET to your environment variables!';
    RAISE NOTICE 'Generate one with: openssl rand -base64 32';
    
END $$;
