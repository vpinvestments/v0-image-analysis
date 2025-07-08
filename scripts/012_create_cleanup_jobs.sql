-- Create cleanup functions and scheduled jobs
-- Note: This requires pg_cron extension for automatic scheduling

-- Function to run all cleanup tasks
CREATE OR REPLACE FUNCTION run_cleanup_tasks()
RETURNS TABLE(
    task_name TEXT,
    deleted_count INTEGER,
    execution_time INTERVAL
) AS $$
DECLARE
    start_time TIMESTAMP;
    end_time TIMESTAMP;
    deleted INTEGER;
BEGIN
    -- Cleanup expired sessions
    start_time := CURRENT_TIMESTAMP;
    SELECT cleanup_expired_sessions() INTO deleted;
    end_time := CURRENT_TIMESTAMP;
    
    RETURN QUERY SELECT 'expired_sessions'::TEXT, deleted, end_time - start_time;
    
    -- Cleanup expired password reset tokens
    start_time := CURRENT_TIMESTAMP;
    SELECT cleanup_expired_password_tokens() INTO deleted;
    end_time := CURRENT_TIMESTAMP;
    
    RETURN QUERY SELECT 'expired_password_tokens'::TEXT, deleted, end_time - start_time;
    
    -- Cleanup expired verification tokens
    start_time := CURRENT_TIMESTAMP;
    SELECT cleanup_expired_verification_tokens() INTO deleted;
    end_time := CURRENT_TIMESTAMP;
    
    RETURN QUERY SELECT 'expired_verification_tokens'::TEXT, deleted, end_time - start_time;
    
    -- Cleanup expired notifications
    start_time := CURRENT_TIMESTAMP;
    SELECT cleanup_expired_notifications() INTO deleted;
    end_time := CURRENT_TIMESTAMP;
    
    RETURN QUERY SELECT 'expired_notifications'::TEXT, deleted, end_time - start_time;
    
    -- Cleanup old audit logs (older than 1 year)
    start_time := CURRENT_TIMESTAMP;
    DELETE FROM audit_log WHERE created_at < CURRENT_TIMESTAMP - INTERVAL '1 year';
    GET DIAGNOSTICS deleted = ROW_COUNT;
    end_time := CURRENT_TIMESTAMP;
    
    RETURN QUERY SELECT 'old_audit_logs'::TEXT, deleted, end_time - start_time;
END;
$$ LANGUAGE plpgsql;

-- Function to get database statistics
CREATE OR REPLACE FUNCTION get_user_stats()
RETURNS TABLE(
    metric_name TEXT,
    metric_value BIGINT
) AS $$
BEGIN
    RETURN QUERY
    SELECT 'total_users'::TEXT, COUNT(*)::BIGINT FROM users
    UNION ALL
    SELECT 'verified_users'::TEXT, COUNT(*)::BIGINT FROM users WHERE email_verified = TRUE
    UNION ALL
    SELECT 'active_users_last_30_days'::TEXT, COUNT(*)::BIGINT FROM users WHERE last_login > CURRENT_TIMESTAMP - INTERVAL '30 days'
    UNION ALL
    SELECT 'active_subscriptions'::TEXT, COUNT(*)::BIGINT FROM user_subscriptions WHERE status = 'active'
    UNION ALL
    SELECT 'total_api_calls_this_month'::TEXT, COALESCE(SUM(total_calls), 0)::BIGINT FROM api_usage WHERE month_year = DATE_TRUNC('month', CURRENT_DATE)
    UNION ALL
    SELECT 'unread_notifications'::TEXT, COUNT(*)::BIGINT FROM user_notifications WHERE read_at IS NULL
    UNION ALL
    SELECT 'active_sessions'::TEXT, COUNT(*)::BIGINT FROM user_sessions WHERE is_active = TRUE AND expires_at > CURRENT_TIMESTAMP;
END;
$$ LANGUAGE plpgsql;

-- Create a view for user dashboard data
CREATE OR REPLACE VIEW user_dashboard_view AS
SELECT 
    u.id as user_id,
    u.email,
    u.email_verified,
    u.last_login,
    up.first_name,
    up.last_name,
    up.company,
    up.avatar_url,
    up.timezone,
    us.plan_name,
    us.status as subscription_status,
    us.current_period_end,
    au.total_calls as api_calls_this_month,
    au.monthly_limit as api_monthly_limit,
    (SELECT COUNT(*) FROM user_notifications un WHERE un.user_id = u.id AND un.read_at IS NULL) as unread_notifications
FROM users u
LEFT JOIN user_profiles up ON u.id = up.user_id
LEFT JOIN user_subscriptions us ON u.id = us.user_id
LEFT JOIN api_usage au ON u.id = au.user_id AND au.month_year = DATE_TRUNC('month', CURRENT_DATE);
