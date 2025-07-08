-- Add test forum data (Fixed Version)

-- Add test forum data using existing users
DO $$
DECLARE
    test_user_id UUID;
    general_cat_id UUID;
    trading_cat_id UUID;
    analysis_cat_id UUID;
BEGIN
    -- Get any existing user ID (preferably admin or test user)
    SELECT id INTO test_user_id FROM users 
    WHERE email IN ('admin@vpinvestments.com', 'test@example.com') 
    OR is_admin = true 
    LIMIT 1;
    
    -- If no admin/test user, get any user
    IF test_user_id IS NULL THEN
        SELECT id INTO test_user_id FROM users LIMIT 1;
    END IF;
    
    -- Get category IDs
    SELECT id INTO general_cat_id FROM forum_categories WHERE slug = 'general';
    SELECT id INTO trading_cat_id FROM forum_categories WHERE slug = 'trading';
    SELECT id INTO analysis_cat_id FROM forum_categories WHERE slug = 'analysis';
    
    -- Only proceed if we have a user and categories
    IF test_user_id IS NOT NULL AND general_cat_id IS NOT NULL THEN
        -- Insert test posts (only if they don't exist)
        INSERT INTO forum_posts (user_id, category_id, title, content, slug, tags, is_pinned, likes_count, replies_count, views_count) 
        SELECT * FROM (VALUES
            (
                test_user_id,
                general_cat_id,
                'Welcome to VP Investments Community!',
                'Welcome to our community forums! This is where traders and investors come together to share knowledge and insights.

Here are some community guidelines:
• Be respectful to all members
• Share valuable insights and analysis
• Help newcomers learn
• Keep discussions on-topic
• No spam or promotional content

Let''s build an amazing trading community together!',
                'welcome-to-vp-investments-community',
                ARRAY['welcome', 'community', 'guidelines'],
                true,
                12,
                5,
                156
            ),
            (
                test_user_id,
                analysis_cat_id,
                'Bitcoin Analysis: Key Support Levels to Watch',
                'Looking at Bitcoin''s current price action, I''ve identified several key support and resistance levels that could be crucial for the next move.

**Key Levels:**
• Support: $42,000 - $42,500
• Resistance: $45,000 - $45,500
• Major resistance: $48,000

**Technical Indicators:**
• RSI showing oversold conditions
• MACD showing potential bullish divergence
• Volume profile suggests accumulation

What are your thoughts on these levels? Are you seeing similar patterns?',
                'bitcoin-analysis-key-support-levels',
                ARRAY['bitcoin', 'analysis', 'support', 'resistance'],
                false,
                8,
                3,
                89
            ),
            (
                test_user_id,
                trading_cat_id,
                'My DCA Strategy Results After 6 Months',
                'I wanted to share my Dollar Cost Averaging results after consistently investing for 6 months.

**Strategy:**
• $200 weekly into BTC/ETH (70/30 split)
• Every Monday, regardless of price
• No emotional trading

**Results:**
• Total invested: $5,200
• Current value: $5,890
• Return: +13.3%

**Key Learnings:**
1. Consistency beats timing
2. Volatility becomes your friend
3. Patience is essential

Anyone else using DCA? What''s been your experience?',
                'dca-strategy-results-6-months',
                ARRAY['dca', 'strategy', 'results', 'bitcoin', 'ethereum'],
                false,
                15,
                7,
                234
            )
        ) AS v(user_id, category_id, title, content, slug, tags, is_pinned, likes_count, replies_count, views_count)
        WHERE NOT EXISTS (
            SELECT 1 FROM forum_posts WHERE slug = v.slug
        );
        
        RAISE NOTICE 'Test forum data inserted successfully with user ID: %', test_user_id;
    ELSE
        RAISE NOTICE 'Could not insert test data - User ID: %, General Category ID: %', test_user_id, general_cat_id;
    END IF;
END $$;

-- Show what we have
SELECT 'Forum Categories:' as type, COUNT(*) as count FROM forum_categories;
SELECT 'Forum Posts:' as type, COUNT(*) as count FROM forum_posts;
SELECT 'Available Users:' as type, COUNT(*) as count FROM users;
