-- Create support system tables for VP Investments platform
-- This script creates tables for support tickets and messages

-- Drop existing tables if they exist (for clean setup)
DROP TABLE IF EXISTS support_messages CASCADE;
DROP TABLE IF EXISTS support_tickets CASCADE;

-- Create support_tickets table
CREATE TABLE support_tickets (
    id SERIAL PRIMARY KEY,
    ticket_number VARCHAR(50) UNIQUE NOT NULL,
    user_id VARCHAR(255), -- Optional: links to users table if user is logged in
    email VARCHAR(255) NOT NULL,
    name VARCHAR(255) NOT NULL,
    subject VARCHAR(500) NOT NULL,
    message TEXT NOT NULL,
    category VARCHAR(50) NOT NULL CHECK (category IN ('account', 'trading', 'payments', 'technical', 'security', 'general')),
    priority VARCHAR(20) NOT NULL DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high', 'urgent')),
    status VARCHAR(30) NOT NULL DEFAULT 'open' CHECK (status IN ('open', 'in_progress', 'waiting_customer', 'resolved', 'closed')),
    assigned_to VARCHAR(255), -- Admin user who is handling the ticket
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create support_messages table for ticket conversations
CREATE TABLE support_messages (
    id SERIAL PRIMARY KEY,
    ticket_id INTEGER NOT NULL REFERENCES support_tickets(id) ON DELETE CASCADE,
    user_id VARCHAR(255), -- User who sent the message (null for admin messages)
    message TEXT NOT NULL,
    is_internal BOOLEAN DEFAULT FALSE, -- True for internal admin notes
    admin_name VARCHAR(255), -- Name of admin who sent the message
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX idx_support_tickets_user_id ON support_tickets(user_id);
CREATE INDEX idx_support_tickets_email ON support_tickets(email);
CREATE INDEX idx_support_tickets_status ON support_tickets(status);
CREATE INDEX idx_support_tickets_category ON support_tickets(category);
CREATE INDEX idx_support_tickets_created_at ON support_tickets(created_at);
CREATE INDEX idx_support_messages_ticket_id ON support_messages(ticket_id);
CREATE INDEX idx_support_messages_created_at ON support_messages(created_at);

-- Function to generate unique ticket numbers
CREATE OR REPLACE FUNCTION generate_ticket_number()
RETURNS TEXT AS $$
BEGIN
    RETURN 'TK-' || EXTRACT(EPOCH FROM NOW())::BIGINT || '-' || 
           UPPER(SUBSTRING(MD5(RANDOM()::TEXT) FROM 1 FOR 4));
END;
$$ LANGUAGE plpgsql;

-- Trigger to auto-generate ticket numbers
CREATE OR REPLACE FUNCTION set_ticket_number()
RETURNS TRIGGER AS $$
BEGIN
    IF NEW.ticket_number IS NULL OR NEW.ticket_number = '' THEN
        NEW.ticket_number := generate_ticket_number();
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_set_ticket_number
    BEFORE INSERT ON support_tickets
    FOR EACH ROW
    EXECUTE FUNCTION set_ticket_number();

-- Trigger to update ticket updated_at when messages are added
CREATE OR REPLACE FUNCTION update_ticket_timestamp()
RETURNS TRIGGER AS $$
BEGIN
    UPDATE support_tickets 
    SET updated_at = NOW() 
    WHERE id = NEW.ticket_id;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_update_ticket_timestamp
    AFTER INSERT ON support_messages
    FOR EACH ROW
    EXECUTE FUNCTION update_ticket_timestamp();

-- Insert sample support tickets for testing
INSERT INTO support_tickets (user_id, email, name, subject, message, category, priority, status) VALUES
('1', 'test@example.com', 'Test User', 'Cannot login to my account', 'I am having trouble logging into my account. I keep getting an error message saying my credentials are invalid, but I am sure they are correct. Can you please help me reset my password?', 'account', 'high', 'open'),
('1', 'test@example.com', 'Test User', 'Trading platform is slow', 'The trading platform has been very slow today. Orders are taking a long time to execute and the charts are not updating in real-time. This is affecting my trading strategy.', 'trading', 'medium', 'in_progress'),
('2', 'admin@vpinvestments.com', 'Admin User', 'Withdrawal not processed', 'I submitted a withdrawal request 3 days ago but it has not been processed yet. The status still shows as pending. This is urgent as I need the funds for an important payment.', 'payments', 'urgent', 'waiting_customer'),
('1', 'test@example.com', 'Test User', 'Two-factor authentication not working', 'My 2FA app is not generating the correct codes for my account. I have tried resetting it but the problem persists. I cannot access my account without 2FA.', 'security', 'high', 'open'),
('2', 'admin@vpinvestments.com', 'Admin User', 'API rate limit too low', 'The current API rate limit of 100 requests per minute is too low for my trading bot. Can you please increase it to at least 500 requests per minute?', 'technical', 'medium', 'resolved'),
('1', 'test@example.com', 'Test User', 'How to use advanced charting features', 'I would like to learn how to use the advanced charting features on your platform. Do you have any tutorials or documentation available?', 'general', 'low', 'resolved');

-- Insert sample messages for the tickets
INSERT INTO support_messages (ticket_id, user_id, message, is_internal, admin_name) VALUES
(1, '1', 'I have tried clearing my browser cache and cookies but the problem still persists.', false, null),
(1, null, 'Thank you for contacting support. I have reset your password and sent you a new temporary password via email. Please check your inbox and spam folder.', false, 'Support Agent'),
(2, null, 'We are aware of the performance issues and our technical team is working on a fix. We expect to have this resolved within the next 2 hours.', false, 'Technical Support'),
(2, null, 'Internal note: Server load is high due to increased trading volume. Need to scale up infrastructure.', true, 'System Admin'),
(3, null, 'Your withdrawal is currently under review by our compliance team. This is a routine security check for large withdrawals. You should receive an update within 24 hours.', false, 'Compliance Team'),
(4, '1', 'I have tried using Google Authenticator and Authy but both apps show the same issue.', false, null),
(5, null, 'We have increased your API rate limit to 500 requests per minute as requested. The change is now active on your account.', false, 'API Support'),
(6, null, 'You can find our comprehensive charting tutorials in the Education section of our platform. Here is a direct link: https://vpinvestments.com/education/charting', false, 'Customer Success');

-- Display summary of created data
SELECT 
    'Support Tables Created Successfully!' as status,
    (SELECT COUNT(*) FROM support_tickets) as total_tickets,
    (SELECT COUNT(*) FROM support_messages) as total_messages;

-- Show sample tickets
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
