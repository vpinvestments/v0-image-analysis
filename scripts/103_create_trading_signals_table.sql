-- Create trading signals table for Signal Services
CREATE TABLE IF NOT EXISTS trading_signals (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    strategy_id UUID REFERENCES trading_strategies(id) ON DELETE SET NULL,
    
    -- Signal details
    symbol VARCHAR(20) NOT NULL,
    signal_type VARCHAR(20) NOT NULL, -- 'buy', 'sell', 'hold'
    signal_strength VARCHAR(20) NOT NULL, -- 'weak', 'moderate', 'strong', 'very_strong'
    confidence_score DECIMAL(5,2) NOT NULL, -- 0-100
    
    -- Price information
    signal_price DECIMAL(15,4) NOT NULL,
    current_price DECIMAL(15,4),
    target_price DECIMAL(15,4),
    stop_loss_price DECIMAL(15,4),
    
    -- Signal metadata
    timeframe VARCHAR(20) NOT NULL, -- '1m', '5m', '15m', '1h', '4h', '1d', '1w'
    signal_source VARCHAR(50) NOT NULL, -- 'ai_model', 'technical_analysis', 'fundamental_analysis', 'sentiment'
    indicators_used TEXT[],
    reasoning TEXT,
    
    -- Status and tracking
    status VARCHAR(20) DEFAULT 'active', -- 'active', 'executed', 'expired', 'cancelled'
    execution_price DECIMAL(15,4),
    execution_time TIMESTAMP WITH TIME ZONE,
    pnl DECIMAL(15,2),
    
    -- Timing
    signal_time TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    expiry_time TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    
    -- Constraints
    CONSTRAINT trading_signals_signal_type_check CHECK (signal_type IN ('buy', 'sell', 'hold')),
    CONSTRAINT trading_signals_signal_strength_check CHECK (signal_strength IN ('weak', 'moderate', 'strong', 'very_strong')),
    CONSTRAINT trading_signals_confidence_score_check CHECK (confidence_score >= 0 AND confidence_score <= 100),
    CONSTRAINT trading_signals_status_check CHECK (status IN ('active', 'executed', 'expired', 'cancelled'))
);

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_trading_signals_user_id ON trading_signals(user_id);
CREATE INDEX IF NOT EXISTS idx_trading_signals_symbol ON trading_signals(symbol);
CREATE INDEX IF NOT EXISTS idx_trading_signals_signal_type ON trading_signals(signal_type);
CREATE INDEX IF NOT EXISTS idx_trading_signals_status ON trading_signals(status);
CREATE INDEX IF NOT EXISTS idx_trading_signals_signal_time ON trading_signals(signal_time);
CREATE INDEX IF NOT EXISTS idx_trading_signals_confidence_score ON trading_signals(confidence_score);

-- Create updated_at trigger
CREATE TRIGGER update_trading_signals_updated_at 
    BEFORE UPDATE ON trading_signals 
    FOR EACH ROW 
    EXECUTE FUNCTION update_updated_at_column();
