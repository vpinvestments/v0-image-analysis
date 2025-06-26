-- Drop existing tables if they exist (in correct order to avoid foreign key issues)
DROP TABLE IF EXISTS competition_trades CASCADE;
DROP TABLE IF EXISTS competition_participants CASCADE;
DROP TABLE IF EXISTS competitions CASCADE;

-- Create competitions table
CREATE TABLE competitions (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    status VARCHAR(20) DEFAULT 'upcoming' CHECK (status IN ('active', 'upcoming', 'ended')),
    start_date TIMESTAMP NOT NULL,
    end_date TIMESTAMP NOT NULL,
    participants INTEGER DEFAULT 0,
    max_participants INTEGER NOT NULL,
    prize_pool DECIMAL(15,2) NOT NULL,
    entry_fee DECIMAL(10,2) NOT NULL,
    duration VARCHAR(50),
    category VARCHAR(100),
    difficulty VARCHAR(20) CHECK (difficulty IN ('Beginner', 'Intermediate', 'Advanced')),
    rules JSONB,
    prizes JSONB,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create competition participants table
CREATE TABLE competition_participants (
    id SERIAL PRIMARY KEY,
    competition_id INTEGER REFERENCES competitions(id) ON DELETE CASCADE,
    user_id INTEGER NOT NULL,
    username VARCHAR(100) NOT NULL,
    avatar VARCHAR(255),
    badge VARCHAR(100),
    joined_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    current_return DECIMAL(10,4) DEFAULT 0,
    total_trades INTEGER DEFAULT 0,
    win_rate DECIMAL(5,2) DEFAULT 0,
    rank INTEGER,
    UNIQUE(competition_id, user_id)
);

-- Create competition trades table
CREATE TABLE competition_trades (
    id SERIAL PRIMARY KEY,
    competition_id INTEGER REFERENCES competitions(id) ON DELETE CASCADE,
    participant_id INTEGER REFERENCES competition_participants(id) ON DELETE CASCADE,
    symbol VARCHAR(20) NOT NULL,
    side VARCHAR(10) NOT NULL CHECK (side IN ('buy', 'sell')),
    quantity DECIMAL(20,8) NOT NULL,
    price DECIMAL(20,8) NOT NULL,
    value DECIMAL(20,2) NOT NULL,
    profit_loss DECIMAL(20,2),
    executed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for better performance
CREATE INDEX idx_competitions_status ON competitions(status);
CREATE INDEX idx_competitions_start_date ON competitions(start_date);
CREATE INDEX idx_competition_participants_competition_id ON competition_participants(competition_id);
CREATE INDEX idx_competition_participants_rank ON competition_participants(rank);
CREATE INDEX idx_competition_trades_competition_id ON competition_trades(competition_id);

-- Insert sample competitions
INSERT INTO competitions (
    title, description, status, start_date, end_date, participants, max_participants, 
    prize_pool, entry_fee, duration, category, difficulty, rules, prizes
) VALUES 
(
    'Monthly Trading Championship',
    'Compete with the best traders for the monthly championship title and substantial prizes.',
    'active',
    '2024-01-01 00:00:00',
    '2024-01-31 23:59:59',
    234,
    500,
    50000.00,
    100.00,
    '30 days',
    'General Trading',
    'Advanced',
    '["Minimum 10 trades required", "Maximum position size: 20% of portfolio", "No leverage above 3x allowed", "Must maintain minimum $1000 balance"]',
    '[{"position": "1st", "reward": "$25,000", "percentage": 50}, {"position": "2nd", "reward": "$15,000", "percentage": 30}, {"position": "3rd", "reward": "$7,500", "percentage": 15}, {"position": "4th-10th", "reward": "$2,500", "percentage": 5}]'
),
(
    'DeFi Yield Challenge',
    'Maximize your yields in the DeFi ecosystem while managing risk effectively.',
    'active',
    '2024-01-15 00:00:00',
    '2024-02-15 23:59:59',
    156,
    300,
    25000.00,
    50.00,
    '31 days',
    'DeFi',
    'Intermediate',
    '["DeFi protocols only", "Minimum 5 different protocols", "Risk assessment required", "Weekly reporting mandatory"]',
    '[{"position": "1st", "reward": "$12,500", "percentage": 50}, {"position": "2nd", "reward": "$7,500", "percentage": 30}, {"position": "3rd", "reward": "$3,750", "percentage": 15}, {"position": "4th-10th", "reward": "$1,250", "percentage": 5}]'
),
(
    'Beginners Trading Cup',
    'Perfect competition for new traders to learn and compete in a safe environment.',
    'upcoming',
    '2024-02-01 00:00:00',
    '2024-02-14 23:59:59',
    0,
    200,
    10000.00,
    25.00,
    '14 days',
    'Education',
    'Beginner',
    '["New traders only (< 6 months experience)", "Educational resources provided", "Mentorship available", "Risk limits enforced"]',
    '[{"position": "1st", "reward": "$5,000", "percentage": 50}, {"position": "2nd", "reward": "$3,000", "percentage": 30}, {"position": "3rd", "reward": "$1,500", "percentage": 15}, {"position": "4th-10th", "reward": "$500", "percentage": 5}]'
),
(
    'Scalping Masters Tournament',
    'High-frequency trading competition for experienced scalpers.',
    'ended',
    '2023-12-01 00:00:00',
    '2023-12-31 23:59:59',
    89,
    100,
    30000.00,
    200.00,
    '31 days',
    'Scalping',
    'Advanced',
    '["Minimum 100 trades", "Maximum hold time: 4 hours", "High-frequency strategies only", "Advanced traders only"]',
    '[{"position": "1st", "reward": "$15,000", "percentage": 50}, {"position": "2nd", "reward": "$9,000", "percentage": 30}, {"position": "3rd", "reward": "$4,500", "percentage": 15}, {"position": "4th-10th", "reward": "$1,500", "percentage": 5}]'
),
(
    'Crypto Futures Championship',
    'Test your skills in the volatile world of cryptocurrency futures trading.',
    'active',
    '2024-01-20 00:00:00',
    '2024-02-20 23:59:59',
    78,
    150,
    35000.00,
    150.00,
    '31 days',
    'Futures',
    'Advanced',
    '["Futures contracts only", "Maximum leverage: 10x", "Minimum 20 trades", "Risk management required"]',
    '[{"position": "1st", "reward": "$17,500", "percentage": 50}, {"position": "2nd", "reward": "$10,500", "percentage": 30}, {"position": "3rd", "reward": "$5,250", "percentage": 15}, {"position": "4th-10th", "reward": "$1,750", "percentage": 5}]'
);

-- Insert sample participants for active competitions
INSERT INTO competition_participants (
    competition_id, user_id, username, avatar, badge, current_return, total_trades, win_rate, rank
) VALUES 
-- Monthly Trading Championship participants
(1, 1, 'Mike Rodriguez', '/placeholder.svg?height=40&width=40', 'Champion', 28.7, 45, 82.2, 1),
(1, 2, 'Alex Chen', '/placeholder.svg?height=40&width=40', 'Elite', 24.3, 38, 78.9, 2),
(1, 3, 'Sarah Johnson', '/placeholder.svg?height=40&width=40', 'Pro', 21.8, 52, 75.0, 3),
(1, 4, 'David Kim', '/placeholder.svg?height=40&width=40', 'Expert', 19.5, 41, 73.2, 4),
(1, 5, 'Emma Wilson', '/placeholder.svg?height=40&width=40', 'Analyst', 18.2, 36, 69.4, 5),

-- DeFi Yield Challenge participants
(2, 6, 'Emma Wilson', '/placeholder.svg?height=40&width=40', 'DeFi Expert', 18.5, 23, 87.0, 1),
(2, 7, 'James Park', '/placeholder.svg?height=40&width=40', 'Analyst', 16.2, 19, 84.2, 2),
(2, 8, 'Lisa Zhang', '/placeholder.svg?height=40&width=40', 'Yield Hunter', 14.8, 25, 80.0, 3),

-- Crypto Futures Championship participants
(5, 9, 'Thunder_Trader', '/placeholder.svg?height=40&width=40', 'Futures King', 32.1, 67, 71.6, 1),
(5, 10, 'Leverage_Master', '/placeholder.svg?height=40&width=40', 'Risk Taker', 28.9, 54, 68.5, 2),

-- Scalping Masters Tournament (ended) participants
(4, 11, 'Lightning_Trader', '/placeholder.svg?height=40&width=40', 'Scalping King', 45.6, 234, 68.4, 1),
(4, 12, 'Speed_Demon', '/placeholder.svg?height=40&width=40', 'Pro Scalper', 38.9, 198, 71.2, 2);
