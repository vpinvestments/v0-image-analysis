-- Insert sample traders from different platforms
INSERT INTO social_traders (
    display_name, bio, badge, verified, platform, avatar_url,
    total_return, monthly_return, yearly_return, win_rate, max_drawdown, sharpe_ratio,
    total_trades, avg_hold_time_hours, risk_score, followers_count, copiers_count,
    min_copy_amount, max_copy_amount, copy_fee_percentage
) VALUES 
-- Binance Traders
('CryptoKing_BTC', 'Professional Bitcoin trader with 5+ years experience. Specializing in swing trading and technical analysis.', 'Elite Trader', true, 'binance', '/placeholder.svg?height=60&width=60',
 127.5, 12.3, 89.7, 78.5, -8.2, 2.1, 234, 77, 6, 2847, 456, 500, 50000, 2.0),

('AltcoinMaster', 'DeFi specialist focusing on emerging altcoins and yield farming strategies.', 'Pro Trader', true, 'binance', '/placeholder.svg?height=60&width=60',
 89.7, 8.9, 67.3, 72.1, -12.5, 1.8, 189, 137, 7, 1923, 312, 250, 25000, 2.5),

('ScalpingPro', 'High-frequency scalping expert with algorithmic trading strategies.', 'Champion', true, 'binance', '/placeholder.svg?height=60&width=60',
 156.3, 15.6, 112.8, 81.2, -6.8, 2.4, 345, 51, 8, 3456, 678, 1000, 100000, 3.0),

('HODLStrategy', 'Long-term investor focusing on fundamentally strong projects.', 'Expert', true, 'binance', '/placeholder.svg?height=60&width=60',
 67.8, 6.8, 45.2, 69.4, -15.3, 1.5, 156, 199, 5, 1567, 234, 100, 10000, 1.5),

('DeFiYieldFarmer', 'Yield farming and liquidity mining specialist with focus on sustainable returns.', 'Pro Trader', true, 'binance', '/placeholder.svg?height=60&width=60',
 94.2, 9.4, 71.8, 74.6, -11.2, 1.9, 167, 168, 6, 2134, 387, 300, 30000, 2.2),

-- TradingView Traders
('TechnicalAnalyst', 'Chart pattern expert using advanced technical indicators and market structure analysis.', 'Elite Trader', true, 'tradingview', '/placeholder.svg?height=60&width=60',
 143.7, 14.4, 98.5, 79.8, -7.5, 2.3, 278, 89, 7, 3789, 567, 750, 75000, 2.8),

('SwingTradeGuru', 'Swing trading specialist with focus on momentum and trend following strategies.', 'Champion', true, 'tradingview', '/placeholder.svg?height=60&width=60',
 118.9, 11.9, 84.3, 76.2, -9.8, 2.0, 203, 112, 6, 2456, 423, 400, 40000, 2.3),

('CryptoAnalyzer', 'Fundamental and technical analysis expert covering major cryptocurrencies.', 'Expert', true, 'tradingview', '/placeholder.svg?height=60&width=60',
 76.4, 7.6, 52.1, 71.3, -13.7, 1.7, 134, 156, 5, 1789, 267, 200, 20000, 2.0),

('MarketMaker', 'Professional market maker with deep understanding of order flow and liquidity.', 'Pro Trader', true, 'tradingview', '/placeholder.svg?height=60&width=60',
 102.6, 10.3, 78.9, 75.4, -10.1, 1.8, 198, 134, 7, 2678, 445, 500, 50000, 2.7),

-- VP Investments Traders
('VPEliteTrader', 'VP Investments top performer specializing in multi-asset portfolio management.', 'VP Elite', true, 'vp_investments', '/placeholder.svg?height=60&width=60',
 189.3, 18.9, 134.7, 83.6, -5.2, 2.7, 412, 67, 8, 4567, 789, 1000, 150000, 3.5),

('QuantitativeEdge', 'Quantitative trading strategies using advanced mathematical models.', 'VP Pro', true, 'vp_investments', '/placeholder.svg?height=60&width=60',
 134.8, 13.5, 96.2, 77.9, -8.9, 2.2, 289, 98, 7, 3234, 534, 800, 80000, 3.0),

('RiskManager', 'Conservative approach with focus on capital preservation and steady growth.', 'VP Expert', true, 'vp_investments', '/placeholder.svg?height=60&width=60',
 58.7, 5.9, 41.3, 68.7, -16.4, 1.4, 123, 234, 4, 1456, 198, 150, 15000, 1.8),

('GlobalMacro', 'Macro economic analysis driving cryptocurrency investment decisions.', 'VP Analyst', true, 'vp_investments', '/placeholder.svg?height=60&width=60',
 87.3, 8.7, 63.4, 73.1, -12.8, 1.6, 167, 178, 6, 2123, 356, 400, 40000, 2.4),

('InstitutionalFlow', 'Following institutional money flows and whale movements in crypto markets.', 'VP Tracker', true, 'vp_investments', '/placeholder.svg?height=60&width=60',
 112.4, 11.2, 81.7, 76.8, -9.3, 1.9, 234, 145, 6, 2789, 467, 600, 60000, 2.6),

('NewbieTrader', 'Learning the ropes with small positions and conservative strategies.', 'Beginner', false, 'vp_investments', '/placeholder.svg?height=60&width=60',
 23.4, 2.3, 16.8, 62.3, -18.7, 0.9, 67, 289, 3, 234, 12, 50, 5000, 1.0);

