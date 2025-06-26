-- Fix the trader_trades table to make quantity nullable
ALTER TABLE trader_trades ALTER COLUMN quantity DROP NOT NULL;

-- Fix the risk_level column - drop default first, then change type
ALTER TABLE trader_strategies ALTER COLUMN risk_level DROP DEFAULT;
ALTER TABLE trader_strategies ALTER COLUMN risk_level TYPE INTEGER USING COALESCE(risk_level::integer, 5);
ALTER TABLE trader_strategies ALTER COLUMN risk_level SET DEFAULT 5;
ALTER TABLE trader_strategies DROP CONSTRAINT IF EXISTS trader_strategies_risk_level_check;
ALTER TABLE trader_strategies ADD CONSTRAINT trader_strategies_risk_level_check CHECK (risk_level >= 1 AND risk_level <= 10);
