-- Create social trading tables
CREATE TABLE IF NOT EXISTS social_traders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  display_name VARCHAR(100) NOT NULL,
  bio TEXT,
  avatar_url TEXT,
  badge VARCHAR(50) DEFAULT 'Trader',
  verified BOOLEAN DEFAULT false,
  platform VARCHAR(50) DEFAULT 'VP Investments', -- 'binance', 'tradingview', 'vp_investments'
  external_id VARCHAR(100), -- For Binance/TradingView integration
  
  -- Performance Metrics
  total_return DECIMAL(10,2) DEFAULT 0,
  monthly_return DECIMAL(10,2) DEFAULT 0,
  yearly_return DECIMAL(10,2) DEFAULT 0,
  win_rate DECIMAL(5,2) DEFAULT 0,
  max_drawdown DECIMAL(5,2) DEFAULT 0,
  sharpe_ratio DECIMAL(5,2) DEFAULT 0,
  total_trades INTEGER DEFAULT 0,
  avg_hold_time_hours INTEGER DEFAULT 0,
  risk_score INTEGER DEFAULT 5 CHECK (risk_score >= 1 AND risk_score <= 10),
  
  -- Social Metrics
  followers_count INTEGER DEFAULT 0,
  copiers_count INTEGER DEFAULT 0,
  
  -- Settings
  is_public BOOLEAN DEFAULT true,
  allow_copying BOOLEAN DEFAULT true,
  min_copy_amount DECIMAL(10,2) DEFAULT 100,
  max_copy_amount DECIMAL(10,2) DEFAULT 10000,
  copy_fee_percentage DECIMAL(5,2) DEFAULT 0, -- Fee charged to copiers
  
  -- Timestamps
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  last_active_at TIMESTAMP DEFAULT NOW()
);

-- Create trader portfolios table
CREATE TABLE IF NOT EXISTS trader_portfolios (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  trader_id UUID REFERENCES social_traders(id) ON DELETE CASCADE,
  asset_symbol VARCHAR(20) NOT NULL,
  asset_name VARCHAR(100),
  percentage DECIMAL(5,2) NOT NULL,
  current_value DECIMAL(15,2) DEFAULT 0,
  color VARCHAR(7) DEFAULT '#6B7280', -- Hex color for charts
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Create trader trades table
CREATE TABLE IF NOT EXISTS trader_trades (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  trader_id UUID REFERENCES social_traders(id) ON DELETE CASCADE,
  asset_symbol VARCHAR(20) NOT NULL,
  trade_type VARCHAR(10) NOT NULL CHECK (trade_type IN ('buy', 'sell', 'long', 'short')),
  quantity DECIMAL(20,8) NOT NULL,
  entry_price DECIMAL(15,8),
  exit_price DECIMAL(15,8),
  return_percentage DECIMAL(10,2),
  profit_loss DECIMAL(15,2),
  status VARCHAR(20) DEFAULT 'open' CHECK (status IN ('open', 'closed', 'cancelled')),
  opened_at TIMESTAMP DEFAULT NOW(),
  closed_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Create follower relationships table
CREATE TABLE IF NOT EXISTS trader_followers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  trader_id UUID REFERENCES social_traders(id) ON DELETE CASCADE,
  follower_id UUID REFERENCES users(id) ON DELETE CASCADE,
  followed_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(trader_id, follower_id)
);

-- Create copy trading relationships table
CREATE TABLE IF NOT EXISTS copy_trading (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  trader_id UUID REFERENCES social_traders(id) ON DELETE CASCADE,
  copier_id UUID REFERENCES users(id) ON DELETE CASCADE,
  copy_amount DECIMAL(15,2) NOT NULL,
  copy_percentage DECIMAL(5,2) DEFAULT 100, -- Percentage of trades to copy
  is_active BOOLEAN DEFAULT true,
  total_copied_trades INTEGER DEFAULT 0,
  total_profit_loss DECIMAL(15,2) DEFAULT 0,
  started_at TIMESTAMP DEFAULT NOW(),
  stopped_at TIMESTAMP,
  UNIQUE(trader_id, copier_id)
);

-- Create copy trade executions table
CREATE TABLE IF NOT EXISTS copy_trade_executions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  copy_trading_id UUID REFERENCES copy_trading(id) ON DELETE CASCADE,
  original_trade_id UUID REFERENCES trader_trades(id) ON DELETE CASCADE,
  copier_id UUID REFERENCES users(id) ON DELETE CASCADE,
  asset_symbol VARCHAR(20) NOT NULL,
  trade_type VARCHAR(10) NOT NULL,
  quantity DECIMAL(20,8) NOT NULL,
  entry_price DECIMAL(15,8),
  exit_price DECIMAL(15,8),
  return_percentage DECIMAL(10,2),
  profit_loss DECIMAL(15,2),
  fees DECIMAL(15,2) DEFAULT 0,
  status VARCHAR(20) DEFAULT 'open',
  executed_at TIMESTAMP DEFAULT NOW(),
  closed_at TIMESTAMP
);

-- Create trader strategies table
CREATE TABLE IF NOT EXISTS trader_strategies (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  trader_id UUID REFERENCES social_traders(id) ON DELETE CASCADE,
  strategy_name VARCHAR(100) NOT NULL,
  description TEXT,
  risk_level VARCHAR(20) DEFAULT 'medium' CHECK (risk_level IN ('low', 'medium', 'high')),
  time_horizon VARCHAR(20) DEFAULT 'medium' CHECK (time_horizon IN ('short', 'medium', 'long')),
  asset_classes TEXT[], -- Array of asset classes
  indicators_used TEXT[], -- Array of technical indicators
  is_primary BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Create trader performance history table
CREATE TABLE IF NOT EXISTS trader_performance_history (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  trader_id UUID REFERENCES social_traders(id) ON DELETE CASCADE,
  date DATE NOT NULL,
  portfolio_value DECIMAL(15,2) NOT NULL,
  daily_return DECIMAL(10,4),
  cumulative_return DECIMAL(10,2),
  trades_count INTEGER DEFAULT 0,
  win_rate DECIMAL(5,2),
  created_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(trader_id, date)
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_social_traders_performance ON social_traders(total_return DESC, followers_count DESC);
CREATE INDEX IF NOT EXISTS idx_social_traders_platform ON social_traders(platform);
CREATE INDEX IF NOT EXISTS idx_trader_trades_trader_id ON trader_trades(trader_id);
CREATE INDEX IF NOT EXISTS idx_trader_trades_status ON trader_trades(status);
CREATE INDEX IF NOT EXISTS idx_trader_followers_trader_id ON trader_followers(trader_id);
CREATE INDEX IF NOT EXISTS idx_trader_followers_follower_id ON trader_followers(follower_id);
CREATE INDEX IF NOT EXISTS idx_copy_trading_active ON copy_trading(is_active);
CREATE INDEX IF NOT EXISTS idx_trader_performance_date ON trader_performance_history(trader_id, date DESC);
