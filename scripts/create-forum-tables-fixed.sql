-- Forum Database Schema (Fixed Version)

-- Drop existing tables if they exist (for clean setup)
DROP TABLE IF EXISTS forum_post_views CASCADE;
DROP TABLE IF EXISTS forum_reply_likes CASCADE;
DROP TABLE IF EXISTS forum_post_likes CASCADE;
DROP TABLE IF EXISTS forum_replies CASCADE;
DROP TABLE IF EXISTS forum_posts CASCADE;
DROP TABLE IF EXISTS forum_categories CASCADE;

-- Forum categories table
CREATE TABLE IF NOT EXISTS forum_categories (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(100) NOT NULL,
    description TEXT,
    icon VARCHAR(10),
    slug VARCHAR(100) UNIQUE NOT NULL,
    sort_order INTEGER DEFAULT 0,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Forum posts table
CREATE TABLE IF NOT EXISTS forum_posts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    category_id UUID REFERENCES forum_categories(id) ON DELETE SET NULL,
    title VARCHAR(255) NOT NULL,
    content TEXT NOT NULL,
    slug VARCHAR(255) UNIQUE,
    tags TEXT[],
    likes_count INTEGER DEFAULT 0,
    replies_count INTEGER DEFAULT 0,
    views_count INTEGER DEFAULT 0,
    is_pinned BOOLEAN DEFAULT false,
    is_locked BOOLEAN DEFAULT false,
    is_featured BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Forum replies table
CREATE TABLE IF NOT EXISTS forum_replies (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    post_id UUID REFERENCES forum_posts(id) ON DELETE CASCADE,
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    parent_id UUID REFERENCES forum_replies(id) ON DELETE CASCADE,
    content TEXT NOT NULL,
    likes_count INTEGER DEFAULT 0,
    is_solution BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Forum post likes table
CREATE TABLE IF NOT EXISTS forum_post_likes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    post_id UUID REFERENCES forum_posts(id) ON DELETE CASCADE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Add unique constraint only if it doesn't exist
DO $$ 
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint 
        WHERE conname = 'unique_user_post_like'
    ) THEN
        ALTER TABLE forum_post_likes 
        ADD CONSTRAINT unique_user_post_like UNIQUE(user_id, post_id);
    END IF;
END $$;

-- Forum reply likes table
CREATE TABLE IF NOT EXISTS forum_reply_likes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    reply_id UUID REFERENCES forum_replies(id) ON DELETE CASCADE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Add unique constraint only if it doesn't exist
DO $$ 
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint 
        WHERE conname = 'unique_user_reply_like'
    ) THEN
        ALTER TABLE forum_reply_likes 
        ADD CONSTRAINT unique_user_reply_like UNIQUE(user_id, reply_id);
    END IF;
END $$;

-- Forum post views table
CREATE TABLE IF NOT EXISTS forum_post_views (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    post_id UUID REFERENCES forum_posts(id) ON DELETE CASCADE,
    ip_address INET,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Add unique constraint only if it doesn't exist
DO $$ 
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint 
        WHERE conname = 'unique_user_post_view'
    ) THEN
        ALTER TABLE forum_post_views 
        ADD CONSTRAINT unique_user_post_view UNIQUE(user_id, post_id);
    END IF;
END $$;

-- Insert default forum categories (only if they don't exist)
INSERT INTO forum_categories (name, description, icon, slug, sort_order) 
SELECT * FROM (VALUES
    ('General Discussion', 'General crypto and investment discussions', '💬', 'general', 1),
    ('Trading Strategies', 'Share and discuss trading strategies', '📈', 'trading', 2),
    ('Market Analysis', 'Technical and fundamental analysis', '📊', 'analysis', 3),
    ('Crypto News', 'Latest cryptocurrency news and updates', '📰', 'news', 4),
    ('Platform Support', 'Get help with VP Investments platform', '🛠️', 'support', 5),
    ('DeFi & Yield Farming', 'Decentralized finance protocols and strategies', '🌾', 'defi', 6),
    ('Altcoins', 'Discussion about alternative cryptocurrencies', '🪙', 'altcoins', 7),
    ('Beginners Corner', 'Questions and guidance for new traders', '🎓', 'beginners', 8)
) AS v(name, description, icon, slug, sort_order)
WHERE NOT EXISTS (
    SELECT 1 FROM forum_categories WHERE slug = v.slug
);

-- Create indexes (only if they don't exist)
CREATE INDEX IF NOT EXISTS idx_forum_posts_user_id ON forum_posts(user_id);
CREATE INDEX IF NOT EXISTS idx_forum_posts_category_id ON forum_posts(category_id);
CREATE INDEX IF NOT EXISTS idx_forum_posts_created_at ON forum_posts(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_forum_posts_likes_count ON forum_posts(likes_count DESC);
CREATE INDEX IF NOT EXISTS idx_forum_posts_replies_count ON forum_posts(replies_count DESC);
CREATE INDEX IF NOT EXISTS idx_forum_posts_views_count ON forum_posts(views_count DESC);

-- Debug: Show what was created
SELECT 'Categories created:' as info, COUNT(*) as count FROM forum_categories;
