-- Create tool usage analytics table
CREATE TABLE IF NOT EXISTS tool_usage_analytics (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    
    -- Tool information
    tool_name VARCHAR(100) NOT NULL,
    tool_category VARCHAR(50) NOT NULL, -- 'trading', 'analysis', 'portfolio', 'risk', 'crypto'
    feature_used VARCHAR(100),
    
    -- Usage details
    session_id UUID,
    action_type VARCHAR(50) NOT NULL, -- 'view', 'create', 'edit', 'delete', 'export', 'analyze'
    
    -- Performance metrics
    execution_time_ms INTEGER,
    data_points_processed INTEGER,
    api_calls_made INTEGER DEFAULT 0,
    
    -- User context
    user_plan VARCHAR(50),
    device_type VARCHAR(20), -- 'desktop', 'mobile', 'tablet'
    browser VARCHAR(50),
    ip_address INET,
    
    -- Results/Outcomes
    success BOOLEAN DEFAULT TRUE,
    error_message TEXT,
    result_count INTEGER,
    
    -- Metadata
    metadata JSONB DEFAULT '{}',
    timestamp TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    
    -- Constraints
    CONSTRAINT tool_usage_analytics_tool_category_check CHECK (tool_category IN ('trading', 'analysis', 'portfolio', 'risk', 'crypto', 'charting')),
    CONSTRAINT tool_usage_analytics_action_type_check CHECK (action_type IN ('view', 'create', 'edit', 'delete', 'export', 'analyze', 'backtest', 'optimize'))
);

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_tool_usage_analytics_user_id ON tool_usage_analytics(user_id);
CREATE INDEX IF NOT EXISTS idx_tool_usage_analytics_tool_name ON tool_usage_analytics(tool_name);
CREATE INDEX IF NOT EXISTS idx_tool_usage_analytics_timestamp ON tool_usage_analytics(timestamp);
CREATE INDEX IF NOT EXISTS idx_tool_usage_analytics_success ON tool_usage_analytics(success);
CREATE INDEX IF NOT EXISTS idx_tool_usage_analytics_session_id ON tool_usage_analytics(session_id);
