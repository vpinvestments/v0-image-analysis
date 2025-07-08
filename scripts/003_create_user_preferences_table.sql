-- Create user preferences table
CREATE TABLE IF NOT EXISTS user_preferences (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    
    -- Theme and UI preferences
    theme VARCHAR(20) DEFAULT 'dark',
    currency VARCHAR(3) DEFAULT 'USD',
    
    -- Notification preferences
    email_notifications BOOLEAN DEFAULT TRUE,
    push_notifications BOOLEAN DEFAULT TRUE,
    sms_notifications BOOLEAN DEFAULT FALSE,
    trading_alerts BOOLEAN DEFAULT TRUE,
    portfolio_alerts BOOLEAN DEFAULT TRUE,
    news_alerts BOOLEAN DEFAULT FALSE,
    marketing_emails BOOLEAN DEFAULT TRUE,
    
    -- Trading preferences
    risk_tolerance VARCHAR(20) DEFAULT 'moderate',
    auto_rebalance BOOLEAN DEFAULT FALSE,
    stop_loss_default DECIMAL(5,2) DEFAULT 5.00,
    take_profit_default DECIMAL(5,2) DEFAULT 15.00,
    
    -- Privacy preferences
    profile_public BOOLEAN DEFAULT FALSE,
    show_portfolio_performance BOOLEAN DEFAULT FALSE,
    allow_social_trading BOOLEAN DEFAULT TRUE,
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    
    -- Constraints
    CONSTRAINT user_preferences_user_id_unique UNIQUE(user_id),
    CONSTRAINT user_preferences_theme_check CHECK (theme IN ('light', 'dark', 'auto')),
    CONSTRAINT user_preferences_currency_check CHECK (LENGTH(currency) = 3),
    CONSTRAINT user_preferences_risk_tolerance_check CHECK (risk_tolerance IN ('conservative', 'moderate', 'aggressive', 'very_aggressive')),
    CONSTRAINT user_preferences_stop_loss_check CHECK (stop_loss_default >= 0 AND stop_loss_default <= 100),
    CONSTRAINT user_preferences_take_profit_check CHECK (take_profit_default >= 0 AND take_profit_default <= 1000)
);

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_user_preferences_user_id ON user_preferences(user_id);

-- Create updated_at trigger
CREATE TRIGGER update_user_preferences_updated_at 
    BEFORE UPDATE ON user_preferences 
    FOR EACH ROW 
    EXECUTE FUNCTION update_updated_at_column();
