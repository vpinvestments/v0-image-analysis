-- Create support tickets table
CREATE TABLE IF NOT EXISTS support_tickets (
    id SERIAL PRIMARY KEY,
    ticket_number VARCHAR(50) UNIQUE NOT NULL,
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

-- Create support messages table
CREATE TABLE IF NOT EXISTS support_messages (
    id SERIAL PRIMARY KEY,
    ticket_id INTEGER NOT NULL REFERENCES support_tickets(id) ON DELETE CASCADE,
    user_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
    message TEXT NOT NULL,
    is_internal BOOLEAN DEFAULT FALSE,
    admin_name VARCHAR(255),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_support_tickets_user_id ON support_tickets(user_id);
CREATE INDEX IF NOT EXISTS idx_support_tickets_email ON support_tickets(email);
CREATE INDEX IF NOT EXISTS idx_support_tickets_status ON support_tickets(status);
CREATE INDEX IF NOT EXISTS idx_support_tickets_priority ON support_tickets(priority);
CREATE INDEX IF NOT EXISTS idx_support_tickets_category ON support_tickets(category);
CREATE INDEX IF NOT EXISTS idx_support_tickets_created_at ON support_tickets(created_at);
CREATE INDEX IF NOT EXISTS idx_support_messages_ticket_id ON support_messages(ticket_id);
CREATE INDEX IF NOT EXISTS idx_support_messages_created_at ON support_messages(created_at);

-- Insert sample support tickets for testing
INSERT INTO support_tickets (ticket_number, user_id, email, name, subject, message, category, priority, status, created_at, updated_at) VALUES
('TK-1703123456-ABCD', 1, 'test@example.com', 'Test User', 'Cannot login to my account', 'I am having trouble logging into my account. When I enter my credentials, I get an error message saying "Invalid credentials" but I am sure my password is correct.', 'account', 'high', 'open', NOW() - INTERVAL '2 hours', NOW() - INTERVAL '1 hour'),
('TK-1703123457-EFGH', 1, 'test@example.com', 'Test User', 'Trading platform is slow', 'The trading platform has been very slow today. Orders are taking a long time to execute and the charts are not updating in real-time.', 'trading', 'medium', 'in_progress', NOW() - INTERVAL '1 day', NOW() - INTERVAL '6 hours'),
('TK-1703123458-IJKL', 2, 'admin@vpinvestments.com', 'Admin User', 'Withdrawal not processed', 'I submitted a withdrawal request 3 days ago but it has not been processed yet. The status still shows as "pending". Can you please check what is causing the delay?', 'payments', 'urgent', 'waiting_customer', NOW() - INTERVAL '3 days', NOW() - INTERVAL '1 day');

-- Insert sample support messages for testing
INSERT INTO support_messages (ticket_id, user_id, message, is_internal, admin_name, created_at) VALUES
(1, NULL, 'Thank you for contacting support. We are looking into your login issue and will get back to you shortly.', FALSE, 'Support Team', NOW() - INTERVAL '1 hour'),
(2, 1, 'The issue seems to be intermittent. Sometimes it works fine, sometimes it is very slow.', FALSE, NULL, NOW() - INTERVAL '8 hours'),
(2, NULL, 'We have identified the issue and are working on a fix. We will update you once it is resolved.', FALSE, 'Technical Team', NOW() - INTERVAL '6 hours'),
(3, NULL, 'We have reviewed your withdrawal request. Please verify your bank account details in your profile settings.', FALSE, 'Finance Team', NOW() - INTERVAL '1 day');

-- Update the ticket updated_at timestamps based on latest messages
UPDATE support_tickets SET updated_at = (
    SELECT MAX(created_at) FROM support_messages WHERE ticket_id = support_tickets.id
) WHERE id IN (SELECT DISTINCT ticket_id FROM support_messages);

COMMIT;
