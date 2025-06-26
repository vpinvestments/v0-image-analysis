-- Insert sample social traders with realistic data
INSERT INTO social_traders (
  display_name, bio, badge, verified, platform, total_return, monthly_return, yearly_return,
  win_rate, max_drawdown, sharpe_ratio, total_trades, avg_hold_time_hours, risk_score,
  followers_count, copiers_count, allow_copying, min_copy_amount, max_copy_amount, copy_fee_percentage
) VALUES 
-- Elite Traders
('CryptoKing_BTC', 'Professional crypto trader with 8+ years experience. Specializing in Bitcoin and major altcoins with focus on risk management.', 'Elite Trader', true, 'binance', 247.85, 18.2, 156.3, 82.5, -12.8, 2.8, 1247, 72, 8, 15420, 2847, true, 500, 50000, 2.5),
('TechAnalyst_Pro', 'Technical analysis expert using advanced charting patterns and indicators. Consistent performer in bull and bear markets.', 'Pro Trader', true, 'tradingview', 189.42, 14.7, 124.8, 78.3, -15.2, 2.4, 892, 96, 7, 12380, 1923, true, 300, 25000, 2.0),
('DeFi_Master', 'DeFi protocol specialist with deep understanding of yield farming and liquidity mining strategies.', 'DeFi Expert', true, 'vp_investments', 156.73, 12.4, 98.6, 74.8, -18.5, 2.1, 634, 120, 6, 8940, 1456, true, 250, 20000, 1.8),
('ScalpingGuru', 'High-frequency scalping expert with exceptional win rate. Focus on major pairs during high volatility periods.', 'Scalping Master', true, 'binance', 298.67, 22.1, 187.4, 89.2, -8.4, 3.2, 2156, 4, 9, 18750, 3421, true, 1000, 75000, 3.0),
('SwingTrader_Elite', 'Swing trading specialist combining fundamental and technical analysis for medium-term positions.', 'Elite Trader', true, 'tradingview', 134.29, 10.8, 89.7, 71.6, -22.1, 1.9, 567, 168, 5, 7650, 1234, true, 200, 15000, 1.5),

-- Advanced Traders  
('CryptoWave_Rider', 'Elliott Wave theory specialist with focus on major cryptocurrency cycles and market psychology.', 'Wave Expert', true, 'tradingview', 112.45, 9.2, 76.8, 68.4, -25.3, 1.7, 423, 144, 6, 5890, 987, true, 150, 12000, 1.2),
('AI_TradingBot', 'Algorithmic trading using machine learning models for pattern recognition and automated execution.', 'AI Specialist', true, 'vp_investments', 167.83, 13.6, 108.9, 76.9, -16.7, 2.3, 789, 24, 7, 9340, 1567, true, 400, 30000, 2.2),
('Options_Strategist', 'Cryptocurrency options and derivatives expert with focus on volatility trading and hedging strategies.', 'Options Pro', true, 'binance', 143.67, 11.5, 94.2, 73.2, -19.8, 2.0, 512, 96, 6, 6780, 1123, true, 300, 18000, 1.8),
('Momentum_Hunter', 'Momentum trading specialist identifying breakouts and trend continuations across multiple timeframes.', 'Momentum Expert', true, 'tradingview', 98.34, 8.1, 67.5, 65.7, -28.4, 1.5, 345, 72, 5, 4560, 789, true, 100, 10000, 1.0),
('Risk_Manager', 'Conservative trader with exceptional risk management skills. Focus on capital preservation and steady growth.', 'Risk Expert', true, 'vp_investments', 67.89, 5.6, 45.3, 82.1, -9.2, 2.6, 234, 240, 3, 3450, 567, true, 50, 8000, 0.8),

-- Intermediate Traders
('Altcoin_Explorer', 'Altcoin research specialist discovering undervalued gems before they trend. High risk, high reward approach.', 'Gem Hunter', false, 'binance', 234.56, 19.5, 145.7, 58.3, -35.6, 1.8, 678, 48, 8, 2890, 456, true, 200, 15000, 2.5),
('Pattern_Trader', 'Chart pattern recognition expert using classical technical analysis for entry and exit timing.', 'Pattern Pro', false, 'tradingview', 89.23, 7.4, 61.8, 69.5, -24.7, 1.6, 289, 120, 5, 2340, 378, true, 100, 8000, 1.5),
('News_Trader', 'Fundamental analysis and news-based trading. Quick reaction to market-moving events and announcements.', 'News Expert', false, 'vp_investments', 76.45, 6.3, 52.1, 64.8, -27.3, 1.4, 198, 36, 6, 1890, 234, true, 150, 6000, 1.8),
('Hodl_Strategy', 'Long-term investment strategy with selective buying during market downturns. Patient capital appreciation.', 'HODL Master', false, 'binance', 45.67, 3.8, 31.2, 78.9, -15.4, 2.1, 89, 720, 2, 1560, 189, true, 50, 5000, 0.5),
('Arbitrage_Pro', 'Cross-exchange arbitrage opportunities and statistical arbitrage between correlated assets.', 'Arbitrage Expert', false, 'vp_investments', 34.89, 2.9, 23.8, 85.6, -6.7, 2.9, 156, 12, 4, 1230, 145, true, 500, 20000, 2.0);

