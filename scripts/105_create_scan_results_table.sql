-- Create scan results table
CREATE TABLE IF NOT EXISTS scan_results (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    scan_id UUID NOT NULL REFERENCES market_scans(id) ON DELETE CASCADE,
    
    -- Asset details
    symbol VARCHAR(20) NOT NULL,
    asset_name VARCHAR(255),
    exchange VARCHAR(50),
    sector VARCHAR(100),
    
    -- Price and volume data
    current_price DECIMAL(15,4) NOT NULL,
    price_change DECIMAL(10,4),
    price_change_percent DECIMAL(8,4),
    volume BIGINT,
    market_cap DECIMAL(15,2),
    
    -- Technical indicators (JSON for flexibility)
    technical_data JSONB DEFAULT '{}',
    fundamental_data JSONB DEFAULT '{}',
    
    -- Scoring
    match_score DECIMAL(5,2) NOT NULL, -- 0-100
    rank_position INTEGER,
    
    -- Metadata
    scan_time TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    data_timestamp TIMESTAMP WITH TIME ZONE NOT NULL,
    
    -- Constraints
    CONSTRAINT scan_results_match_score_check CHECK (match_score >= 0 AND match_score <= 100)
);

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_scan_results_scan_id ON scan_results(scan_id);
CREATE INDEX IF NOT EXISTS idx_scan_results_symbol ON scan_results(symbol);
CREATE INDEX IF NOT EXISTS idx_scan_results_scan_time ON scan_results(scan_time);
CREATE INDEX IF NOT EXISTS idx_scan_results_match_score ON scan_results(match_score);
CREATE INDEX IF NOT EXISTS idx_scan_results_rank_position ON scan_results(rank_position);
