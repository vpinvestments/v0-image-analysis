-- Insert test forum posts

-- Get user IDs for test data
DO $$
DECLARE
    admin_user_id UUID;
    test_user_id UUID;
    general_category_id UUID;
    trading_category_id UUID;
    analysis_category_id UUID;
BEGIN
    -- Get user IDs
    SELECT id INTO admin_user_id FROM users WHERE email = 'admin@vpinvestments.com' LIMIT 1;
    SELECT id INTO test_user_id FROM users WHERE email = 'test@example.com' LIMIT 1;
    
    -- Get category IDs
    SELECT id INTO general_category_id FROM forum_categories WHERE slug = 'general' LIMIT 1;
    SELECT id INTO trading_category_id FROM forum_categories WHERE slug = 'trading' LIMIT 1;
    SELECT id INTO analysis_category_id FROM forum_categories WHERE slug = 'analysis' LIMIT 1;

    -- Insert test posts
    INSERT INTO forum_posts (user_id, category_id, title, content, slug, tags, is_pinned, likes_count, replies_count, views_count) VALUES
    (
        admin_user_id,
        general_category_id,
        'Welcome to VP Investments Community Forums!',
        'Welcome to our new community forums! This is a place where traders, investors, and crypto enthusiasts can come together to share knowledge, discuss strategies, and help each other succeed in the world of cryptocurrency investing.

Here are some guidelines to get you started:

1. **Be Respectful**: Treat all members with respect and courtesy
2. **Stay On Topic**: Keep discussions relevant to the category
3. **Share Knowledge**: Help others by sharing your experiences and insights
4. **No Spam**: Avoid promotional content and spam
5. **Use Search**: Check if your question has already been answered

We''re excited to build this community together. Happy trading!',
        'welcome-to-vp-investments-community-forums',
        ARRAY['welcome', 'community', 'guidelines'],
        true,
        15,
        8,
        234
    ),
    (
        test_user_id,
        analysis_category_id,
        'Bitcoin Technical Analysis: Bullish Pennant Formation',
        'I''ve been analyzing Bitcoin''s price action over the past few weeks and I''ve spotted what appears to be a bullish pennant formation on the 4-hour chart.

**Key Observations:**
- Strong upward move followed by consolidation
- Volume declining during consolidation phase
- Support and resistance lines converging
- RSI showing healthy pullback from overbought levels

**Price Targets:**
- Immediate resistance: $45,000
- Next target: $48,500
- Stop loss: $41,200

The pattern suggests we could see a breakout to the upside within the next 7-10 days. Volume confirmation will be crucial for validation.

What are your thoughts on this setup? Anyone else seeing similar patterns?',
        'bitcoin-technical-analysis-bullish-pennant-formation',
        ARRAY['bitcoin', 'technical-analysis', 'bullish', 'pennant'],
        false,
        23,
        12,
        456
    ),
    (
        admin_user_id,
        trading_category_id,
        'DCA Strategy Results: 6 Month Update',
        'I wanted to share my Dollar Cost Averaging (DCA) results after 6 months of consistent investing in Bitcoin and Ethereum.

**Strategy Details:**
- $500 weekly investment split 70/30 BTC/ETH
- Purchases made every Monday regardless of price
- No emotional trading or timing attempts
- Total invested: $13,000

**Results:**
- Portfolio value: $14,750
- Total return: +13.46%
- Bitcoin allocation: 68% (+15.2%)
- Ethereum allocation: 32% (+10.8%)

**Key Learnings:**
1. Consistency beats timing
2. Volatility becomes your friend
3. Emotional discipline is crucial
4. Small amounts add up over time

The strategy has performed well even through market volatility. Planning to continue for at least another 6 months.

Anyone else using DCA? What''s been your experience?',
        'dca-strategy-results-6-month-update',
        ARRAY['dca', 'strategy', 'bitcoin', 'ethereum', 'results'],
        false,
        34,
        18,
        789
    );

    -- Insert some test replies
    INSERT INTO forum_replies (post_id, user_id, content, likes_count) 
    SELECT 
        fp.id,
        CASE WHEN random() > 0.5 THEN admin_user_id ELSE test_user_id END,
        CASE 
            WHEN fp.slug = 'welcome-to-vp-investments-community-forums' THEN 'Thanks for creating this community! Looking forward to learning from everyone here.'
            WHEN fp.slug = 'bitcoin-technical-analysis-bullish-pennant-formation' THEN 'Great analysis! I''m seeing similar patterns on the daily chart as well. The volume profile looks very promising.'
            WHEN fp.slug = 'dca-strategy-results-6-month-update' THEN 'Impressive results! I''ve been doing DCA for 2 years now and it''s been the most stress-free investment strategy I''ve used.'
        END,
        floor(random() * 10 + 1)::integer
    FROM forum_posts fp
    WHERE fp.slug IN ('welcome-to-vp-investments-community-forums', 'bitcoin-technical-analysis-bullish-pennant-formation', 'dca-strategy-results-6-month-update');

    -- Add some likes to posts
    INSERT INTO forum_post_likes (user_id, post_id)
    SELECT 
        CASE WHEN random() > 0.5 THEN admin_user_id ELSE test_user_id END,
        fp.id
    FROM forum_posts fp
    WHERE random() > 0.3; -- Randomly like about 70% of posts

END $$;
