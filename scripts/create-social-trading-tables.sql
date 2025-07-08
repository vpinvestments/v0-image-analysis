-- Create social trading tables
CREATE TABLE IF NOT EXISTS social_traders (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    display_name VARCHAR(100) NOT NULL,
    bio TEXT,
    badge VARCHAR(50) DEFAULT 'Trader',
    verified BOOLEAN DEFAULT false,
    platform VARCHAR(50) NOT NULL,
    avatar_url TEXT,
    total_return DECIMAL(10,2) DEFAULT 0,
    monthly_return DECIMAL(10,2) DEFAULT 0,
    yearly_return DECIMAL(10,2) DEFAULT 0,
    win_rate DECIMAL(5,2) DEFAULT 0,
    max_drawdown DECIMAL(5,2) DEFAULT 0,
    sharpe_ratio DECIMAL(5,2) DEFAULT 0,
    total_trades INTEGER DEFAULT 0,
    avg_hold_time_hours INTEGER DEFAULT 24,
    risk_score INTEGER DEFAULT 5 CHECK (risk_score >= 1 AND risk_score <= 10),
    followers_count INTEGER DEFAULT 0,
    copiers_count INTEGER DEFAULT 0,
    min_copy_amount DECIMAL(12,2) DEFAULT 100,
    max_copy_amount DECIMAL(12,2) DEFAULT 100000,
    copy_fee_percentage DECIMAL(5,2) DEFAULT 2.5,
    allow_copying BOOLEAN DEFAULT true,
    is_public BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- Create trader portfolios table
CREATE TABLE IF NOT EXISTS trader_portfolios (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    trader_id UUID REFERENCES social_traders(id) ON DELETE CASCADE,
    asset_symbol VARCHAR(20) NOT NULL,
    asset_name VARCHAR(100),
    percentage DECIMAL(5,2) NOT NULL,
    color VARCHAR(7) DEFAULT '#6B7280',
    created_at TIMESTAMP DEFAULT NOW()
);

-- Create trader trades table
CREATE TABLE IF NOT EXISTS trader_trades (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    trader_id UUID REFERENCES social_traders(id) ON DELETE CASCADE,
    asset_symbol VARCHAR(20) NOT NULL,
    trade_type VARCHAR(10) NOT NULL CHECK (trade_type IN ('buy', 'sell')),
    return_percentage DECIMAL(10,2),
    opened_at TIMESTAMP NOT NULL,
    closed_at TIMESTAMP,
    status VARCHAR(20) DEFAULT 'open' CHECK (status IN ('open', 'closed', 'cancelled')),
    created_at TIMESTAMP DEFAULT NOW()
);

-- Create trader strategies table
CREATE TABLE IF NOT EXISTS trader_strategies (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    trader_id UUID REFERENCES social_traders(id) ON DELETE CASCADE,
    strategy_name VARCHAR(100) NOT NULL,
    description TEXT,
    risk_level INTEGER DEFAULT 5 CHECK (risk_level >= 1 AND risk_level <= 10),
    is_primary BOOLEAN DEFAULT false,
    created_at TIMESTAMP DEFAULT NOW()
);

-- Create trader followers table
CREATE TABLE IF NOT EXISTS trader_followers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    trader_id UUID REFERENCES social_traders(id) ON DELETE CASCADE,
    follower_id VARCHAR(100) NOT NULL, -- User ID from auth system
    followed_at TIMESTAMP DEFAULT NOW(),
    UNIQUE(trader_id, follower_id)
);

-- Create copy trading relationships table
CREATE TABLE IF NOT EXISTS copy_trading_relationships (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    trader_id UUID REFERENCES social_traders(id) ON DELETE CASCADE,
    copier_id VARCHAR(100) NOT NULL, -- User ID from auth system
    copy_amount DECIMAL(12,2) NOT NULL,
    fee_percentage DECIMAL(5,2) DEFAULT 2.5,
    status VARCHAR(20) DEFAULT 'active' CHECK (status IN ('active', 'paused', 'stopped')),
    started_at TIMESTAMP DEFAULT NOW(),
    stopped_at TIMESTAMP,
    total_return DECIMAL(10,2) DEFAULT 0,
    UNIQUE(trader_id, copier_id, status)
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_social_traders_platform ON social_traders(platform);
CREATE INDEX IF NOT EXISTS idx_social_traders_verified ON social_traders(verified);
CREATE INDEX IF NOT EXISTS idx_social_traders_public ON social_traders(is_public);
CREATE INDEX IF NOT EXISTS idx_social_traders_return ON social_traders(total_return DESC);
CREATE INDEX IF NOT EXISTS idx_trader_portfolios_trader ON trader_portfolios(trader_id);
CREATE INDEX IF NOT EXISTS idx_trader_trades_trader ON trader_trades(trader_id);
CREATE INDEX IF NOT EXISTS idx_trader_trades_date ON trader_trades(opened_at DESC);
CREATE INDEX IF NOT EXISTS idx_trader_followers_trader ON trader_followers(trader_id);
CREATE INDEX IF NOT EXISTS idx_copy_relationships_trader ON copy_trading_relationships(trader_id);
