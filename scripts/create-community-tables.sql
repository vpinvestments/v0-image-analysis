-- Community Hub Database Schema

-- Community posts table
CREATE TABLE IF NOT EXISTS community_posts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    title VARCHAR(255),
    content TEXT NOT NULL,
    category VARCHAR(50) DEFAULT 'general',
    post_type VARCHAR(20) DEFAULT 'post' CHECK (post_type IN ('post', 'trade', 'analysis', 'question')),
    tags TEXT[],
    likes_count INTEGER DEFAULT 0,
    comments_count INTEGER DEFAULT 0,
    views_count INTEGER DEFAULT 0,
    is_pinned BOOLEAN DEFAULT false,
    is_featured BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Community comments table
CREATE TABLE IF NOT EXISTS community_comments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    post_id UUID REFERENCES community_posts(id) ON DELETE CASCADE,
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    parent_id UUID REFERENCES community_comments(id) ON DELETE CASCADE,
    content TEXT NOT NULL,
    likes_count INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Community likes table
CREATE TABLE IF NOT EXISTS community_likes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    post_id UUID REFERENCES community_posts(id) ON DELETE CASCADE,
    comment_id UUID REFERENCES community_comments(id) ON DELETE CASCADE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    CONSTRAINT unique_user_post_like UNIQUE(user_id, post_id),
    CONSTRAINT unique_user_comment_like UNIQUE(user_id, comment_id),
    CONSTRAINT like_target_check CHECK (
        (post_id IS NOT NULL AND comment_id IS NULL) OR 
        (post_id IS NULL AND comment_id IS NOT NULL)
    )
);

-- User follows table
CREATE TABLE IF NOT EXISTS community_follows (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    follower_id UUID REFERENCES users(id) ON DELETE CASCADE,
    following_id UUID REFERENCES users(id) ON DELETE CASCADE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    CONSTRAINT unique_follow UNIQUE(follower_id, following_id),
    CONSTRAINT no_self_follow CHECK (follower_id != following_id)
);

