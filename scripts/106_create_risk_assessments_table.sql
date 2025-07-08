-- Create risk assessments table for Risk Manager
CREATE TABLE IF NOT EXISTS risk_assessments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    portfolio_id UUID REFERENCES portfolios(id) ON DELETE CASCADE,
    
    -- Assessment details
    assessment_type VARCHAR(50) NOT NULL, -- 'portfolio', 'position', 'strategy', 'market'
    assessment_name VARCHAR(255) NOT NULL,
    description TEXT,
    
    -- Risk metrics
    var_1d DECIMAL(10,4), -- Value at Risk 1 day
    var_1w DECIMAL(10,4), -- Value at Risk 1 week
    var_1m DECIMAL(10,4), -- Value at Risk 1 month
    cvar_1d DECIMAL(10,4), -- Conditional VaR 1 day
    max_drawdown DECIMAL(8,4),
    volatility DECIMAL(8,4),
    beta DECIMAL(8,4),
    correlation_spy DECIMAL(6,4),
    
    -- Risk scores (0-100)
    overall_risk_score DECIMAL(5,2) NOT NULL,
    market_risk_score DECIMAL(5,2),
    credit_risk_score DECIMAL(5,2),
    liquidity_risk_score DECIMAL(5,2),
    concentration_risk_score DECIMAL(5,2),
    
    -- Risk breakdown (JSON for detailed analysis)
    risk_breakdown JSONB DEFAULT '{}',
    recommendations JSONB DEFAULT '{}',
    
    -- Assessment period
    assessment_date DATE NOT NULL DEFAULT CURRENT_DATE,
    data_start_date DATE NOT NULL,
    data_end_date DATE NOT NULL,
    
    -- Status
    status VARCHAR(20) DEFAULT 'completed', -- 'pending', 'processing', 'completed', 'failed'
    
    -- Metadata
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    
    -- Constraints
    CONSTRAINT risk_assessments_assessment_type_check CHECK (assessment_type IN ('portfolio', 'position', 'strategy', 'market')),
    CONSTRAINT risk_assessments_overall_risk_score_check CHECK (overall_risk_score >= 0 AND overall_risk_score <= 100),
    CONSTRAINT risk_assessments_status_check CHECK (status IN ('pending', 'processing', 'completed', 'failed'))
);

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_risk_assessments_user_id ON risk_assessments(user_id);
CREATE INDEX IF NOT EXISTS idx_risk_assessments_portfolio_id ON risk_assessments(portfolio_id);
CREATE INDEX IF NOT EXISTS idx_risk_assessments_assessment_type ON risk_assessments(assessment_type);
CREATE INDEX IF NOT EXISTS idx_risk_assessments_assessment_date ON risk_assessments(assessment_date);
CREATE INDEX IF NOT EXISTS idx_risk_assessments_overall_risk_score ON risk_assessments(overall_risk_score);

-- Create updated_at trigger
CREATE TRIGGER update_risk_assessments_updated_at 
    BEFORE UPDATE ON risk_assessments 
    FOR EACH ROW 
    EXECUTE FUNCTION update_updated_at_column();
