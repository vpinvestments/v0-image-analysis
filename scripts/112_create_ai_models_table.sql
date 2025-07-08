-- Create AI models table for tracking ML models used across tools
CREATE TABLE IF NOT EXISTS ai_models (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    
    -- Model details
    name VARCHAR(255) NOT NULL,
    description TEXT,
    model_type VARCHAR(50) NOT NULL, -- 'classification', 'regression', 'time_series', 'nlp', 'reinforcement'
    use_case VARCHAR(100) NOT NULL, -- 'price_prediction', 'signal_generation', 'risk_assessment', 'sentiment_analysis'
    
    -- Model metadata
    version VARCHAR(50) NOT NULL,
    framework VARCHAR(50), -- 'tensorflow', 'pytorch', 'scikit-learn', 'xgboost'
    algorithm VARCHAR(100), -- 'lstm', 'transformer', 'random_forest', 'svm', etc.
    
    -- Performance metrics
    accuracy DECIMAL(6,4),
    precision_score DECIMAL(6,4),
    recall DECIMAL(6,4),
    f1_score DECIMAL(6,4),
    mse DECIMAL(12,6), -- Mean Squared Error for regression
    mae DECIMAL(12,6), -- Mean Absolute Error
    
    -- Training information
    training_start_date TIMESTAMP WITH TIME ZONE,
    training_end_date TIMESTAMP WITH TIME ZONE,
    training_data_size INTEGER,
    validation_data_size INTEGER,
    test_data_size INTEGER,
    
    -- Model configuration
    hyperparameters JSONB DEFAULT '{}',
    feature_columns TEXT[],
    target_column VARCHAR(100),
    
    -- Deployment information
    status VARCHAR(20) DEFAULT 'training', -- 'training', 'testing', 'deployed', 'deprecated'
    deployment_date TIMESTAMP WITH TIME ZONE,
    api_endpoint VARCHAR(255),
    
    -- Usage tracking
    prediction_count INTEGER DEFAULT 0,
    last_used TIMESTAMP WITH TIME ZONE,
    
    -- Metadata
    created_by UUID REFERENCES users(id),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    
    -- Constraints
    CONSTRAINT ai_models_model_type_check CHECK (model_type IN ('classification', 'regression', 'time_series', 'nlp', 'reinforcement')),
    CONSTRAINT ai_models_status_check CHECK (status IN ('training', 'testing', 'deployed', 'deprecated'))
);

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_ai_models_model_type ON ai_models(model_type);
CREATE INDEX IF NOT EXISTS idx_ai_models_use_case ON ai_models(use_case);
CREATE INDEX IF NOT EXISTS idx_ai_models_status ON ai_models(status);
CREATE INDEX IF NOT EXISTS idx_ai_models_created_by ON ai_models(created_by);

-- Create updated_at trigger
CREATE TRIGGER update_ai_models_updated_at 
    BEFORE UPDATE ON ai_models 
    FOR EACH ROW 
    EXECUTE FUNCTION update_updated_at_column();
