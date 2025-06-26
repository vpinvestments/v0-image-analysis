-- Create referrals table
CREATE TABLE IF NOT EXISTS referrals (
    id SERIAL PRIMARY KEY,
    referrer_id VARCHAR(255) NOT NULL,
    referred_user_id VARCHAR(255) NOT NULL,
    referral_code VARCHAR(50) NOT NULL,
    status VARCHAR(20) DEFAULT 'pending',
    commission_rate DECIMAL(5,2) DEFAULT 10.00,
    total_commission DECIMAL(10,2) DEFAULT 0.00,
    pending_commission DECIMAL(10,2) DEFAULT 0.00,
    paid_commission DECIMAL(10,2) DEFAULT 0.00,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create commissions table
CREATE TABLE IF NOT EXISTS commissions (
    id SERIAL PRIMARY KEY,
    referral_id INTEGER NOT NULL,
    amount DECIMAL(10,2) NOT NULL,
    type VARCHAR(50) NOT NULL, -- 'subscription', 'trading_fee', 'deposit'
    status VARCHAR(20) DEFAULT 'pending', -- 'pending', 'paid', 'cancelled'
    transaction_id VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    paid_at TIMESTAMP,
    FOREIGN KEY (referral_id) REFERENCES referrals(id) ON DELETE CASCADE
);

-- Create referral_tiers table
CREATE TABLE IF NOT EXISTS referral_tiers (
    id SERIAL PRIMARY KEY,
    tier_name VARCHAR(50) NOT NULL,
    min_referrals INTEGER NOT NULL,
    max_referrals INTEGER,
    commission_rate DECIMAL(5,2) NOT NULL,
    bonus_rate DECIMAL(5,2) DEFAULT 0.00,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert default referral tiers
INSERT INTO referral_tiers (tier_name, min_referrals, max_referrals, commission_rate) VALUES
('Basic', 0, 10, 10.00),
('Premium', 11, 50, 20.00),
('Elite', 51, NULL, 30.00)
ON CONFLICT DO NOTHING;

-- Create user referral codes table
CREATE TABLE IF NOT EXISTS user_referral_codes (
    id SERIAL PRIMARY KEY,
    user_id VARCHAR(255) UNIQUE NOT NULL,
    referral_code VARCHAR(50) UNIQUE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create referral transactions table
CREATE TABLE IF NOT EXISTS referral_transactions (
    id SERIAL PRIMARY KEY,
    referral_id INTEGER REFERENCES referrals(id),
    transaction_type VARCHAR(50) NOT NULL, -- 'subscription', 'trading_fee', 'deposit'
    amount DECIMAL(10,2) NOT NULL,
    commission_amount DECIMAL(10,2) NOT NULL,
    status VARCHAR(20) DEFAULT 'pending',
    processed_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create function to generate referral code
CREATE OR REPLACE FUNCTION generate_referral_code()
RETURNS TRIGGER AS $$
BEGIN
    IF NEW.referral_code IS NULL THEN
        NEW.referral_code := 'VP' || NEW.id;
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger to auto-generate referral code
DROP TRIGGER IF EXISTS trigger_generate_referral_code ON users;
CREATE TRIGGER trigger_generate_referral_code
    BEFORE INSERT OR UPDATE ON users
    FOR EACH ROW
    EXECUTE FUNCTION generate_referral_code();

-- Update existing users with referral codes
UPDATE users SET referral_code = 'VP' || id WHERE referral_code IS NULL;

-- Create function to calculate commission
CREATE OR REPLACE FUNCTION calculate_commission(
    referral_id_param INTEGER,
    transaction_amount DECIMAL,
    commission_type VARCHAR
) RETURNS DECIMAL AS $$
DECLARE
    referrer_id INTEGER;
    referral_count INTEGER;
    commission_rate DECIMAL;
    commission_amount DECIMAL;
BEGIN
    -- Get referrer ID
    SELECT referrer_user_id INTO referrer_id
    FROM referrals WHERE id = referral_id_param;
    
    -- Count total referrals for this referrer
    SELECT COUNT(*) INTO referral_count
    FROM referrals WHERE referrer_user_id = referrer_id;
    
    -- Determine commission rate based on tier
    SELECT rt.commission_rate INTO commission_rate
    FROM referral_tiers rt
    WHERE referral_count >= rt.min_referrals
    AND (rt.max_referrals IS NULL OR referral_count <= rt.max_referrals)
    ORDER BY rt.min_referrals DESC
    LIMIT 1;
    
    -- Calculate commission amount
    commission_amount := transaction_amount * (commission_rate / 100);
    
    RETURN commission_amount;
END;
$$ LANGUAGE plpgsql;

-- Create function to process referral commission
CREATE OR REPLACE FUNCTION process_referral_commission(
    referred_user_id_param INTEGER,
    transaction_amount DECIMAL,
    commission_type VARCHAR
) RETURNS VOID AS $$
DECLARE
    referral_record RECORD;
    commission_amount DECIMAL;
BEGIN
    -- Find the referral record
    SELECT * INTO referral_record
    FROM referrals
    WHERE referred_user_id = referred_user_id_param
    AND status = 'pending';
    
    IF FOUND THEN
        -- Calculate commission
        commission_amount := calculate_commission(
            referral_record.id,
            transaction_amount,
            commission_type
        );
        
        -- Insert commission record
        INSERT INTO commissions (
            referral_id,
            amount,
            type,
            status
        ) VALUES (
            referral_record.id,
            commission_amount,
            commission_type,
            'pending'
        );
    END IF;
END;
$$ LANGUAGE plpgsql;

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_referrals_referrer_id ON referrals(referrer_id);
CREATE INDEX IF NOT EXISTS idx_referrals_referred_user_id ON referrals(referred_user_id);
CREATE INDEX IF NOT EXISTS idx_referrals_code ON referrals(referral_code);
CREATE INDEX IF NOT EXISTS idx_user_referral_codes_user_id ON user_referral_codes(user_id);
CREATE INDEX IF NOT EXISTS idx_user_referral_codes_code ON user_referral_codes(referral_code);

-- Create trigger to update referral stats
CREATE OR REPLACE FUNCTION update_referral_stats()
RETURNS TRIGGER AS $$
BEGIN
  -- Update commission based on tier
  UPDATE referrals 
  SET commission_rate = (
    SELECT commission_rate 
    FROM referral_tiers 
    WHERE min_referrals <= (
      SELECT COUNT(*) 
      FROM referrals 
      WHERE referrer_id = NEW.referrer_id AND status = 'active'
    )
    AND (max_referrals IS NULL OR max_referrals >= (
      SELECT COUNT(*) 
      FROM referrals 
      WHERE referrer_id = NEW.referrer_id AND status = 'active'
    ))
    ORDER BY min_referrals DESC 
    LIMIT 1
  )
  WHERE referrer_id = NEW.referrer_id;
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger
DROP TRIGGER IF EXISTS trigger_update_referral_stats ON referrals;
CREATE TRIGGER trigger_update_referral_stats
  AFTER INSERT OR UPDATE ON referrals
  FOR EACH ROW
  EXECUTE FUNCTION update_referral_stats();

-- Add updated_at trigger for referrals
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS update_referrals_updated_at ON referrals;
CREATE TRIGGER update_referrals_updated_at
    BEFORE UPDATE ON referrals
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();
