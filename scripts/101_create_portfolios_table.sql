-- Create portfolios table for Portfolio Tracker and Portfolio Optimizer
CREATE TABLE IF NOT EXISTS portfolios (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    
    -- Portfolio details
    name VARCHAR(255) NOT NULL,
    description TEXT,
    portfolio_type VARCHAR(50) NOT NULL, -- 'manual', 'optimized', 'ai_managed', 'copy_trading'
    status VARCHAR(20) DEFAULT 'active', -- 'active', 'paused', 'archived'
    
    -- Portfolio settings
    base_currency VARCHAR(3) DEFAULT 'USD',
    initial_value DECIMAL(15,2) NOT NULL DEFAULT 0,
    current_value DECIMAL(15,2) DEFAULT 0,
    cash_balance DECIMAL(15,2) DEFAULT 0,
    
    -- Performance metrics
    total_return DECIMAL(10,4) DEFAULT 0,
    annual_return DECIMAL(10,4) DEFAULT 0,
    sharpe_ratio DECIMAL(8,4),
    max_drawdown DECIMAL(8,4),
    volatility DECIMAL(8,4),
    beta DECIMAL(8,4),
    alpha DECIMAL(8,4),
    
    -- Risk settings
    max_position_size DECIMAL(5,2) DEFAULT 10.00, -- percentage
    max_sector_allocation DECIMAL(5,2) DEFAULT 25.00, -- percentage
    stop_loss_threshold DECIMAL(5,2) DEFAULT 5.00, -- percentage
    rebalance_frequency VARCHAR(20) DEFAULT 'monthly', -- 'daily', 'weekly', 'monthly', 'quarterly'
    
    -- AI/Optimization settings
    optimization_objective VARCHAR(50), -- 'max_return', 'min_risk', 'max_sharpe', 'target_return'
    risk_tolerance VARCHAR(20) DEFAULT 'moderate', -- 'conservative', 'moderate', 'aggressive'
    investment_horizon VARCHAR(20) DEFAULT 'medium', -- 'short', 'medium', 'long'
    
    -- Metadata
    is_public BOOLEAN DEFAULT FALSE,
    benchmark_symbol VARCHAR(10) DEFAULT 'SPY',
    tags TEXT[],
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    
    -- Constraints
    CONSTRAINT portfolios_portfolio_type_check CHECK (portfolio_type IN ('manual', 'optimized', 'ai_managed', 'copy_trading')),
    CONSTRAINT portfolios_status_check CHECK (status IN ('active', 'paused', 'archived')),
    CONSTRAINT portfolios_risk_tolerance_check CHECK (risk_tolerance IN ('conservative', 'moderate', 'aggressive')),
    CONSTRAINT portfolios_rebalance_frequency_check CHECK (rebalance_frequency IN ('daily', 'weekly', 'monthly', 'quarterly')),
    CONSTRAINT portfolios_max_position_size_check CHECK (max_position_size > 0 AND max_position_size <= 100)
);

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_portfolios_user_id ON portfolios(user_id);
CREATE INDEX IF NOT EXISTS idx_portfolios_status ON portfolios(status);
CREATE INDEX IF NOT EXISTS idx_portfolios_portfolio_type ON portfolios(portfolio_type);
CREATE INDEX IF NOT EXISTS idx_portfolios_created_at ON portfolios(created_at);

-- Create updated_at trigger
CREATE TRIGGER update_portfolios_updated_at 
    BEFORE UPDATE ON portfolios 
    FOR EACH ROW 
    EXECUTE FUNCTION update_updated_at_column();
