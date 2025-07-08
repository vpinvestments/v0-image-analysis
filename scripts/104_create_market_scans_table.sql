-- Create market scans table for Market Scanner
CREATE TABLE IF NOT EXISTS market_scans (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    
    -- Scan details
    name VARCHAR(255) NOT NULL,
    description TEXT,
    scan_type VARCHAR(50) NOT NULL, -- 'technical', 'fundamental', 'momentum', 'volume', 'custom'
    
    -- Scan criteria (JSON for flexibility)
    criteria JSONB NOT NULL DEFAULT '{}',
    filters JSONB DEFAULT '{}',
    
    -- Scan settings
    market_cap_min DECIMAL(15,2),
    market_cap_max DECIMAL(15,2),
    price_min DECIMAL(10,2),
    price_max DECIMAL(10,2),
    volume_min BIGINT,
    sectors TEXT[],
    exchanges TEXT[],
    
    -- Execution settings
    is_active BOOLEAN DEFAULT TRUE,
    scan_frequency VARCHAR(20) DEFAULT 'daily', -- 'realtime', 'hourly', 'daily', 'weekly'
    max_results INTEGER DEFAULT 50,
    
    -- Results tracking
    last_scan_time TIMESTAMP WITH TIME ZONE,
    last_result_count INTEGER DEFAULT 0,
    total_scans_run INTEGER DEFAULT 0,
    
    -- Metadata
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    
    -- Constraints
    CONSTRAINT market_scans_scan_type_check CHECK (scan_type IN ('technical', 'fundamental', 'momentum', 'volume', 'custom')),
    CONSTRAINT market_scans_scan_frequency_check CHECK (scan_frequency IN ('realtime', 'hourly', 'daily', 'weekly')),
    CONSTRAINT market_scans_max_results_check CHECK (max_results > 0 AND max_results <= 1000)
);

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_market_scans_user_id ON market_scans(user_id);
CREATE INDEX IF NOT EXISTS idx_market_scans_scan_type ON market_scans(scan_type);
CREATE INDEX IF NOT EXISTS idx_market_scans_is_active ON market_scans(is_active);
CREATE INDEX IF NOT EXISTS idx_market_scans_last_scan_time ON market_scans(last_scan_time);

-- Create updated_at trigger
CREATE TRIGGER update_market_scans_updated_at 
    BEFORE UPDATE ON market_scans 
    FOR EACH ROW 
    EXECUTE FUNCTION update_updated_at_column();
