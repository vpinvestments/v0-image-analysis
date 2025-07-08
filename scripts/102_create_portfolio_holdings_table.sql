-- Create portfolio holdings table
CREATE TABLE IF NOT EXISTS portfolio_holdings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    portfolio_id UUID NOT NULL REFERENCES portfolios(id) ON DELETE CASCADE,
    
    -- Asset details
    symbol VARCHAR(20) NOT NULL,
    asset_name VARCHAR(255),
    asset_type VARCHAR(50) NOT NULL, -- 'stock', 'crypto', 'bond', 'etf', 'commodity', 'forex'
    exchange VARCHAR(50),
    
    -- Position details
    quantity DECIMAL(20,8) NOT NULL DEFAULT 0,
    average_cost DECIMAL(15,4) NOT NULL DEFAULT 0,
    current_price DECIMAL(15,4) DEFAULT 0,
    market_value DECIMAL(15,2) DEFAULT 0,
    
    -- Performance
    unrealized_pnl DECIMAL(15,2) DEFAULT 0,
    realized_pnl DECIMAL(15,2) DEFAULT 0,
    total_return DECIMAL(10,4) DEFAULT 0,
    day_change DECIMAL(10,4) DEFAULT 0,
    
    -- Allocation
    target_allocation DECIMAL(5,2), -- percentage
    current_allocation DECIMAL(5,2), -- percentage
    
    -- Metadata
    first_purchase_date TIMESTAMP WITH TIME ZONE,
    last_updated TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    
    -- Constraints
    CONSTRAINT portfolio_holdings_asset_type_check CHECK (asset_type IN ('stock', 'crypto', 'bond', 'etf', 'commodity', 'forex')),
    CONSTRAINT portfolio_holdings_quantity_check CHECK (quantity >= 0),
    CONSTRAINT portfolio_holdings_portfolio_symbol_unique UNIQUE(portfolio_id, symbol)
);

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_portfolio_holdings_portfolio_id ON portfolio_holdings(portfolio_id);
CREATE INDEX IF NOT EXISTS idx_portfolio_holdings_symbol ON portfolio_holdings(symbol);
CREATE INDEX IF NOT EXISTS idx_portfolio_holdings_asset_type ON portfolio_holdings(asset_type);
CREATE INDEX IF NOT EXISTS idx_portfolio_holdings_last_updated ON portfolio_holdings(last_updated);
