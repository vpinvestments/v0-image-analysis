-- Create support system tables
-- Drop existing tables if they exist
DROP TABLE IF EXISTS support_messages CASCADE;
DROP TABLE IF EXISTS support_tickets CASCADE;

-- Create support_tickets table
CREATE TABLE support_tickets (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    ticket_number VARCHAR(50) UNIQUE NOT NULL,
    user_id UUID,
    email VARCHAR(255) NOT NULL,
    name VARCHAR(255) NOT NULL,
    subject VARCHAR(500) NOT NULL,
    message TEXT NOT NULL,
    category VARCHAR(50) NOT NULL CHECK (category IN ('account', 'trading', 'payments', 'technical', 'security', 'general')),
    priority VARCHAR(20) NOT NULL DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high', 'urgent')),
    status VARCHAR(30) NOT NULL DEFAULT 'open' CHECK (status IN ('open', 'in_progress', 'waiting_customer', 'resolved', 'closed')),
    assigned_to UUID,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create support_messages table
CREATE TABLE support_messages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    ticket_id UUID NOT NULL REFERENCES support_tickets(id) ON DELETE CASCADE,
    message TEXT NOT NULL,
    is_internal BOOLEAN DEFAULT FALSE,
    user_id UUID,
    user_name VARCHAR(255),
    admin_name VARCHAR(255),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX idx_support_tickets_user_id ON support_tickets(user_id);
CREATE INDEX idx_support_tickets_email ON support_tickets(email);
CREATE INDEX idx_support_tickets_status ON support_tickets(status);
CREATE INDEX idx_support_tickets_created_at ON support_tickets(created_at DESC);
CREATE INDEX idx_support_messages_ticket_id ON support_messages(ticket_id);
CREATE INDEX idx_support_messages_created_at ON support_messages(created_at);

-- Function to generate ticket numbers
CREATE OR REPLACE FUNCTION generate_ticket_number()
RETURNS TEXT AS $$
DECLARE
    timestamp_part TEXT;
    random_part TEXT;
BEGIN
    timestamp_part := EXTRACT(EPOCH FROM NOW())::BIGINT::TEXT;
    random_part := UPPER(SUBSTRING(MD5(RANDOM()::TEXT) FROM 1 FOR 4));
    RETURN 'TK-' || timestamp_part || '-' || random_part;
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

-- Trigger to update updated_at timestamp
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

-- Insert sample test data
INSERT INTO support_tickets (user_id, email, name, subject, message, category, priority, status) VALUES
(gen_random_uuid(), 'john.doe@example.com', 'John Doe', 'Cannot login to my account', 'I have been trying to login for the past hour but keep getting an error message saying my credentials are invalid. I am sure I am using the correct password.', 'account', 'high', 'open'),
(gen_random_uuid(), 'jane.smith@example.com', 'Jane Smith', 'Trading platform is slow', 'The trading platform has been very slow today. Orders are taking a long time to execute and the charts are not updating in real-time.', 'trading', 'medium', 'in_progress'),
(gen_random_uuid(), 'bob.wilson@example.com', 'Bob Wilson', 'Withdrawal not processed', 'I requested a withdrawal 3 days ago but it still shows as pending. When will this be processed?', 'payments', 'urgent', 'waiting_customer'),
(gen_random_uuid(), 'alice.brown@example.com', 'Alice Brown', '2FA not working', 'My two-factor authentication app is not generating the correct codes. I cannot access my account.', 'security', 'high', 'open'),
(gen_random_uuid(), 'charlie.davis@example.com', 'Charlie Davis', 'API rate limit exceeded', 'I am getting rate limit errors when using the trading API. Can you increase my rate limit?', 'technical', 'medium', 'resolved'),
(gen_random_uuid(), 'diana.miller@example.com', 'Diana Miller', 'How to use stop loss orders?', 'I am new to trading and would like to learn how to set up stop loss orders. Can you provide some guidance?', 'general', 'low', 'resolved');

-- Insert sample messages for some tickets
INSERT INTO support_messages (ticket_id, message, is_internal, user_name, admin_name) 
SELECT 
    t.id,
    'Thank you for contacting support. We are looking into your issue and will get back to you shortly.',
    false,
    null,
    'Support Team'
FROM support_tickets t 
WHERE t.subject = 'Cannot login to my account';

INSERT INTO support_messages (ticket_id, message, is_internal, user_name, admin_name) 
SELECT 
    t.id,
    'We have identified the issue with the trading platform performance and are working on a fix. We expect this to be resolved within the next 2 hours.',
    false,
    null,
    'Technical Team'
FROM support_tickets t 
WHERE t.subject = 'Trading platform is slow';

INSERT INTO support_messages (ticket_id, message, is_internal, user_name, admin_name) 
SELECT 
    t.id,
    'Your withdrawal is currently being processed by our finance team. Please allow 1-2 more business days for completion.',
    false,
    null,
    'Finance Team'
FROM support_tickets t 
WHERE t.subject = 'Withdrawal not processed';

INSERT INTO support_messages (ticket_id, message, is_internal, user_name) 
SELECT 
    t.id,
    'I have tried resetting my 2FA app but it still does not work. Please help!',
    false,
    'Alice Brown',
    null
FROM support_tickets t 
WHERE t.subject = '2FA not working';

-- Display summary
SELECT 
    'Support tables created successfully!' as status,
    (SELECT COUNT(*) FROM support_tickets) as total_tickets,
    (SELECT COUNT(*) FROM support_messages) as total_messages;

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
