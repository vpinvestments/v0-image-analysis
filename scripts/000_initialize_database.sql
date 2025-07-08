-- Initialize the VP Investments database schema
-- This script creates all necessary tables, functions, and demo data

-- Enable UUID extension if not already enabled
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create updated_at trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create users table
CREATE TABLE IF NOT EXISTS users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    email_verified BOOLEAN DEFAULT FALSE,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    last_login TIMESTAMP WITH TIME ZONE,
    login_attempts INTEGER DEFAULT 0,
    locked_until TIMESTAMP WITH TIME ZONE,
    
    CONSTRAINT users_email_check CHECK (email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$')
);

-- Create indexes for users
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_users_created_at ON users(created_at);

-- Create updated_at trigger for users
DROP TRIGGER IF EXISTS update_users_updated_at ON users;
CREATE TRIGGER update_users_updated_at 
    BEFORE UPDATE ON users 
    FOR EACH ROW 
    EXECUTE FUNCTION update_updated_at_column();

-- Create user profiles table
CREATE TABLE IF NOT EXISTS user_profiles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    phone VARCHAR(25),
    company VARCHAR(255),
    avatar_url TEXT,
    timezone VARCHAR(50) DEFAULT 'UTC',
    language VARCHAR(10) DEFAULT 'en',
    country VARCHAR(2),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    
    CONSTRAINT user_profiles_user_id_unique UNIQUE(user_id),
    CONSTRAINT user_profiles_phone_check CHECK (phone IS NULL OR LENGTH(phone) >= 10),
    CONSTRAINT user_profiles_language_check CHECK (language IN ('en', 'es', 'fr', 'de', 'it', 'pt', 'zh', 'ja', 'ko'))
);

-- Create indexes for user_profiles
CREATE INDEX IF NOT EXISTS idx_user_profiles_user_id ON user_profiles(user_id);

-- Create updated_at trigger for user_profiles
DROP TRIGGER IF EXISTS update_user_profiles_updated_at ON user_profiles;
CREATE TRIGGER update_user_profiles_updated_at 
    BEFORE UPDATE ON user_profiles 
    FOR EACH ROW 
    EXECUTE FUNCTION update_updated_at_column();

-- Create user subscriptions table
CREATE TABLE IF NOT EXISTS user_subscriptions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    plan_name VARCHAR(50) NOT NULL DEFAULT 'starter',
    plan_type VARCHAR(20) NOT NULL DEFAULT 'monthly',
    status VARCHAR(20) NOT NULL DEFAULT 'active',
    amount DECIMAL(10,2) NOT NULL DEFAULT 0.00,
    currency VARCHAR(3) NOT NULL DEFAULT 'USD',
    current_period_start TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    current_period_end TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP + INTERVAL '1 month',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    
    CONSTRAINT user_subscriptions_user_id_unique UNIQUE(user_id),
    CONSTRAINT user_subscriptions_plan_name_check CHECK (plan_name IN ('starter', 'professional', 'enterprise')),
    CONSTRAINT user_subscriptions_status_check CHECK (status IN ('active', 'canceled', 'past_due', 'unpaid', 'trialing'))
);

-- Create indexes for user_subscriptions
CREATE INDEX IF NOT EXISTS idx_user_subscriptions_user_id ON user_subscriptions(user_id);

-- Create updated_at trigger for user_subscriptions
DROP TRIGGER IF EXISTS update_user_subscriptions_updated_at ON user_subscriptions;
CREATE TRIGGER update_user_subscriptions_updated_at 
    BEFORE UPDATE ON user_subscriptions 
    FOR EACH ROW 
    EXECUTE FUNCTION update_updated_at_column();

-- Create API usage table
CREATE TABLE IF NOT EXISTS api_usage (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    month_year DATE NOT NULL DEFAULT DATE_TRUNC('month', CURRENT_DATE),
    total_calls INTEGER DEFAULT 0,
    successful_calls INTEGER DEFAULT 0,
    failed_calls INTEGER DEFAULT 0,
    monthly_limit INTEGER NOT NULL DEFAULT 1000,
    endpoint_usage JSONB DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    
    CONSTRAINT api_usage_user_month_unique UNIQUE(user_id, month_year)
);

-- Create indexes for api_usage
CREATE INDEX IF NOT EXISTS idx_api_usage_user_id ON api_usage(user_id);

-- Create user notifications table
CREATE TABLE IF NOT EXISTS user_notifications (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    type VARCHAR(50) NOT NULL,
    title VARCHAR(255) NOT NULL,
    message TEXT NOT NULL,
    priority VARCHAR(20) DEFAULT 'medium',
    category VARCHAR(50),
    read_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    
    CONSTRAINT user_notifications_type_check CHECK (type IN ('signal', 'portfolio', 'system', 'security', 'billing', 'social', 'news')),
    CONSTRAINT user_notifications_priority_check CHECK (priority IN ('low', 'medium', 'high', 'urgent'))
);

-- Create indexes for user_notifications
CREATE INDEX IF NOT EXISTS idx_user_notifications_user_id ON user_notifications(user_id);
CREATE INDEX IF NOT EXISTS idx_user_notifications_read_at ON user_notifications(read_at);

-- Create user sessions table
CREATE TABLE IF NOT EXISTS user_sessions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    session_token VARCHAR(255) UNIQUE NOT NULL,
    ip_address INET,
    user_agent TEXT,
    device_type VARCHAR(50) DEFAULT 'desktop',
    browser VARCHAR(100),
    os VARCHAR(100),
    is_active BOOLEAN DEFAULT TRUE,
    expires_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP + INTERVAL '7 days',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    last_accessed TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for user_sessions
