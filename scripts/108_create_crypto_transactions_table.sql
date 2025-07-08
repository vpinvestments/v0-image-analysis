-- Create crypto transactions table for Crypto Tax Calculator
CREATE TABLE IF NOT EXISTS crypto_transactions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    
    -- Transaction details
    transaction_hash VARCHAR(255),
    transaction_type VARCHAR(50) NOT NULL, -- 'buy', 'sell', 'trade', 'transfer', 'mining', 'staking', 'airdrop', 'fork'
    
    -- Asset information
    base_asset VARCHAR(20) NOT NULL, -- The crypto being transacted
    quote_asset VARCHAR(20), -- The asset being traded for (USD, BTC, ETH, etc.)
    
    -- Quantities and prices
    quantity DECIMAL(20,8) NOT NULL,
    price_per_unit DECIMAL(15,8),
    total_value DECIMAL(15,2),
    fee_amount DECIMAL(20,8) DEFAULT 0,
    fee_asset VARCHAR(20),
    fee_value_usd DECIMAL(15,2) DEFAULT 0,
    
    -- Exchange/Platform information
    exchange VARCHAR(100),
    wallet_address VARCHAR(255),
    
    -- Tax calculation fields
    cost_basis DECIMAL(15,2),
    fair_market_value DECIMAL(15,2),
    capital_gain_loss DECIMAL(15,2),
    is_short_term BOOLEAN,
    
    -- Transaction timing
    transaction_date TIMESTAMP WITH TIME ZONE NOT NULL,
    block_number BIGINT,
    
    -- Import tracking
    import_source VARCHAR(100), -- 'manual', 'csv', 'api', 'blockchain'
    import_batch_id UUID,
    
    -- Status and validation
    status VARCHAR(20) DEFAULT 'pending', -- 'pending', 'processed', 'error', 'ignored'
    validation_errors TEXT[],
    
    -- Metadata
    notes TEXT,
    tags TEXT[],
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    
    -- Constraints
    CONSTRAINT crypto_transactions_transaction_type_check CHECK (transaction_type IN ('buy', 'sell', 'trade', 'transfer', 'mining', 'staking', 'airdrop', 'fork', 'interest', 'dividend')),
    CONSTRAINT crypto_transactions_quantity_check CHECK (quantity > 0),
    CONSTRAINT crypto_transactions_status_check CHECK (status IN ('pending', 'processed', 'error', 'ignored'))
);

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_crypto_transactions_user_id ON crypto_transactions(user_id);
CREATE INDEX IF NOT EXISTS idx_crypto_transactions_base_asset ON crypto_transactions(base_asset);
CREATE INDEX IF NOT EXISTS idx_crypto_transactions_transaction_type ON crypto_transactions(transaction_type);
CREATE INDEX IF NOT EXISTS idx_crypto_transactions_transaction_date ON crypto_transactions(transaction_date);
CREATE INDEX IF NOT EXISTS idx_crypto_transactions_exchange ON crypto_transactions(exchange);
CREATE INDEX IF NOT EXISTS idx_crypto_transactions_status ON crypto_transactions(status);
CREATE INDEX IF NOT EXISTS idx_crypto_transactions_import_batch_id ON crypto_transactions(import_batch_id);

-- Create updated_at trigger
CREATE TRIGGER update_crypto_transactions_updated_at 
    BEFORE UPDATE ON crypto_transactions 
    FOR EACH ROW 
    EXECUTE FUNCTION update_updated_at_column();
