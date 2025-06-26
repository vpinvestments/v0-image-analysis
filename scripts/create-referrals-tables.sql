-- Create referral tiers table
CREATE TABLE IF NOT EXISTS referral_tiers (
    id SERIAL PRIMARY KEY,
    name VARCHAR(50) NOT NULL UNIQUE,
    commission_rate DECIMAL(5,2) NOT NULL,
    min_referrals INTEGER NOT NULL DEFAULT 0,
    max_referrals INTEGER,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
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
    
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'users' AND column_name = 'referral_tier_id') THEN
        ALTER TABLE users ADD COLUMN referral_tier_id INTEGER REFERENCES referral_tiers(id) DEFAULT 1;
    END IF;
    
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'users' AND column_name = 'referred_by') THEN
        ALTER TABLE users ADD COLUMN referred_by VARCHAR(20);
    END IF;
END $$;

-- Insert default referral tiers
INSERT INTO referral_tiers (name, commission_rate, min_referrals, max_referrals) VALUES
    ('Basic', 10.00, 0, 10),
    ('Premium', 20.00, 11, 50),
    ('Elite', 30.00, 51, NULL)
ON CONFLICT DO NOTHING;

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_referrals_referrer_id ON referrals(referrer_id);
CREATE INDEX IF NOT EXISTS idx_referrals_referred_id ON referrals(referred_id);
CREATE INDEX IF NOT EXISTS idx_referrals_status ON referrals(status);
CREATE INDEX IF NOT EXISTS idx_referrals_created_at ON referrals(created_at);
CREATE INDEX IF NOT EXISTS idx_referral_payouts_referrer_id ON referral_payouts(referrer_id);
CREATE INDEX IF NOT EXISTS idx_referral_payouts_status ON referral_payouts(status);
CREATE INDEX IF NOT EXISTS idx_users_referral_code ON users(referral_code);

-- Function to generate referral code
CREATE OR REPLACE FUNCTION generate_referral_code(user_id UUID)
RETURNS VARCHAR(20) AS $$
BEGIN
    RETURN 'VP' || UPPER(SUBSTRING(user_id::text FROM 1 FOR 6));
END;
$$ LANGUAGE plpgsql;

-- Function to update user tier based on referral count
CREATE OR REPLACE FUNCTION update_user_tier(user_id UUID)
RETURNS VOID AS $$
DECLARE
    referral_count INTEGER;
    new_tier_id INTEGER;
BEGIN
    -- Count total referrals for user
    SELECT COUNT(*) INTO referral_count
    FROM referrals
    WHERE referrer_id = user_id;
    
    -- Determine new tier
    SELECT id INTO new_tier_id
    FROM referral_tiers
    WHERE referral_count >= min_referrals 
    AND (max_referrals IS NULL OR referral_count <= max_referrals)
    ORDER BY commission_rate DESC
    LIMIT 1;
    
    -- Update user tier
    UPDATE users 
    SET referral_tier_id = new_tier_id
    WHERE id = user_id;
END;
$$ LANGUAGE plpgsql;

-- Trigger to auto-generate referral code for new users
CREATE OR REPLACE FUNCTION auto_generate_referral_code()
RETURNS TRIGGER AS $$
BEGIN
    IF NEW.referral_code IS NULL THEN
        NEW.referral_code := generate_referral_code(NEW.id);
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger if it doesn't exist
DO $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_trigger WHERE tgname = 'trigger_auto_generate_referral_code') THEN
        CREATE TRIGGER trigger_auto_generate_referral_code
            BEFORE INSERT ON users
            FOR EACH ROW
            EXECUTE FUNCTION auto_generate_referral_code();
    END IF;
END $$;

-- Trigger to update tier when new referral is added
CREATE OR REPLACE FUNCTION update_tier_on_referral()
RETURNS TRIGGER AS $$
BEGIN
    PERFORM update_user_tier(NEW.referrer_id);
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger if it doesn't exist
DO $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_trigger WHERE tgname = 'trigger_update_tier_on_referral') THEN
        CREATE TRIGGER trigger_update_tier_on_referral
            AFTER INSERT ON referrals
            FOR EACH ROW
            EXECUTE FUNCTION update_tier_on_referral();
    END IF;
END $$;

-- Update existing users with referral codes if they don't have them
UPDATE users 
SET referral_code = generate_referral_code(id)
WHERE referral_code IS NULL;

-- Set default tier for users without one
UPDATE users 
SET referral_tier_id = 1
WHERE referral_tier_id IS NULL;
