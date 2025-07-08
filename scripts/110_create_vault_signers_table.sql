-- Create vault signers table
CREATE TABLE IF NOT EXISTS vault_signers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    vault_id UUID NOT NULL REFERENCES multisig_vaults(id) ON DELETE CASCADE,
    
    -- Signer details
    signer_address VARCHAR(255) NOT NULL,
    signer_name VARCHAR(255),
    signer_email VARCHAR(255),
    
    -- Permissions
    role VARCHAR(50) DEFAULT 'signer', -- 'owner', 'admin', 'signer', 'observer'
    can_propose BOOLEAN DEFAULT TRUE,
    can_execute BOOLEAN DEFAULT TRUE,
    can_revoke BOOLEAN DEFAULT FALSE,
    
    -- Status
    status VARCHAR(20) DEFAULT 'active', -- 'active', 'pending', 'revoked'
    added_by UUID REFERENCES users(id),
    
    -- Activity tracking
    last_signature_date TIMESTAMP WITH TIME ZONE,
    total_signatures INTEGER DEFAULT 0,
    
    -- Metadata
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    
    -- Constraints
    CONSTRAINT vault_signers_vault_signer_unique UNIQUE(vault_id, signer_address),
    CONSTRAINT vault_signers_role_check CHECK (role IN ('owner', 'admin', 'signer', 'observer')),
    CONSTRAINT vault_signers_status_check CHECK (status IN ('active', 'pending', 'revoked'))
);

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_vault_signers_vault_id ON vault_signers(vault_id);
CREATE INDEX IF NOT EXISTS idx_vault_signers_signer_address ON vault_signers(signer_address);
CREATE INDEX IF NOT EXISTS idx_vault_signers_status ON vault_signers(status);

-- Create updated_at trigger
CREATE TRIGGER update_vault_signers_updated_at 
    BEFORE UPDATE ON vault_signers 
    FOR EACH ROW 
    EXECUTE FUNCTION update_updated_at_column();
