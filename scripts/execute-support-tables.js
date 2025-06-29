import { neon } from "@neondatabase/serverless"

async function executeSupportTablesScript() {
  console.log("🗄️  Starting support tables creation...")

  if (!process.env.DATABASE_URL) {
    console.error("❌ DATABASE_URL environment variable is not set")
    process.exit(1)
  }

  const sql = neon(process.env.DATABASE_URL)

  try {
    console.log("📋 Dropping existing tables if they exist...")

    // Drop existing tables
    await sql`DROP TABLE IF EXISTS support_messages CASCADE`
    await sql`DROP TABLE IF EXISTS support_tickets CASCADE`

    console.log("✅ Existing tables dropped")

    console.log("🏗️  Creating support_tickets table...")

    // Create support_tickets table
    await sql`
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
      )
    `

    console.log("✅ support_tickets table created")

    console.log("🏗️  Creating support_messages table...")

    // Create support_messages table
    await sql`
      CREATE TABLE support_messages (
        id SERIAL PRIMARY KEY,
        ticket_id INTEGER NOT NULL REFERENCES support_tickets(id) ON DELETE CASCADE,
        user_id INTEGER,
        message TEXT NOT NULL,
        is_internal BOOLEAN DEFAULT FALSE,
        admin_name VARCHAR(255),
        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
      )
    `

    console.log("✅ support_messages table created")

    console.log("📊 Creating indexes...")

    // Create indexes
    await sql`CREATE INDEX idx_support_tickets_user_id ON support_tickets(user_id)`
    await sql`CREATE INDEX idx_support_tickets_email ON support_tickets(email)`
    await sql`CREATE INDEX idx_support_tickets_status ON support_tickets(status)`
    await sql`CREATE INDEX idx_support_tickets_priority ON support_tickets(priority)`
    await sql`CREATE INDEX idx_support_tickets_category ON support_tickets(category)`
    await sql`CREATE INDEX idx_support_tickets_created_at ON support_tickets(created_at DESC)`
    await sql`CREATE INDEX idx_support_tickets_ticket_number ON support_tickets(ticket_number)`
    await sql`CREATE INDEX idx_support_messages_ticket_id ON support_messages(ticket_id)`
    await sql`CREATE INDEX idx_support_messages_created_at ON support_messages(created_at DESC)`
    await sql`CREATE INDEX idx_support_messages_user_id ON support_messages(user_id)`

    console.log("✅ Indexes created")

    console.log("🌱 Inserting sample data...")

    // Insert sample tickets
    const sampleTickets = [
      {
        ticket_number: "TK-1703123456-ABCD",
        user_id: 1,
        email: "test@example.com",
        name: "Test User",
        subject: "Cannot login to my account",
        message:
          'I am having trouble logging into my account. When I enter my credentials, I get an error message saying "Invalid credentials" but I am sure my password is correct. This started happening yesterday after the system maintenance.',
        category: "account",
        priority: "high",
        status: "open",
      },
      {
        ticket_number: "TK-1703123457-EFGH",
        user_id: 1,
        email: "test@example.com",
        name: "Test User",
        subject: "Trading platform is slow",
        message:
          "The trading platform has been very slow today. Orders are taking a long time to execute and the charts are not updating in real-time. This is affecting my trading strategy significantly.",
        category: "trading",
        priority: "medium",
        status: "in_progress",
      },
      {
        ticket_number: "TK-1703123458-IJKL",
        user_id: 2,
        email: "admin@vpinvestments.com",
        name: "Admin User",
        subject: "Withdrawal not processed",
        message:
          'I submitted a withdrawal request 3 days ago but it has not been processed yet. The status still shows as "pending". Can you please check what is causing the delay? The amount is $5,000.',
        category: "payments",
        priority: "urgent",
        status: "waiting_customer",
      },
      {
        ticket_number: "TK-1703123459-MNOP",
        user_id: 1,
        email: "test@example.com",
        name: "Test User",
        subject: "Two-factor authentication issues",
        message:
          "My 2FA app is not generating the correct codes. I have tried resetting it multiple times but still cannot access my account. Please help me disable 2FA temporarily.",
        category: "security",
        priority: "high",
        status: "open",
      },
      {
        ticket_number: "TK-1703123460-QRST",
        user_id: 3,
        email: "trader@example.com",
        name: "Pro Trader",
        subject: "API rate limits too low",
        message:
          "The current API rate limits are too restrictive for my trading bot. I need higher limits to execute my strategies effectively. Can we discuss upgrading my account?",
        category: "technical",
        priority: "medium",
        status: "resolved",
      },
      {
        ticket_number: "TK-1703123461-UVWX",
        user_id: 1,
        email: "test@example.com",
        name: "Test User",
        subject: "How to use stop-loss orders",
        message:
          "I am new to trading and would like to understand how to properly set up stop-loss orders. Can someone explain the different types and when to use them?",
        category: "general",
        priority: "low",
        status: "resolved",
      },
    ]

    for (const ticket of sampleTickets) {
      await sql`
        INSERT INTO support_tickets (ticket_number, user_id, email, name, subject, message, category, priority, status, created_at, updated_at)
        VALUES (${ticket.ticket_number}, ${ticket.user_id}, ${ticket.email}, ${ticket.name}, ${ticket.subject}, ${ticket.message}, ${ticket.category}, ${ticket.priority}, ${ticket.status}, NOW() - INTERVAL '2 hours', NOW() - INTERVAL '1 hour')
      `
    }

    console.log("✅ Sample tickets inserted")

    console.log("💬 Inserting sample messages...")

    // Insert sample messages
    const sampleMessages = [
      {
        ticket_id: 1,
        user_id: null,
        message:
          "Thank you for contacting support. We are looking into your login issue and will get back to you shortly. In the meantime, please try clearing your browser cache and cookies.",
        is_internal: false,
        admin_name: "Support Team",
      },
      {
        ticket_id: 1,
        user_id: 1,
        message:
          "I tried clearing the cache as suggested but the issue persists. I also tried using a different browser but same problem.",
        is_internal: false,
        admin_name: null,
      },
      {
        ticket_id: 2,
        user_id: 1,
        message:
          "The issue seems to be intermittent. Sometimes it works fine, sometimes it is very slow. It is particularly bad during market open hours.",
        is_internal: false,
        admin_name: null,
      },
      {
        ticket_id: 2,
        user_id: null,
        message:
          "We have identified increased server load during peak hours. We are working on scaling our infrastructure to handle the traffic better.",
        is_internal: false,
        admin_name: "Technical Team",
      },
      {
        ticket_id: 3,
        user_id: null,
        message:
          "We have reviewed your withdrawal request. Please verify your bank account details in your profile settings and ensure they match exactly with your bank records.",
        is_internal: false,
        admin_name: "Finance Team",
      },
    ]

    for (const message of sampleMessages) {
      await sql`
        INSERT INTO support_messages (ticket_id, user_id, message, is_internal, admin_name, created_at)
        VALUES (${message.ticket_id}, ${message.user_id}, ${message.message}, ${message.is_internal}, ${message.admin_name}, NOW() - INTERVAL '1 hour')
      `
    }

    console.log("✅ Sample messages inserted")

    console.log("🔧 Creating utility functions...")

    // Create function to generate ticket numbers
    await sql`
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
    `

    // Create function to update ticket timestamp
    await sql`
      CREATE OR REPLACE FUNCTION update_support_ticket_timestamp()
      RETURNS TRIGGER AS $$
      BEGIN
          UPDATE support_tickets 
          SET updated_at = NOW() 
          WHERE id = NEW.ticket_id;
          RETURN NEW;
      END;
      $$ LANGUAGE plpgsql;
    `

    // Create trigger
    await sql`
      CREATE TRIGGER trigger_update_ticket_timestamp
          AFTER INSERT ON support_messages
          FOR EACH ROW
          EXECUTE FUNCTION update_support_ticket_timestamp();
    `

    console.log("✅ Utility functions and triggers created")

    console.log("🔍 Verifying installation...")

    // Verify tables
    const ticketCount = await sql`SELECT COUNT(*) as count FROM support_tickets`
    const messageCount = await sql`SELECT COUNT(*) as count FROM support_messages`

    console.log(`📊 Tables created successfully:`)
    console.log(`   - support_tickets: ${ticketCount[0].count} records`)
    console.log(`   - support_messages: ${messageCount[0].count} records`)

    // Show sample data
    const sampleData = await sql`
      SELECT ticket_number, subject, category, priority, status, created_at
      FROM support_tickets
      ORDER BY created_at DESC
      LIMIT 3
    `

    console.log("📋 Sample tickets:")
    sampleData.forEach((ticket) => {
      console.log(
        `   - ${ticket.ticket_number}: ${ticket.subject} (${ticket.category}/${ticket.priority}/${ticket.status})`,
      )
    })

    console.log("🎉 Support tables setup completed successfully!")
    console.log("")
    console.log("Next steps:")
    console.log("1. Navigate to /dashboard and click the Support tab")
    console.log('2. Test creating a new ticket in the "Submit Ticket" tab')
    console.log('3. View existing tickets in the "My Tickets" tab')
    console.log("4. Test the ticket detail modal and reply functionality")
  } catch (error) {
    console.error("❌ Error setting up support tables:", error)
    console.error("Error details:", error.message)
    process.exit(1)
  }
}

// Execute the script
executeSupportTablesScript()
