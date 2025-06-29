-- Drop existing tables if they exist (for clean setup)
DROP TABLE IF EXISTS support_messages CASCADE;
DROP TABLE IF EXISTS support_tickets CASCADE;

-- Create support_tickets table
CREATE TABLE support_tickets (
    id SERIAL PRIMARY KEY,
    ticket_number VARCHAR(50) UNIQUE NOT NULL,
    user_id INTEGER,
    email VARCHAR(255) NOT NULL,
    name VARCHAR(255) NOT NULL,
    subject VARCHAR(500) NOT NULL,
    message TEXT NOT NULL,
    category VARCHAR(50) NOT NULL CHECK (category IN ('account', 'trading', 'payments', 'technical', 'security', 'general')),
    priority VARCHAR(20) NOT NULL DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high', 'urgent')),
    status VARCHAR(30) NOT NULL DEFAULT 'open' CHECK (status IN ('open', 'in_progress', 'waiting_customer', 'resolved', 'closed')),
    assigned_to INTEGER,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create support_messages table
CREATE TABLE support_messages (
    id SERIAL PRIMARY KEY,
    ticket_id INTEGER NOT NULL REFERENCES support_tickets(id) ON DELETE CASCADE,
    user_id INTEGER,
    message TEXT NOT NULL,
    is_internal BOOLEAN DEFAULT FALSE,
    admin_name VARCHAR(255),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX idx_support_tickets_user_id ON support_tickets(user_id);
CREATE INDEX idx_support_tickets_email ON support_tickets(email);
CREATE INDEX idx_support_tickets_status ON support_tickets(status);
CREATE INDEX idx_support_tickets_priority ON support_tickets(priority);
CREATE INDEX idx_support_tickets_category ON support_tickets(category);
CREATE INDEX idx_support_tickets_created_at ON support_tickets(created_at DESC);
CREATE INDEX idx_support_tickets_ticket_number ON support_tickets(ticket_number);
CREATE INDEX idx_support_messages_ticket_id ON support_messages(ticket_id);
CREATE INDEX idx_support_messages_created_at ON support_messages(created_at DESC);
CREATE INDEX idx_support_messages_user_id ON support_messages(user_id);

-- Insert sample support tickets for testing
INSERT INTO support_tickets (ticket_number, user_id, email, name, subject, message, category, priority, status, created_at, updated_at) VALUES
('TK-1703123456-ABCD', 1, 'test@example.com', 'Test User', 'Cannot login to my account', 'I am having trouble logging into my account. When I enter my credentials, I get an error message saying "Invalid credentials" but I am sure my password is correct. This started happening yesterday after the system maintenance.', 'account', 'high', 'open', NOW() - INTERVAL '2 hours', NOW() - INTERVAL '1 hour'),

('TK-1703123457-EFGH', 1, 'test@example.com', 'Test User', 'Trading platform is slow', 'The trading platform has been very slow today. Orders are taking a long time to execute and the charts are not updating in real-time. This is affecting my trading strategy significantly.', 'trading', 'medium', 'in_progress', NOW() - INTERVAL '1 day', NOW() - INTERVAL '6 hours'),

('TK-1703123458-IJKL', 2, 'admin@vpinvestments.com', 'Admin User', 'Withdrawal not processed', 'I submitted a withdrawal request 3 days ago but it has not been processed yet. The status still shows as "pending". Can you please check what is causing the delay? The amount is $5,000.', 'payments', 'urgent', 'waiting_customer', NOW() - INTERVAL '3 days', NOW() - INTERVAL '1 day'),

('TK-1703123459-MNOP', 1, 'test@example.com', 'Test User', 'Two-factor authentication issues', 'My 2FA app is not generating the correct codes. I have tried resetting it multiple times but still cannot access my account. Please help me disable 2FA temporarily.', 'security', 'high', 'open', NOW() - INTERVAL '4 hours', NOW() - INTERVAL '3 hours'),

('TK-1703123460-QRST', 3, 'trader@example.com', 'Pro Trader', 'API rate limits too low', 'The current API rate limits are too restrictive for my trading bot. I need higher limits to execute my strategies effectively. Can we discuss upgrading my account?', 'technical', 'medium', 'resolved', NOW() - INTERVAL '1 week', NOW() - INTERVAL '2 days'),

('TK-1703123461-UVWX', 1, 'test@example.com', 'Test User', 'How to use stop-loss orders', 'I am new to trading and would like to understand how to properly set up stop-loss orders. Can someone explain the different types and when to use them?', 'general', 'low', 'resolved', NOW() - INTERVAL '5 days', NOW() - INTERVAL '4 days');

-- Insert sample support messages for testing
INSERT INTO support_messages (ticket_id, user_id, message, is_internal, admin_name, created_at) VALUES
-- Messages for ticket 1 (Login issues)
(1, NULL, 'Thank you for contacting support. We are looking into your login issue and will get back to you shortly. In the meantime, please try clearing your browser cache and cookies.', FALSE, 'Support Team', NOW() - INTERVAL '1 hour 30 minutes'),
(1, 1, 'I tried clearing the cache as suggested but the issue persists. I also tried using a different browser but same problem.', FALSE, NULL, NOW() - INTERVAL '45 minutes'),
(1, NULL, 'We have identified a temporary issue with the authentication system. Our technical team is working on a fix. We will update you once resolved.', FALSE, 'Technical Support', NOW() - INTERVAL '30 minutes'),

-- Messages for ticket 2 (Trading platform slow)
(2, 1, 'The issue seems to be intermittent. Sometimes it works fine, sometimes it is very slow. It is particularly bad during market open hours.', FALSE, NULL, NOW() - INTERVAL '8 hours'),
(2, NULL, 'We have identified increased server load during peak hours. We are working on scaling our infrastructure to handle the traffic better.', FALSE, 'Technical Team', NOW() - INTERVAL '6 hours'),
(2, NULL, 'Update: We have deployed additional servers and the performance should be improved now. Please let us know if you continue to experience issues.', FALSE, 'Technical Team', NOW() - INTERVAL '2 hours'),

-- Messages for ticket 3 (Withdrawal not processed)
(3, NULL, 'We have reviewed your withdrawal request. Please verify your bank account details in your profile settings and ensure they match exactly with your bank records.', FALSE, 'Finance Team', NOW() - INTERVAL '1 day'),
(3, 2, 'I have double-checked my bank details and they are correct. The account number and routing number match my bank statement exactly.', FALSE, NULL, NOW() - INTERVAL '18 hours'),
(3, NULL, 'Thank you for confirming. We are escalating this to our compliance team for manual review. This may take 1-2 business days.', FALSE, 'Finance Team', NOW() - INTERVAL '12 hours'),

-- Messages for ticket 4 (2FA issues)
(4, NULL, 'We can help you reset your 2FA. For security purposes, we will need to verify your identity first. Please provide the last 4 digits of the phone number associated with your account.', FALSE, 'Security Team', NOW() - INTERVAL '3 hours'),
(4, 1, 'The last 4 digits of my phone number are 5678. Please help me reset the 2FA as soon as possible.', FALSE, NULL, NOW() - INTERVAL '2 hours 30 minutes'),

-- Messages for ticket 5 (API rate limits) - Resolved
(5, NULL, 'Thank you for your inquiry about API rate limits. We have reviewed your account and can offer you our Professional API tier with higher limits.', FALSE, 'API Support', NOW() - INTERVAL '6 days'),
(5, 3, 'That sounds perfect. What are the limits for the Professional tier and what is the cost?', FALSE, NULL, NOW() - INTERVAL '5 days'),
(5, NULL, 'Professional tier offers 10,000 requests per minute with 99.9% uptime SLA for $299/month. I have upgraded your account. The new limits are now active.', FALSE, 'API Support', NOW() - INTERVAL '4 days'),
(5, 3, 'Excellent! The new limits are working perfectly. Thank you for the quick resolution.', FALSE, NULL, NOW() - INTERVAL '3 days'),

-- Messages for ticket 6 (Stop-loss education) - Resolved
(6, NULL, 'Great question! Stop-loss orders are risk management tools. There are several types: Market stop-loss (executes at market price when triggered), Stop-limit (executes only at your specified price or better), and Trailing stop-loss (adjusts with favorable price movements).', FALSE, 'Education Team', NOW() - INTERVAL '4 days 12 hours'),
(6, 1, 'Thank you for the explanation! Can you recommend what percentage to set for stop-loss on crypto trades?', FALSE, NULL, NOW() - INTERVAL '4 days 6 hours'),
(6, NULL, 'For crypto, many traders use 5-10% stop-loss due to higher volatility, but it depends on your risk tolerance and trading strategy. Start conservative and adjust based on your experience. We also have educational resources in our Learning Center.', FALSE, 'Education Team', NOW() - INTERVAL '4 days');

-- Update the ticket updated_at timestamps based on latest messages
UPDATE support_tickets SET updated_at = (
    SELECT MAX(created_at) FROM support_messages WHERE ticket_id = support_tickets.id
) WHERE id IN (SELECT DISTINCT ticket_id FROM support_messages);

-- Create a function to automatically update updated_at timestamp
CREATE OR REPLACE FUNCTION update_support_ticket_timestamp()
RETURNS TRIGGER AS $$
BEGIN
    UPDATE support_tickets 
    SET updated_at = NOW() 
    WHERE id = NEW.ticket_id;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger to automatically update ticket timestamp when new message is added
DROP TRIGGER IF EXISTS trigger_update_ticket_timestamp ON support_messages;
CREATE TRIGGER trigger_update_ticket_timestamp
    AFTER INSERT ON support_messages
    FOR EACH ROW
    EXECUTE FUNCTION update_support_ticket_timestamp();

-- Create a function to generate unique ticket numbers
CREATE OR REPLACE FUNCTION generate_ticket_number()
RETURNS TEXT AS $$
DECLARE
    timestamp_part TEXT;
    random_part TEXT;
    ticket_number TEXT;
BEGIN
    timestamp_part := EXTRACT(EPOCH FROM NOW())::TEXT;
    random_part := UPPER(SUBSTRING(MD5(RANDOM()::TEXT) FROM 1 FOR 4));
    ticket_number := 'TK-' || timestamp_part || '-' || random_part;
    RETURN ticket_number;
END;
$$ LANGUAGE plpgsql;

-- Verify the tables were created successfully
SELECT 
    'support_tickets' as table_name,
    COUNT(*) as record_count
FROM support_tickets
UNION ALL
SELECT 
    'support_messages' as table_name,
    COUNT(*) as record_count
FROM support_messages;

-- Show sample data
SELECT 
    ticket_number,
    subject,
    category,
    priority,
    status,
    created_at
FROM support_tickets
ORDER BY created_at DESC;

COMMIT;