CREATE INDEX IF NOT EXISTS idx_user_sessions_user_id ON user_sessions(user_id);
CREATE INDEX IF NOT EXISTS idx_user_sessions_session_token ON user_sessions(session_token);

-- Create audit log table
CREATE TABLE IF NOT EXISTS audit_log (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE SET NULL,
    event_type VARCHAR(100) NOT NULL,
    event_category VARCHAR(50) NOT NULL,
    description TEXT NOT NULL,
    ip_address INET,
    user_agent TEXT,
    resource_type VARCHAR(100),
    resource_id VARCHAR(255),
    old_values JSONB,
    new_values JSONB,
    metadata JSONB DEFAULT '{}',
    success BOOLEAN DEFAULT TRUE,
    error_message TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    
    CONSTRAINT audit_log_event_category_check CHECK (event_category IN ('auth', 'user', 'trading', 'portfolio', 'billing', 'system', 'security'))
);

-- Create indexes for audit_log
CREATE INDEX IF NOT EXISTS idx_audit_log_user_id ON audit_log(user_id);
CREATE INDEX IF NOT EXISTS idx_audit_log_created_at ON audit_log(created_at);

-- Create audit log function
CREATE OR REPLACE FUNCTION log_audit_event(
    p_user_id UUID,
    p_event_type VARCHAR(100),
    p_event_category VARCHAR(50),
    p_description TEXT,
    p_ip_address INET DEFAULT NULL,
    p_user_agent TEXT DEFAULT NULL,
    p_resource_type VARCHAR(100) DEFAULT NULL,
    p_resource_id VARCHAR(255) DEFAULT NULL,
    p_old_values JSONB DEFAULT NULL,
    p_new_values JSONB DEFAULT NULL,
    p_metadata JSONB DEFAULT '{}',
    p_success BOOLEAN DEFAULT TRUE,
    p_error_message TEXT DEFAULT NULL
)
RETURNS UUID AS $$
DECLARE
    log_id UUID;
BEGIN
    INSERT INTO audit_log (
        user_id, event_type, event_category, description,
        ip_address, user_agent, resource_type, resource_id,
        old_values, new_values, metadata, success, error_message
    ) VALUES (
        p_user_id, p_event_type, p_event_category, p_description,
        p_ip_address, p_user_agent, p_resource_type, p_resource_id,
        p_old_values, p_new_values, p_metadata, p_success, p_error_message
    ) RETURNING id INTO log_id;
    
    RETURN log_id;
END;
$$ LANGUAGE plpgsql;

-- Insert demo user
DO $$
DECLARE
    demo_user_id UUID;
    existing_user_id UUID;
BEGIN
    -- Check if demo user already exists
    SELECT id INTO existing_user_id 
    FROM users 
    WHERE email = 'demo@vpinvestments.com';
    
    IF existing_user_id IS NOT NULL THEN
        RAISE NOTICE 'Demo user already exists with ID: %', existing_user_id;
        RETURN;
    END IF;

    -- Insert demo user
    INSERT INTO users (
        email,
        password_hash,
        email_verified,
        is_active,
        last_login
    ) VALUES (
        'demo@vpinvestments.com',
        '$2b$12$LQv3c1yqBwEHxv5sNPzLQu.uE8Fq5qRJvFO5QjGqMxQxQxQxQxQxQ', -- password: "password123"
        TRUE,
        TRUE,
        CURRENT_TIMESTAMP - INTERVAL '30 minutes'
    ) RETURNING id INTO demo_user_id;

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
        demo_user_id,
        'Demo',
        'User',
        '+1 555 123 4567',
        'VP Investments',
        'America/New_York',
        'en',
        'US'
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
        current_period_end
    ) VALUES (
        demo_user_id,
        'professional',
        'monthly',
        'active',
        99.00,
        'USD',
        DATE_TRUNC('month', CURRENT_DATE),
        DATE_TRUNC('month', CURRENT_DATE) + INTERVAL '1 month'
    );

    -- Insert API usage
    INSERT INTO api_usage (
        user_id,
        month_year,
        total_calls,
        successful_calls,
        failed_calls,
        monthly_limit,
        endpoint_usage
    ) VALUES (
        demo_user_id,
        DATE_TRUNC('month', CURRENT_DATE),
        4521,
        4456,
        65,
        10000,
        '{"trading_signals": 1847, "market_data": 1956, "portfolio_analysis": 718}'::jsonb
    );

    -- Insert demo notifications
    INSERT INTO user_notifications (user_id, type, title, message, priority, category) VALUES
    (demo_user_id, 'signal', 'AI Trading Alert', 'Strong bullish pattern detected for TSLA - 94% confidence', 'high', 'trading'),
    (demo_user_id, 'portfolio', 'Daily Performance', 'Your portfolio outperformed the market by +1.8% today! 🚀', 'medium', 'performance'),
    (demo_user_id, 'system', 'Platform Update', 'New AI model deployed - improved accuracy by 12%', 'low', 'system');

    -- Log the creation
    PERFORM log_audit_event(
        demo_user_id,
        'demo_user_created',
        'user',
        'Demo user created for testing',
        '127.0.0.1'::inet,
        'Database Setup Script',
        'user',
        demo_user_id::text,
        NULL,
        jsonb_build_object('email', 'demo@vpinvestments.com', 'plan', 'professional'),
        '{"source": "database_init"}'::jsonb,
        TRUE
    );

    RAISE NOTICE '✅ Database initialized successfully!';
    RAISE NOTICE '📧 Demo user: demo@vpinvestments.com';
    RAISE NOTICE '🔑 Password: password123';
    RAISE NOTICE '🆔 User ID: %', demo_user_id;
    
END $$;
