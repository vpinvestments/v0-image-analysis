-- Create multisig vaults table for Multisignature Vaults
CREATE TABLE IF NOT EXISTS multisig_vaults (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    
    -- Vault details
    name VARCHAR(255) NOT NULL,
    description TEXT,
    vault_address VARCHAR(255) UNIQUE NOT NULL,
    blockchain VARCHAR(50) NOT NULL, -- 'ethereum', 'bitcoin', 'polygon', 'bsc', etc.
    
    -- Multisig configuration
    required_signatures INTEGER NOT NULL,
    total_signers INTEGER NOT NULL,
    threshold_percentage DECIMAL(5,2), -- calculated from required/total
    
    -- Vault status
    status VARCHAR(20) DEFAULT 'active', -- 'active', 'paused', 'archived'
    is_deployed BOOLEAN DEFAULT FALSE,
    deployment_tx_hash VARCHAR(255),
    
    -- Security settings
    daily_limit DECIMAL(20,8) DEFAULT 0,
    daily_spent DECIMAL(20,8) DEFAULT 0,
    last_reset_date DATE DEFAULT CURRENT_DATE,
    
    -- Vault balance (updated periodically)
    total_balance_usd DECIMAL(15,2) DEFAULT 0,
    last_balance_update TIMESTAMP WITH TIME ZONE,
    
    -- Access control
    is_emergency_paused BOOLEAN DEFAULT FALSE,
    emergency_contact VARCHAR(255),
    
    -- Metadata
    tags TEXT[],
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    
    -- Constraints
    CONSTRAINT multisig_vaults_required_signatures_check CHECK (required_signatures > 0 AND required_signatures <= total_signers),
    CONSTRAINT multisig_vaults_total_signers_check CHECK (total_signers >= 2 AND total_signers <= 20),
    CONSTRAINT multisig_vaults_status_check CHECK (status IN ('active', 'paused', 'archived')),
    CONSTRAINT multisig_vaults_blockchain_check CHECK (blockchain IN ('ethereum', 'bitcoin', 'polygon', 'bsc', 'arbitrum', 'optimism'))
);

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_multisig_vaults_user_id ON multisig_vaults(user_id);
CREATE INDEX IF NOT EXISTS idx_multisig_vaults_vault_address ON multisig_vaults(vault_address);
CREATE INDEX IF NOT EXISTS idx_multisig_vaults_blockchain ON multisig_vaults(blockchain);
CREATE INDEX IF NOT EXISTS idx_multisig_vaults_status ON multisig_vaults(status);

-- Create updated_at trigger
CREATE TRIGGER update_multisig_vaults_updated_at 
    BEFORE UPDATE ON multisig_vaults 
    FOR EACH ROW 
    EXECUTE FUNCTION update_updated_at_column();
