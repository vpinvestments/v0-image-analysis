-- Create API usage tracking table
CREATE TABLE IF NOT EXISTS api_usage (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    
    -- Usage tracking
    month_year DATE NOT NULL, -- First day of the month
    total_calls INTEGER DEFAULT 0,
    successful_calls INTEGER DEFAULT 0,
    failed_calls INTEGER DEFAULT 0,
    
    -- Limits
    monthly_limit INTEGER NOT NULL DEFAULT 1000,
    
    -- Endpoints usage (JSON for flexibility)
    endpoint_usage JSONB DEFAULT '{}',
    
    -- Timestamps
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    
    -- Constraints
    CONSTRAINT api_usage_user_month_unique UNIQUE(user_id, month_year),
    CONSTRAINT api_usage_calls_check CHECK (total_calls >= 0 AND successful_calls >= 0 AND failed_calls >= 0),
    CONSTRAINT api_usage_limit_check CHECK (monthly_limit > 0),
    CONSTRAINT api_usage_calls_sum_check CHECK (total_calls = successful_calls + failed_calls)
);

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_api_usage_user_id ON api_usage(user_id);
CREATE INDEX IF NOT EXISTS idx_api_usage_month_year ON api_usage(month_year);
CREATE INDEX IF NOT EXISTS idx_api_usage_total_calls ON api_usage(total_calls);

-- Create updated_at trigger
CREATE TRIGGER update_api_usage_updated_at 
    BEFORE UPDATE ON api_usage 
    FOR EACH ROW 
    EXECUTE FUNCTION update_updated_at_column();

-- Function to increment API usage
CREATE OR REPLACE FUNCTION increment_api_usage(
    p_user_id UUID,
    p_endpoint VARCHAR(255),
    p_success BOOLEAN DEFAULT TRUE
)
RETURNS BOOLEAN AS $$
DECLARE
    current_month DATE;
    current_usage INTEGER;
    usage_limit INTEGER;
BEGIN
    current_month := DATE_TRUNC('month', CURRENT_DATE);
    
    -- Get current usage and limit
    SELECT total_calls, monthly_limit 
    INTO current_usage, usage_limit
    FROM api_usage 
    WHERE user_id = p_user_id AND month_year = current_month;
    
    -- If no record exists, create one
    IF NOT FOUND THEN
        INSERT INTO api_usage (user_id, month_year, total_calls, successful_calls, failed_calls, endpoint_usage)
        VALUES (
            p_user_id, 
            current_month, 
            1, 
            CASE WHEN p_success THEN 1 ELSE 0 END,
            CASE WHEN p_success THEN 0 ELSE 1 END,
            jsonb_build_object(p_endpoint, 1)
        );
        RETURN TRUE;
    END IF;
    
    -- Check if user has exceeded limit
    IF current_usage >= usage_limit THEN
        RETURN FALSE;
    END IF;
    
    -- Update usage
    UPDATE api_usage 
    SET 
        total_calls = total_calls + 1,
        successful_calls = successful_calls + CASE WHEN p_success THEN 1 ELSE 0 END,
        failed_calls = failed_calls + CASE WHEN p_success THEN 0 ELSE 1 END,
        endpoint_usage = endpoint_usage || jsonb_build_object(
            p_endpoint, 
            COALESCE((endpoint_usage->p_endpoint)::INTEGER, 0) + 1
        ),
        updated_at = CURRENT_TIMESTAMP
    WHERE user_id = p_user_id AND month_year = current_month;
    
    RETURN TRUE;
END;
$$ LANGUAGE plpgsql;
