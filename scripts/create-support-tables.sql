-- Drop existing tables if they exist
DROP TABLE IF EXISTS support_messages CASCADE;
DROP TABLE IF EXISTS support_tickets CASCADE;

-- Create support_tickets table
CREATE TABLE support_tickets (
    id SERIAL PRIMARY KEY,
    ticket_number VARCHAR(50) UNIQUE NOT NULL DEFAULT 'TK-' || EXTRACT(EPOCH FROM NOW())::BIGINT || '-' || UPPER(SUBSTRING(MD5(RANDOM()::TEXT) FROM 1 FOR 4)),
    user_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
    email VARCHAR(255) NOT NULL,
    name VARCHAR(255) NOT NULL,
    subject VARCHAR(500) NOT NULL,
    message TEXT NOT NULL,
    category VARCHAR(50) NOT NULL CHECK (category IN ('account', 'trading', 'payments', 'technical', 'security', 'general')),
    priority VARCHAR(20) NOT NULL DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high', 'urgent')),
    status VARCHAR(30) NOT NULL DEFAULT 'open' CHECK (status IN ('open', 'in_progress', 'waiting_customer', 'resolved', 'closed')),
    assigned_to INTEGER REFERENCES users(id) ON DELETE SET NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create support_messages table
CREATE TABLE support_messages (
    id SERIAL PRIMARY KEY,
    ticket_id INTEGER NOT NULL REFERENCES support_tickets(id) ON DELETE CASCADE,
    message TEXT NOT NULL,
    is_internal BOOLEAN DEFAULT FALSE,
    user_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
    user_name VARCHAR(255),
    admin_name VARCHAR(255),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX idx_support_tickets_user_id ON support_tickets(user_id);
CREATE INDEX idx_support_tickets_email ON support_tickets(email);
CREATE INDEX idx_support_tickets_status ON support_tickets(status);
CREATE INDEX idx_support_tickets_created_at ON support_tickets(created_at);
CREATE INDEX idx_support_messages_ticket_id ON support_messages(ticket_id);
CREATE INDEX idx_support_messages_created_at ON support_messages(created_at);

-- Insert sample data
INSERT INTO support_tickets (user_id, email, name, subject, message, category, priority, status, created_at, updated_at) VALUES
(1, 'test@example.com', 'Test User', 'Login Issues', 'I am having trouble logging into my account. The password reset email is not arriving.', 'account', 'high', 'open', NOW() - INTERVAL '2 hours', NOW() - INTERVAL '2 hours'),
(1, 'test@example.com', 'Test User', 'Trading Platform Performance', 'The trading platform seems to be running slowly today. Orders are taking longer than usual to execute.', 'trading', 'medium', 'in_progress', NOW() - INTERVAL '1 day', NOW() - INTERVAL '4 hours'),
(NULL, 'guest@example.com', 'Guest User', 'Withdrawal Delays', 'My withdrawal request has been pending for 3 days. When will it be processed?', 'payments', 'urgent', 'waiting_customer', NOW() - INTERVAL '3 days', NOW() - INTERVAL '1 day'),
(1, 'test@example.com', 'Test User', '2FA Not Working', 'My two-factor authentication app is not generating valid codes for login.', 'security', 'high', 'open', NOW() - INTERVAL '6 hours', NOW() - INTERVAL '6 hours'),
(NULL, 'developer@example.com', 'Developer User', 'API Rate Limits', 'I am hitting rate limits on the trading API even though I am within my quota.', 'technical', 'medium', 'resolved', NOW() - INTERVAL '5 days', NOW() - INTERVAL '2 days'),
(NULL, 'newbie@example.com', 'New User', 'How to Start Trading', 'I am new to cryptocurrency trading. Can you provide some educational resources?', 'general', 'low', 'resolved', NOW() - INTERVAL '1 week', NOW() - INTERVAL '3 days');

-- Insert sample messages
INSERT INTO support_messages (ticket_id, message, is_internal, user_id, user_name, admin_name, created_at) VALUES
(1, 'Thank you for contacting support. We are looking into your login issue.', FALSE, NULL, NULL, 'Support Agent', NOW() - INTERVAL '1 hour 30 minutes'),
(1, 'I have tried clearing my browser cache but the issue persists.', FALSE, 1, 'Test User', NULL, NOW() - INTERVAL '1 hour'),
(2, 'We have identified some performance issues and are working on a fix.', FALSE, NULL, NULL, 'Technical Team', NOW() - INTERVAL '3 hours'),
(3, 'Please provide your transaction ID so we can track your withdrawal.', FALSE, NULL, NULL, 'Finance Team', NOW() - INTERVAL '1 day'),
(5, 'The rate limit issue has been resolved. Please try again.', FALSE, NULL, NULL, 'API Team', NOW() - INTERVAL '2 days'),
(6, 'Here are some great resources to get you started with crypto trading...', FALSE, NULL, NULL, 'Education Team', NOW() - INTERVAL '3 days');

-- Create function to auto-update ticket updated_at when messages are added
CREATE OR REPLACE FUNCTION update_ticket_timestamp()
RETURNS TRIGGER AS $$
BEGIN
    UPDATE support_tickets 
    SET updated_at = NOW() 
    WHERE id = NEW.ticket_id;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger to automatically update ticket timestamp
CREATE TRIGGER trigger_update_ticket_timestamp
    AFTER INSERT ON support_messages
    FOR EACH ROW
    EXECUTE FUNCTION update_ticket_timestamp();

-- Display summary
SELECT 
    'Support tables created successfully!' as status,
    (SELECT COUNT(*) FROM support_tickets) as total_tickets,
    (SELECT COUNT(*) FROM support_messages) as total_messages;
