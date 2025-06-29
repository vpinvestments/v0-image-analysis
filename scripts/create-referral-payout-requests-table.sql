-- Create referral_payout_requests table
CREATE TABLE IF NOT EXISTS referral_payout_requests (
    id SERIAL PRIMARY KEY,
    user_id TEXT NOT NULL,
    amount DECIMAL(10,2) NOT NULL,
    status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'paid', 'rejected')),
    payment_method VARCHAR(50),
    payment_details TEXT,
    notes TEXT,
    created_at TIMESTAMP DEFAULT NOW(),
    processed_at TIMESTAMP,
    processed_by TEXT
);

-- Create referral_earnings table
CREATE TABLE IF NOT EXISTS referral_earnings (
    id SERIAL PRIMARY KEY,
    referrer_id TEXT NOT NULL,
    referred_user_id TEXT NOT NULL,
    amount DECIMAL(10,2) NOT NULL,
    status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'paid')),
    transaction_type VARCHAR(50) DEFAULT 'commission',
    created_at TIMESTAMP DEFAULT NOW(),
    confirmed_at TIMESTAMP
);

-- Add referral columns to users table if they don't exist
DO $$ 
BEGIN
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'users' AND column_name = 'referral_code') THEN
        ALTER TABLE users ADD COLUMN referral_code TEXT;
    END IF;
    
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'users' AND column_name = 'referred_by') THEN
        ALTER TABLE users ADD COLUMN referred_by TEXT;
    END IF;
END $$;

-- Generate referral codes for existing users
UPDATE users 
SET referral_code = UPPER(SUBSTRING(MD5(id || email), 1, 8))
WHERE referral_code IS NULL;

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_referral_payout_requests_user_id ON referral_payout_requests(user_id);
CREATE INDEX IF NOT EXISTS idx_referral_payout_requests_status ON referral_payout_requests(status);
CREATE INDEX IF NOT EXISTS idx_referral_earnings_referrer_id ON referral_earnings(referrer_id);
CREATE INDEX IF NOT EXISTS idx_referral_earnings_referred_user_id ON referral_earnings(referred_user_id);
CREATE INDEX IF NOT EXISTS idx_users_referral_code ON users(referral_code);
CREATE INDEX IF NOT EXISTS idx_users_referred_by ON users(referred_by);

-- Insert sample referral data for testing
INSERT INTO referral_earnings (referrer_id, referred_user_id, amount, status, confirmed_at)
SELECT 
    u1.id as referrer_id,
    u2.id as referred_user_id,
    ROUND((RANDOM() * 50 + 10)::numeric, 2) as amount,
    'confirmed' as status,
    NOW() - (RANDOM() * INTERVAL '30 days') as confirmed_at
FROM users u1
CROSS JOIN users u2
WHERE u1.id != u2.id
AND RANDOM() < 0.3
LIMIT 20
ON CONFLICT DO NOTHING;

-- Set up some referral relationships
UPDATE users 
SET referred_by = (
    SELECT id FROM users u2 
    WHERE u2.id != users.id 
    AND RANDOM() < 0.5 
    LIMIT 1
)
WHERE RANDOM() < 0.4;

-- Insert sample payout requests
INSERT INTO referral_payout_requests (user_id, amount, status, created_at)
SELECT 
    id as user_id,
    ROUND((RANDOM() * 200 + 50)::numeric, 2) as amount,
    CASE 
        WHEN RANDOM() < 0.3 THEN 'pending'
        WHEN RANDOM() < 0.6 THEN 'approved'
        WHEN RANDOM() < 0.8 THEN 'paid'
        ELSE 'rejected'
    END as status,
    NOW() - (RANDOM() * INTERVAL '60 days') as created_at
FROM users
WHERE RANDOM() < 0.5
LIMIT 10
ON CONFLICT DO NOTHING;

-- Update processed_at for non-pending requests
UPDATE referral_payout_requests 
SET processed_at = created_at + (RANDOM() * INTERVAL '7 days')
WHERE status != 'pending';