-- Insert portfolio data for each trader
INSERT INTO trader_portfolios (trader_id, asset_symbol, asset_name, percentage, color) 
SELECT 
    st.id,
    unnest(ARRAY['BTC', 'ETH', 'SOL', 'Others']),
    unnest(ARRAY['Bitcoin', 'Ethereum', 'Solana', 'Other Assets']),
    unnest(ARRAY[35.0, 25.0, 20.0, 20.0]),
    unnest(ARRAY['#F7931A', '#627EEA', '#9945FF', '#6B7280'])
FROM social_traders st WHERE st.display_name = 'CryptoKing_BTC';

INSERT INTO trader_portfolios (trader_id, asset_symbol, asset_name, percentage, color) 
SELECT 
    st.id,
    unnest(ARRAY['ETH', 'BTC', 'AVAX', 'Others']),
    unnest(ARRAY['Ethereum', 'Bitcoin', 'Avalanche', 'Other Assets']),
    unnest(ARRAY[40.0, 30.0, 15.0, 15.0]),
    unnest(ARRAY['#627EEA', '#F7931A', '#E84142', '#6B7280'])
FROM social_traders st WHERE st.display_name = 'AltcoinMaster';

INSERT INTO trader_portfolios (trader_id, asset_symbol, asset_name, percentage, color) 
SELECT 
    st.id,
    unnest(ARRAY['BTC', 'ETH', 'ADA', 'Others']),
    unnest(ARRAY['Bitcoin', 'Ethereum', 'Cardano', 'Other Assets']),
    unnest(ARRAY[50.0, 30.0, 10.0, 10.0]),
    unnest(ARRAY['#F7931A', '#627EEA', '#0033AD', '#6B7280'])
FROM social_traders st WHERE st.display_name = 'ScalpingPro';

INSERT INTO trader_portfolios (trader_id, asset_symbol, asset_name, percentage, color) 
SELECT 
    st.id,
    unnest(ARRAY['ETH', 'DOT', 'LINK', 'Others']),
    unnest(ARRAY['Ethereum', 'Polkadot', 'Chainlink', 'Other Assets']),
    unnest(ARRAY[35.0, 25.0, 20.0, 20.0]),
    unnest(ARRAY['#627EEA', '#E6007A', '#375BD2', '#6B7280'])
FROM social_traders st WHERE st.display_name = 'HODLStrategy';

-- Add more portfolio data for other traders
INSERT INTO trader_portfolios (trader_id, asset_symbol, asset_name, percentage, color) 
SELECT 
    st.id,
    unnest(ARRAY['BTC', 'ETH', 'MATIC', 'UNI']),
    unnest(ARRAY['Bitcoin', 'Ethereum', 'Polygon', 'Uniswap']),
    unnest(ARRAY[30.0, 35.0, 20.0, 15.0]),
    unnest(ARRAY['#F7931A', '#627EEA', '#8247E5', '#FF007A'])
FROM social_traders st WHERE st.display_name = 'DeFiYieldFarmer';

-- Insert recent trades for traders
INSERT INTO trader_trades (trader_id, asset_symbol, trade_type, return_percentage, opened_at, status)
SELECT 
    st.id,
    unnest(ARRAY['BTC', 'ETH', 'SOL']),
    unnest(ARRAY['buy', 'sell', 'buy']),
    unnest(ARRAY[8.5, 12.3, -2.1]),
    unnest(ARRAY[NOW() - INTERVAL '2 hours', NOW() - INTERVAL '1 day', NOW() - INTERVAL '2 days']),
    unnest(ARRAY['closed', 'closed', 'closed'])
FROM social_traders st WHERE st.display_name = 'CryptoKing_BTC';

INSERT INTO trader_trades (trader_id, asset_symbol, trade_type, return_percentage, opened_at, status)
SELECT 
    st.id,
    unnest(ARRAY['ETH', 'AVAX', 'BTC']),
    unnest(ARRAY['buy', 'sell', 'buy']),
    unnest(ARRAY[15.2, 7.8, 3.4]),
    unnest(ARRAY[NOW() - INTERVAL '4 hours', NOW() - INTERVAL '1 day', NOW() - INTERVAL '3 days']),
    unnest(ARRAY['closed', 'closed', 'closed'])
FROM social_traders st WHERE st.display_name = 'AltcoinMaster';

INSERT INTO trader_trades (trader_id, asset_symbol, trade_type, return_percentage, opened_at, status)
SELECT 
    st.id,
    unnest(ARRAY['BTC', 'ETH', 'ADA']),
    unnest(ARRAY['sell', 'buy', 'sell']),
    unnest(ARRAY[18.7, 9.2, 22.1]),
    unnest(ARRAY[NOW() - INTERVAL '1 hour', NOW() - INTERVAL '6 hours', NOW() - INTERVAL '1 day']),
    unnest(ARRAY['closed', 'closed', 'closed'])
FROM social_traders st WHERE st.display_name = 'ScalpingPro';

-- Add strategies for traders
INSERT INTO trader_strategies (trader_id, strategy_name, description, risk_level, is_primary)
SELECT 
    st.id,
    'Technical Analysis + Momentum',
    'Combines technical indicators with momentum analysis for optimal entry and exit points',
    6,
    true
FROM social_traders st WHERE st.display_name = 'CryptoKing_BTC';

INSERT INTO trader_strategies (trader_id, strategy_name, description, risk_level, is_primary)
SELECT 
    st.id,
    'DeFi + Fundamental Analysis',
    'Deep fundamental research combined with DeFi yield opportunities',
    7,
    true
FROM social_traders st WHERE st.display_name = 'AltcoinMaster';

INSERT INTO trader_strategies (trader_id, strategy_name, description, risk_level, is_primary)
SELECT 
    st.id,
    'Scalping + Algorithmic',
    'High-frequency scalping with algorithmic execution',
    8,
    true
FROM social_traders st WHERE st.display_name = 'ScalpingPro';
