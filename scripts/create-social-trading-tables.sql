-- Create social traders table
CREATE TABLE IF NOT EXISTS social_traders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  display_name VARCHAR(100) NOT NULL,
  bio TEXT,
  badge VARCHAR(50),
  verified BOOLEAN DEFAULT false,
  platform VARCHAR(50) NOT NULL,
  avatar_url TEXT,
  
  -- Performance metrics
  total_return DECIMAL(10,2) DEFAULT 0,
  monthly_return DECIMAL(10,2) DEFAULT 0,
  yearly_return DECIMAL(10,2) DEFAULT 0,
  win_rate DECIMAL(5,2) DEFAULT 0,
  max_drawdown DECIMAL(5,2) DEFAULT 0,
  sharpe_ratio DECIMAL(5,2) DEFAULT 0,
  total_trades INTEGER DEFAULT 0,
  avg_hold_time_hours INTEGER DEFAULT 0,
  risk_score INTEGER DEFAULT 5 CHECK (risk_score >= 1 AND risk_score <= 10),
  
  -- Social metrics
  followers_count INTEGER DEFAULT 0,
  copiers_count INTEGER DEFAULT 0,
  
  -- Copy trading settings
  allow_copying BOOLEAN DEFAULT true,
  min_copy_amount DECIMAL(12,2) DEFAULT 100,
  max_copy_amount DECIMAL(12,2) DEFAULT 10000,
  copy_fee_percentage DECIMAL(5,2) DEFAULT 2.0,
  
  -- Status
  is_public BOOLEAN DEFAULT true,
  is_active BOOLEAN DEFAULT true,
  last_active_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  
  -- Timestamps
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create trader portfolios table
CREATE TABLE IF NOT EXISTS trader_portfolios (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  trader_id UUID NOT NULL REFERENCES social_traders(id) ON DELETE CASCADE,
  asset_symbol VARCHAR(20) NOT NULL,
  asset_name VARCHAR(100) NOT NULL,
  percentage DECIMAL(5,2) NOT NULL,
  current_value DECIMAL(15,2) DEFAULT 0,
  color VARCHAR(7) DEFAULT '#6B7280',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create trader trades table
CREATE TABLE IF NOT EXISTS trader_trades (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  trader_id UUID NOT NULL REFERENCES social_traders(id) ON DELETE CASCADE,
  asset_symbol VARCHAR(20) NOT NULL,
  trade_type VARCHAR(10) NOT NULL CHECK (trade_type IN ('long', 'short', 'buy', 'sell')),
  quantity DECIMAL(20,8) NOT NULL,
  entry_price DECIMAL(15,2),
  exit_price DECIMAL(15,2),
  return_percentage DECIMAL(10,2),
  profit_loss DECIMAL(15,2),
  status VARCHAR(20) DEFAULT 'open' CHECK (status IN ('open', 'closed', 'cancelled')),
  opened_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  closed_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create trader strategies table
CREATE TABLE IF NOT EXISTS trader_strategies (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  trader_id UUID NOT NULL REFERENCES social_traders(id) ON DELETE CASCADE,
  strategy_name VARCHAR(100) NOT NULL,
  description TEXT,
  risk_level VARCHAR(20) CHECK (risk_level IN ('low', 'medium', 'high')),
  time_horizon VARCHAR(20) CHECK (time_horizon IN ('short', 'medium', 'long')),
  asset_classes TEXT[],
  indicators_used TEXT[],
  is_primary BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create trader followers table
CREATE TABLE IF NOT EXISTS trader_followers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  trader_id UUID NOT NULL REFERENCES social_traders(id) ON DELETE CASCADE,
  follower_id VARCHAR(100) NOT NULL, -- User ID from auth system
  followed_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(trader_id, follower_id)
);

-- Create copy trading table
CREATE TABLE IF NOT EXISTS copy_trading (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  trader_id UUID NOT NULL REFERENCES social_traders(id) ON DELETE CASCADE,
  copier_id VARCHAR(100) NOT NULL, -- User ID from auth system
  copy_amount DECIMAL(12,2) NOT NULL,
  fee_percentage DECIMAL(5,2) NOT NULL,
  status VARCHAR(20) DEFAULT 'active' CHECK (status IN ('active', 'paused', 'stopped')),
  total_profit_loss DECIMAL(15,2) DEFAULT 0,
  started_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  stopped_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(trader_id, copier_id, status) DEFERRABLE INITIALLY DEFERRED
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_social_traders_platform ON social_traders(platform);
CREATE INDEX IF NOT EXISTS idx_social_traders_verified ON social_traders(verified);
CREATE INDEX IF NOT EXISTS idx_social_traders_total_return ON social_traders(total_return DESC);
CREATE INDEX IF NOT EXISTS idx_social_traders_followers ON social_traders(followers_count DESC);
CREATE INDEX IF NOT EXISTS idx_trader_portfolios_trader_id ON trader_portfolios(trader_id);
CREATE INDEX IF NOT EXISTS idx_trader_trades_trader_id ON trader_trades(trader_id);
CREATE INDEX IF NOT EXISTS idx_trader_trades_opened_at ON trader_trades(opened_at DESC);
CREATE INDEX IF NOT EXISTS idx_trader_followers_trader_id ON trader_followers(trader_id);
CREATE INDEX IF NOT EXISTS idx_copy_trading_trader_id ON copy_trading(trader_id);
CREATE INDEX IF NOT EXISTS idx_copy_trading_copier_id ON copy_trading(copier_id);
