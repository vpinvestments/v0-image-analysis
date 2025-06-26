-- Create events table
CREATE TABLE IF NOT EXISTS events (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  type VARCHAR(50) NOT NULL DEFAULT 'webinar',
  status VARCHAR(20) NOT NULL DEFAULT 'upcoming',
  start_date TIMESTAMP NOT NULL,
  end_date TIMESTAMP,
  timezone VARCHAR(50) DEFAULT 'UTC',
  location VARCHAR(255),
  is_online BOOLEAN DEFAULT true,
  max_attendees INTEGER,
  attendees_count INTEGER DEFAULT 0,
  registration_required BOOLEAN DEFAULT true,
  registration_deadline TIMESTAMP,
  price DECIMAL(10,2) DEFAULT 0.00,
  currency VARCHAR(3) DEFAULT 'USD',
  speaker_name VARCHAR(255),
  speaker_bio TEXT,
  speaker_avatar VARCHAR(500),
  topics TEXT[], -- Array of topics
  skill_level VARCHAR(20) DEFAULT 'beginner',
  recording_url VARCHAR(500),
  materials_url VARCHAR(500),
  meeting_url VARCHAR(500),
  meeting_password VARCHAR(100),
  image_url VARCHAR(500),
  tags TEXT[],
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  created_by VARCHAR(255) -- Remove foreign key constraint for now
);

-- Create event registrations table
CREATE TABLE IF NOT EXISTS event_registrations (
  id SERIAL PRIMARY KEY,
  event_id INTEGER REFERENCES events(id) ON DELETE CASCADE,
  user_id VARCHAR(255), -- Match user ID type but no foreign key constraint
  email VARCHAR(255),
  name VARCHAR(255),
  registration_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  attended BOOLEAN DEFAULT false,
  feedback_rating INTEGER CHECK (feedback_rating >= 1 AND feedback_rating <= 5),
  feedback_comment TEXT,
  UNIQUE(event_id, user_id)
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_events_status ON events(status);
CREATE INDEX IF NOT EXISTS idx_events_start_date ON events(start_date);
CREATE INDEX IF NOT EXISTS idx_events_type ON events(type);
CREATE INDEX IF NOT EXISTS idx_event_registrations_user_id ON event_registrations(user_id);
CREATE INDEX IF NOT EXISTS idx_event_registrations_event_id ON event_registrations(event_id);

-- Insert sample events
INSERT INTO events (
  title, description, type, status, start_date, end_date, 
  max_attendees, speaker_name, speaker_bio, topics, skill_level
) VALUES 
(
  'Crypto Trading Fundamentals',
  'Learn the basics of cryptocurrency trading, including technical analysis, risk management, and market psychology.',
  'webinar',
  'upcoming',
  CURRENT_TIMESTAMP + INTERVAL '7 days',
  CURRENT_TIMESTAMP + INTERVAL '7 days' + INTERVAL '2 hours',
  100,
  'John Smith',
  'Professional crypto trader with 8+ years of experience in traditional and digital asset markets.',
  ARRAY['Trading', 'Technical Analysis', 'Risk Management'],
  'beginner'
),
(
  'Advanced DeFi Strategies',
  'Deep dive into decentralized finance protocols, yield farming, and liquidity provision strategies.',
  'workshop',
  'upcoming',
  CURRENT_TIMESTAMP + INTERVAL '14 days',
  CURRENT_TIMESTAMP + INTERVAL '14 days' + INTERVAL '3 hours',
  50,
  'Sarah Johnson',
  'DeFi researcher and protocol advisor with expertise in yield optimization and smart contract security.',
  ARRAY['DeFi', 'Yield Farming', 'Smart Contracts'],
  'advanced'
),
(
  'Market Analysis Q&A',
  'Weekly market analysis session with Q&A. Discuss current market trends and get your questions answered.',
  'ama',
  'upcoming',
  CURRENT_TIMESTAMP + INTERVAL '3 days',
  CURRENT_TIMESTAMP + INTERVAL '3 days' + INTERVAL '1 hour',
  200,
  'VP Investments Team',
  'Our team of market analysts and trading experts.',
  ARRAY['Market Analysis', 'Q&A', 'Trading'],
  'intermediate'
);

-- Update the trigger for updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_events_updated_at BEFORE UPDATE ON events
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
