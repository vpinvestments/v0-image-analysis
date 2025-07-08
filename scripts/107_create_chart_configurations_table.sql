-- Create chart configurations table for Advanced Charting
CREATE TABLE IF NOT EXISTS chart_configurations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    
    -- Chart details
    name VARCHAR(255) NOT NULL,
    description TEXT,
    symbol VARCHAR(20) NOT NULL,
    timeframe VARCHAR(20) NOT NULL, -- '1m', '5m', '15m', '1h', '4h', '1d', '1w', '1M'
    chart_type VARCHAR(50) DEFAULT 'candlestick', -- 'candlestick', 'line', 'bar', 'area'
    
    -- Chart settings (JSON for flexibility)
    chart_settings JSONB DEFAULT '{}',
    indicators JSONB DEFAULT '{}', -- Technical indicators configuration
    drawing_tools JSONB DEFAULT '{}', -- Trend lines, support/resistance, etc.
    alerts JSONB DEFAULT '{}', -- Price alerts, indicator alerts
    
    -- Layout settings
    layout_config JSONB DEFAULT '{}',
    color_scheme VARCHAR(50) DEFAULT 'dark',
    
    -- Sharing and access
    is_public BOOLEAN DEFAULT FALSE,
    is_template BOOLEAN DEFAULT FALSE,
    
    -- Usage tracking
    view_count INTEGER DEFAULT 0,
    last_viewed TIMESTAMP WITH TIME ZONE,
    
    -- Metadata
    tags TEXT[],
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    
    -- Constraints
    CONSTRAINT chart_configurations_timeframe_check CHECK (timeframe IN ('1m', '5m', '15m', '30m', '1h', '2h', '4h', '6h', '12h', '1d', '3d', '1w', '1M')),
    CONSTRAINT chart_configurations_chart_type_check CHECK (chart_type IN ('candlestick', 'line', 'bar', 'area', 'heikin_ashi'))
);

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_chart_configurations_user_id ON chart_configurations(user_id);
CREATE INDEX IF NOT EXISTS idx_chart_configurations_symbol ON chart_configurations(symbol);
CREATE INDEX IF NOT EXISTS idx_chart_configurations_timeframe ON chart_configurations(timeframe);
CREATE INDEX IF NOT EXISTS idx_chart_configurations_is_public ON chart_configurations(is_public);
CREATE INDEX IF NOT EXISTS idx_chart_configurations_tags ON chart_configurations USING GIN(tags);

-- Create updated_at trigger
CREATE TRIGGER update_chart_configurations_updated_at 
    BEFORE UPDATE ON chart_configurations 
    FOR EACH ROW 
    EXECUTE FUNCTION update_updated_at_column();
