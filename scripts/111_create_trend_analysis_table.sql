-- Create trend analysis table for Trend Analyzer
CREATE TABLE IF NOT EXISTS trend_analysis (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    
    -- Analysis details
    symbol VARCHAR(20) NOT NULL,
    timeframe VARCHAR(20) NOT NULL, -- '1h', '4h', '1d', '1w', '1M'
    analysis_type VARCHAR(50) NOT NULL, -- 'technical', 'momentum', 'pattern', 'sentiment'
    
    -- Trend identification
    trend_direction VARCHAR(20) NOT NULL, -- 'bullish', 'bearish', 'sideways', 'uncertain'
    trend_strength VARCHAR(20) NOT NULL, -- 'weak', 'moderate', 'strong', 'very_strong'
    confidence_score DECIMAL(5,2) NOT NULL, -- 0-100
    
    -- Price levels
    current_price DECIMAL(15,4) NOT NULL,
    support_levels DECIMAL(15,4)[],
    resistance_levels DECIMAL(15,4)[],
    pivot_point DECIMAL(15,4),
    
    -- Technical indicators
    rsi DECIMAL(6,2),
    macd_signal VARCHAR(20), -- 'bullish', 'bearish', 'neutral'
    moving_avg_signal VARCHAR(20), -- 'bullish', 'bearish', 'neutral'
    volume_trend VARCHAR(20), -- 'increasing', 'decreasing', 'stable'
    
    -- Pattern recognition
    patterns_detected TEXT[],
    pattern_reliability DECIMAL(5,2),
    
    -- Predictions
    price_target_1d DECIMAL(15,4),
    price_target_1w DECIMAL(15,4),
    price_target_1m DECIMAL(15,4),
    probability_up DECIMAL(5,2), -- 0-100
    probability_down DECIMAL(5,2), -- 0-100
    
    -- Analysis metadata
    analysis_date TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    data_start_date TIMESTAMP WITH TIME ZONE NOT NULL,
    data_end_date TIMESTAMP WITH TIME ZONE NOT NULL,
    
    -- Model information
    model_version VARCHAR(50),
    analysis_duration_ms INTEGER,
    
    -- Validation (for backtesting)
    actual_price_1d DECIMAL(15,4),
    actual_price_1w DECIMAL(15,4),
    actual_price_1m DECIMAL(15,4),
    prediction_accuracy DECIMAL(5,2),
    
    -- Metadata
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    
    -- Constraints
    CONSTRAINT trend_analysis_timeframe_check CHECK (timeframe IN ('1h', '4h', '1d', '1w', '1M')),
    CONSTRAINT trend_analysis_trend_direction_check CHECK (trend_direction IN ('bullish', 'bearish', 'sideways', 'uncertain')),
    CONSTRAINT trend_analysis_trend_strength_check CHECK (trend_strength IN ('weak', 'moderate', 'strong', 'very_strong')),
    CONSTRAINT trend_analysis_confidence_score_check CHECK (confidence_score >= 0 AND confidence_score <= 100)
);

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_trend_analysis_user_id ON trend_analysis(user_id);
CREATE INDEX IF NOT EXISTS idx_trend_analysis_symbol ON trend_analysis(symbol);
CREATE INDEX IF NOT EXISTS idx_trend_analysis_timeframe ON trend_analysis(timeframe);
CREATE INDEX IF NOT EXISTS idx_trend_analysis_analysis_date ON trend_analysis(analysis_date);
CREATE INDEX IF NOT EXISTS idx_trend_analysis_trend_direction ON trend_analysis(trend_direction);
CREATE INDEX IF NOT EXISTS idx_trend_analysis_confidence_score ON trend_analysis(confidence_score);
