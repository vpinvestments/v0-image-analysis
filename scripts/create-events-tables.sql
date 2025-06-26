-- Create events table
CREATE TABLE IF NOT EXISTS events (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  type VARCHAR(50) NOT NULL CHECK (type IN ('webinar', 'workshop', 'conference', 'meetup', 'ama')),
  status VARCHAR(50) NOT NULL DEFAULT 'upcoming' CHECK (status IN ('upcoming', 'live', 'ended')),
  date_event DATE NOT NULL,
  time_event TIME NOT NULL,
  duration VARCHAR(50) NOT NULL,
  timezone VARCHAR(50) NOT NULL DEFAULT 'UTC',
  attendees INTEGER DEFAULT 0,
  max_attendees INTEGER NOT NULL,
  price DECIMAL(10,2) DEFAULT 0,
  speaker_name VARCHAR(255) NOT NULL,
  speaker_avatar VARCHAR(500),
  speaker_title VARCHAR(255) NOT NULL,
  speaker_company VARCHAR(255) NOT NULL,
  speaker_bio TEXT,
  topics TEXT[] DEFAULT '{}',
  level VARCHAR(50) NOT NULL CHECK (level IN ('Beginner', 'Intermediate', 'Advanced', 'All Levels')),
  language VARCHAR(50) NOT NULL DEFAULT 'English',
  category VARCHAR(100) NOT NULL,
  recording_available BOOLEAN DEFAULT false,
  recording_url VARCHAR(500),
  recording_views INTEGER DEFAULT 0,
  materials_slides VARCHAR(500),
  materials_resources TEXT[],
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  created_by VARCHAR(255) NOT NULL
);

-- Create event registrations table
CREATE TABLE IF NOT EXISTS event_registrations (
  id SERIAL PRIMARY KEY,
  event_id INTEGER REFERENCES events(id) ON DELETE CASCADE,
  user_id VARCHAR(255),
  email VARCHAR(255) NOT NULL,
  name VARCHAR(255) NOT NULL,
  registered_at TIMESTAMP DEFAULT NOW(),
  attended BOOLEAN DEFAULT false,
  UNIQUE(event_id, email)
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_events_status ON events(status);
CREATE INDEX IF NOT EXISTS idx_events_date ON events(date_event);
CREATE INDEX IF NOT EXISTS idx_events_category ON events(category);
CREATE INDEX IF NOT EXISTS idx_event_registrations_event_id ON event_registrations(event_id);
CREATE INDEX IF NOT EXISTS idx_event_registrations_user_id ON event_registrations(user_id);
