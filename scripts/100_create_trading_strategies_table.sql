-- Create trading strategies table for AI Strategy Builder
CREATE TABLE IF NOT EXISTS trading_strategies (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    
    -- Strategy details
    name VARCHAR(255) NOT NULL,
    description TEXT,
    strategy_type VARCHAR(50) NOT NULL, -- 'momentum', 'mean_reversion', 'arbitrage', 'ml_based', etc.
    status VARCHAR(20) DEFAULT 'draft', -- 'draft', 'backtesting', 'live', 'paused', 'archived'
    
    -- Strategy parameters (JSON for flexibility)
    parameters JSONB NOT NULL DEFAULT '{}',
    entry_conditions JSONB DEFAULT '{}',
    exit_conditions JSONB DEFAULT '{}',
    risk_parameters JSONB DEFAULT '{}',
    
    -- Backtesting results
    backtest_start_date DATE,
    backtest_end_date DATE,
    total_return DECIMAL(10,4),
    annual_return DECIMAL(10,4),
    sharpe_ratio DECIMAL(8,4),
    max_drawdown DECIMAL(8,4),
    win_rate DECIMAL(5,2),
    total_trades INTEGER DEFAULT 0,
    winning_trades INTEGER DEFAULT 0,
    losing_trades INTEGER DEFAULT 0,
    avg_win DECIMAL(12,2),
    avg_loss DECIMAL(12,2),
    
    -- Live trading stats
    live_start_date TIMESTAMP WITH TIME ZONE,
    live_total_return DECIMAL(10,4),
    live_trades INTEGER DEFAULT 0,
    live_pnl DECIMAL(15,2) DEFAULT 0,
    
    -- Metadata
    is_public BOOLEAN DEFAULT FALSE,
    tags TEXT[],
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    
    -- Constraints
    CONSTRAINT trading_strategies_strategy_type_check CHECK (strategy_type IN ('momentum', 'mean_reversion', 'arbitrage', 'ml_based', 'scalping', 'swing', 'position')),
    CONSTRAINT trading_strategies_status_check CHECK (status IN ('draft', 'backtesting', 'live', 'paused', 'archived')),
    CONSTRAINT trading_strategies_win_rate_check CHECK (win_rate >= 0 AND win_rate <= 100)
);

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_trading_strategies_user_id ON trading_strategies(user_id);
CREATE INDEX IF NOT EXISTS idx_trading_strategies_status ON trading_strategies(status);
CREATE INDEX IF NOT EXISTS idx_trading_strategies_strategy_type ON trading_strategies(strategy_type);
CREATE INDEX IF NOT EXISTS idx_trading_strategies_created_at ON trading_strategies(created_at);
CREATE INDEX IF NOT EXISTS idx_trading_strategies_tags ON trading_strategies USING GIN(tags);

-- Create updated_at trigger
CREATE TRIGGER update_trading_strategies_updated_at 
    BEFORE UPDATE ON trading_strategies 
    FOR EACH ROW 
    EXECUTE FUNCTION update_updated_at_column();