-- Community badges table
CREATE TABLE IF NOT EXISTS community_badges (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(100) NOT NULL,
    description TEXT,
    icon VARCHAR(50),
    color VARCHAR(20),
    requirements JSONB,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- User badges junction table
CREATE TABLE IF NOT EXISTS user_badges (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    badge_id UUID REFERENCES community_badges(id) ON DELETE CASCADE,
    earned_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    CONSTRAINT unique_user_badge UNIQUE(user_id, badge_id)
);

-- Community competitions table
CREATE TABLE IF NOT EXISTS community_competitions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title VARCHAR(255) NOT NULL,
    description TEXT,
    rules TEXT,
    start_date TIMESTAMP WITH TIME ZONE,
    end_date TIMESTAMP WITH TIME ZONE,
    prize_pool DECIMAL(15,2),
    entry_fee DECIMAL(15,2) DEFAULT 0,
    max_participants INTEGER,
    current_participants INTEGER DEFAULT 0,
    status VARCHAR(20) DEFAULT 'upcoming' CHECK (status IN ('upcoming', 'active', 'ended', 'cancelled')),
    competition_type VARCHAR(30) DEFAULT 'trading' CHECK (competition_type IN ('trading', 'prediction', 'portfolio', 'knowledge')),
    created_by UUID REFERENCES users(id),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Competition participants table
CREATE TABLE IF NOT EXISTS competition_participants (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    competition_id UUID REFERENCES community_competitions(id) ON DELETE CASCADE,
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    entry_date TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    current_score DECIMAL(15,4) DEFAULT 0,
    final_rank INTEGER,
    prize_amount DECIMAL(15,2),
    CONSTRAINT unique_competition_participant UNIQUE(competition_id, user_id)
);

-- Community events table
CREATE TABLE IF NOT EXISTS community_events (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title VARCHAR(255) NOT NULL,
    description TEXT,
    event_type VARCHAR(30) DEFAULT 'webinar' CHECK (event_type IN ('webinar', 'workshop', 'ama', 'meetup', 'conference')),
    start_time TIMESTAMP WITH TIME ZONE,
    end_time TIMESTAMP WITH TIME ZONE,
    timezone VARCHAR(50),
    meeting_url VARCHAR(500),
    max_attendees INTEGER,
    current_attendees INTEGER DEFAULT 0,
    is_free BOOLEAN DEFAULT true,
    price DECIMAL(10,2),
    status VARCHAR(20) DEFAULT 'scheduled' CHECK (status IN ('scheduled', 'live', 'ended', 'cancelled')),
    host_id UUID REFERENCES users(id),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Event attendees table
CREATE TABLE IF NOT EXISTS event_attendees (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    event_id UUID REFERENCES community_events(id) ON DELETE CASCADE,
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    registered_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    attended BOOLEAN DEFAULT false,
    CONSTRAINT unique_event_attendee UNIQUE(event_id, user_id)
);

-- Insert default badges
INSERT INTO community_badges (name, description, icon, color, requirements) VALUES
('New Member', 'Welcome to the community!', 'UserPlus', 'blue', '{"posts": 0, "days": 0}'),
('Active Contributor', 'Posted 10+ times', 'MessageSquare', 'green', '{"posts": 10}'),
('Popular Trader', 'Received 100+ likes on trading posts', 'TrendingUp', 'yellow', '{"likes": 100, "category": "trading"}'),
('Expert Analyst', 'Highly rated analysis posts', 'BarChart', 'purple', '{"rating": 4.5, "category": "analysis"}'),
('Community Helper', 'Helped 50+ members', 'Heart', 'pink', '{"helpful_comments": 50}'),
('Competition Winner', 'Won a trading competition', 'Trophy', 'gold', '{"competition_wins": 1}'),
('Veteran Member', 'Member for 1+ year', 'Award', 'orange', '{"days": 365}')
ON CONFLICT DO NOTHING;

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_community_posts_user_id ON community_posts(user_id);
CREATE INDEX IF NOT EXISTS idx_community_posts_category ON community_posts(category);
CREATE INDEX IF NOT EXISTS idx_community_posts_created_at ON community_posts(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_community_comments_post_id ON community_comments(post_id);
CREATE INDEX IF NOT EXISTS idx_community_comments_user_id ON community_comments(user_id);
CREATE INDEX IF NOT EXISTS idx_community_likes_user_id ON community_likes(user_id);
CREATE INDEX IF NOT EXISTS idx_community_likes_post_id ON community_likes(post_id);
CREATE INDEX IF NOT EXISTS idx_community_follows_follower_id ON community_follows(follower_id);
CREATE INDEX IF NOT EXISTS idx_community_follows_following_id ON community_follows(following_id);

-- Insert sample community data
INSERT INTO community_posts (user_id, title, content, category, post_type, tags) 
SELECT 
    u.id,
    CASE 
        WHEN random() < 0.3 THEN 'Bitcoin Analysis: ' || (ARRAY['Bullish Breakout Expected', 'Support Level Analysis', 'Technical Indicators Review'])[floor(random() * 3 + 1)]
        WHEN random() < 0.6 THEN 'Trading Strategy: ' || (ARRAY['DCA Method Results', 'Risk Management Tips', 'Portfolio Diversification'])[floor(random() * 3 + 1)]
        ELSE 'Market Update: ' || (ARRAY['Weekly Crypto Roundup', 'Altcoin Season Incoming?', 'Regulatory News Impact'])[floor(random() * 3 + 1)]
    END,
    CASE 
        WHEN random() < 0.3 THEN 'Just completed my analysis on Bitcoin''s current price action. The 4-hour chart shows a clear ascending triangle pattern with strong volume confirmation. Key resistance at $45,000 needs to be broken for the next leg up. What are your thoughts on this setup?'
        WHEN random() < 0.6 THEN 'Sharing my latest trading results using the DCA strategy over the past 3 months. Managed to achieve a 15.7% return with significantly reduced volatility. The key is consistent execution and proper position sizing. Happy to answer any questions!'
        ELSE 'Weekly market update: Crypto markets showing resilience despite macro headwinds. Bitcoin holding above key support levels while altcoins are showing relative strength. Keep an eye on the upcoming Fed meeting for potential market catalysts.'
    END,
    (ARRAY['trading', 'analysis', 'general', 'education'])[floor(random() * 4 + 1)],
    (ARRAY['post', 'trade', 'analysis'])[floor(random() * 3 + 1)],
    CASE 
        WHEN random() < 0.3 THEN ARRAY['bitcoin', 'technical-analysis', 'trading']
        WHEN random() < 0.6 THEN ARRAY['strategy', 'dca', 'portfolio']
        ELSE ARRAY['market-update', 'crypto', 'news']
    END
FROM users u 
WHERE u.email != 'admin@vpinvestments.com' 
LIMIT 15;

-- Update post engagement metrics
UPDATE community_posts SET 
    likes_count = floor(random() * 50 + 5),
    comments_count = floor(random() * 20 + 1),
    views_count = floor(random() * 200 + 50);
