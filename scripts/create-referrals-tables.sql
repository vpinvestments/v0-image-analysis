-- Create referral tiers table
CREATE TABLE IF NOT EXISTS referral_tiers (
    id SERIAL PRIMARY KEY,
    name VARCHAR(50) NOT NULL UNIQUE,
    commission_rate DECIMAL(5,2) NOT NULL,
    min_referrals INTEGER NOT NULL DEFAULT 0,
    max_referrals INTEGER,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create referrals table
CREATE TABLE IF NOT EXISTS referrals (
    id SERIAL PRIMARY KEY,
    referrer_id VARCHAR(255) NOT NULL,
    referred_id VARCHAR(255) NOT NULL,
    tier_id INTEGER REFERENCES referral_tiers(id),
    commission_amount DECIMAL(10,2) NOT NULL DEFAULT 0,
    status VARCHAR(20) NOT NULL DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(referrer_id, referred_id)
);

-- Create referral payouts table
CREATE TABLE IF NOT EXISTS referral_payouts (
    id SERIAL PRIMARY KEY,
    referrer_id VARCHAR(255) NOT NULL,
    amount DECIMAL(10,2) NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'pending',
    payment_method VARCHAR(50),
    transaction_id VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Add referral_code column to users table if it doesn't exist
DO $$ 
BEGIN
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'users' AND column_name = 'referral_code') THEN
        ALTER TABLE users ADD COLUMN referral_code VARCHAR(20) UNIQUE;
    END IF;
END $$;

-- Insert default referral tiers
INSERT INTO referral_tiers (name, commission_rate, min_referrals, max_referrals) VALUES
    ('Basic', 10.00, 0, 10),
    ('Premium', 20.00, 11, 50),
    ('Elite', 30.00, 51, NULL)
ON CONFLICT (name) DO UPDATE SET
    commission_rate = EXCLUDED.commission_rate,
    min_referrals = EXCLUDED.min_referrals,
    max_referrals = EXCLUDED.max_referrals;

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_referrals_referrer_id ON referrals(referrer_id);
CREATE INDEX IF NOT EXISTS idx_referrals_referred_id ON referrals(referred_id);
CREATE INDEX IF NOT EXISTS idx_referrals_status ON referrals(status);
CREATE INDEX IF NOT EXISTS idx_referrals_created_at ON referrals(created_at);
CREATE INDEX IF NOT EXISTS idx_referral_payouts_referrer_id ON referral_payouts(referrer_id);
CREATE INDEX IF NOT EXISTS idx_referral_payouts_status ON referral_payouts(status);

-- Update existing users with referral codes if they don't have one
UPDATE users 
SET referral_code = 'VP' || id 
WHERE referral_code IS NULL;

-- Create trigger to automatically generate referral codes for new users
CREATE OR REPLACE FUNCTION generate_referral_code()
RETURNS TRIGGER AS $$
BEGIN
    IF NEW.referral_code IS NULL THEN
        NEW.referral_code := 'VP' || NEW.id;
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trigger_generate_referral_code ON users;
CREATE TRIGGER trigger_generate_referral_code
    BEFORE INSERT ON users
    FOR EACH ROW
    EXECUTE FUNCTION generate_referral_code();

-- Create function to update referral tiers based on referral count
CREATE OR REPLACE FUNCTION update_referral_tier(user_id VARCHAR(255))
RETURNS VOID AS $$
DECLARE
    referral_count INTEGER;
    new_tier_id INTEGER;
BEGIN
    -- Count user's referrals
    SELECT COUNT(*) INTO referral_count
    FROM referrals
    WHERE referrer_id = user_id AND status = 'approved';
    
    -- Determine appropriate tier
    SELECT id INTO new_tier_id
    FROM referral_tiers
    WHERE referral_count >= min_referrals 
    AND (max_referrals IS NULL OR referral_count <= max_referrals)
    ORDER BY commission_rate DESC
    LIMIT 1;
    
    -- Update all user's referrals with new tier
    UPDATE referrals
    SET tier_id = new_tier_id
    WHERE referrer_id = user_id;
END;
$$ LANGUAGE plpgsql;

-- Create trigger to automatically update tiers when referrals are approved
CREATE OR REPLACE FUNCTION trigger_update_referral_tier()
RETURNS TRIGGER AS $$
BEGIN
    IF NEW.status = 'approved' AND OLD.status != 'approved' THEN
        PERFORM update_referral_tier(NEW.referrer_id);
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trigger_referral_tier_update ON referrals;
CREATE TRIGGER trigger_referral_tier_update
    AFTER UPDATE ON referrals
    FOR EACH ROW
    EXECUTE FUNCTION trigger_update_referral_tier();