-- Insert trader portfolios
INSERT INTO trader_portfolios (trader_id, asset_symbol, asset_name, percentage, current_value, color) 
SELECT 
  st.id,
  unnest(ARRAY['BTC', 'ETH', 'SOL', 'Others']) as asset_symbol,
  unnest(ARRAY['Bitcoin', 'Ethereum', 'Solana', 'Other Assets']) as asset_name,
  unnest(ARRAY[45, 30, 15, 10]) as percentage,
  unnest(ARRAY[45000, 30000, 15000, 10000]) as current_value,
  unnest(ARRAY['#F7931A', '#627EEA', '#9945FF', '#6B7280']) as color
FROM social_traders st WHERE st.display_name = 'CryptoKing_BTC';

INSERT INTO trader_portfolios (trader_id, asset_symbol, asset_name, percentage, current_value, color) 
SELECT 
  st.id,
  unnest(ARRAY['ETH', 'BTC', 'AVAX', 'LINK', 'Others']) as asset_symbol,
  unnest(ARRAY['Ethereum', 'Bitcoin', 'Avalanche', 'Chainlink', 'Other Assets']) as asset_name,
  unnest(ARRAY[35, 25, 20, 10, 10]) as percentage,
  unnest(ARRAY[35000, 25000, 20000, 10000, 10000]) as current_value,
  unnest(ARRAY['#627EEA', '#F7931A', '#E84142', '#375BD2', '#6B7280']) as color
FROM social_traders st WHERE st.display_name = 'TechAnalyst_Pro';

-- Insert recent trades for top traders
INSERT INTO trader_trades (trader_id, asset_symbol, trade_type, quantity, entry_price, exit_price, return_percentage, profit_loss, status, opened_at, closed_at)
SELECT 
  st.id,
  'BTC',
  'long',
  0.5,
  42000.00,
  45500.00,
  8.33,
  1750.00,
  'closed',
  NOW() - INTERVAL '2 hours',
  NOW() - INTERVAL '30 minutes'
FROM social_traders st WHERE st.display_name = 'CryptoKing_BTC';

INSERT INTO trader_trades (trader_id, asset_symbol, trade_type, quantity, entry_price, return_percentage, status, opened_at)
SELECT 
  st.id,
  'ETH',
  'long',
  10.0,
  2800.00,
  NULL,
  'open',
  NOW() - INTERVAL '4 hours'
FROM social_traders st WHERE st.display_name = 'TechAnalyst_Pro';

-- Insert trader strategies
INSERT INTO trader_strategies (trader_id, strategy_name, description, risk_level, time_horizon, asset_classes, indicators_used, is_primary)
SELECT 
  st.id,
  'Bitcoin Momentum Strategy',
  'Focus on Bitcoin price momentum using RSI, MACD, and volume analysis for entry/exit timing',
  'high',
  'short',
  ARRAY['Cryptocurrency', 'Bitcoin'],
  ARRAY['RSI', 'MACD', 'Volume', 'Support/Resistance'],
  true
FROM social_traders st WHERE st.display_name = 'CryptoKing_BTC';

INSERT INTO trader_strategies (trader_id, strategy_name, description, risk_level, time_horizon, asset_classes, indicators_used, is_primary)
SELECT 
  st.id,
  'Multi-Asset Technical Analysis',
  'Diversified approach using technical indicators across major cryptocurrencies',
  'medium',
  'medium',
  ARRAY['Cryptocurrency', 'DeFi', 'Layer 1'],
  ARRAY['Moving Averages', 'Bollinger Bands', 'Fibonacci', 'Chart Patterns'],
  true
FROM social_traders st WHERE st.display_name = 'TechAnalyst_Pro';

-- Update trader performance metrics based on recent activity
UPDATE social_traders SET 
  last_active_at = NOW() - INTERVAL '1 hour',
  updated_at = NOW()
WHERE display_name IN ('CryptoKing_BTC', 'TechAnalyst_Pro', 'DeFi_Master');
