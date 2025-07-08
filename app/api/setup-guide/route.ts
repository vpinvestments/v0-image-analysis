import { NextResponse } from "next/server"

export async function GET() {
  return NextResponse.json({
    title: "🚀 VP Investments - Supabase Setup Guide",
    steps: [
      {
        step: 1,
        title: "Get Your Supabase Connection String",
        description: "Get the PostgreSQL connection string from your Supabase project",
        instructions: [
          "1. Go to your Supabase dashboard (https://supabase.com/dashboard)",
          "2. Select your project",
          "3. Go to Settings > Database",
          "4. Find 'Connection string' section",
          "5. Select 'Nodejs' tab",
          "6. Copy the connection string (it starts with postgresql://)",
          "7. Replace [YOUR-PASSWORD] with your actual database password",
        ],
        example: "postgresql://postgres:your-password@db.your-project.supabase.co:5432/postgres",
      },
      {
        step: 2,
        title: "Set Environment Variables",
        description: "Add the required environment variables to your project",
        instructions: ["1. Create or edit your .env.local file", "2. Add the following variables:"],
        envVars: {
          POSTGRES_URL: "Your Supabase PostgreSQL connection string from step 1",
          NEXTAUTH_SECRET: "Generate with: openssl rand -base64 32",
          NODE_ENV: "development (or production for live)",
        },
        example: `# .env.local
POSTGRES_URL=postgresql://postgres:your-password@db.your-project.supabase.co:5432/postgres
NEXTAUTH_SECRET=your-generated-secret-here
NODE_ENV=development`,
      },
      {
        step: 3,
        title: "Initialize Database Schema",
        description: "Create the required tables and demo data",
        instructions: [
          "1. Go to your Supabase dashboard",
          "2. Navigate to SQL Editor",
          "3. Copy the entire content of scripts/000_initialize_database.sql",
          "4. Paste it in the SQL Editor",
          "5. Click 'Run' to execute the script",
          "6. You should see success messages in the results",
        ],
      },
      {
        step: 4,
        title: "Test Your Setup",
        description: "Verify everything is working correctly",
        testEndpoints: [
          { name: "Environment Check", url: "/api/env-check", method: "GET" },
          { name: "Supabase Connection", url: "/api/test-supabase", method: "GET" },
          { name: "Health Check", url: "/api/health", method: "GET" },
          { name: "Database Setup", url: "/api/setup-database", method: "POST" },
        ],
        loginTest: {
          email: "demo@vpinvestments.com",
          password: "password123",
          url: "/login",
        },
      },
    ],
    troubleshooting: {
      commonErrors: [
        {
          error: "TypeError: fetch failed",
          cause: "Database connection string is incorrect or database is not accessible",
          solution: "Check your POSTGRES_URL and ensure your IP is whitelisted in Supabase",
        },
        {
          error: "relation does not exist",
          cause: "Database tables haven't been created yet",
          solution: "Run the initialization script in Supabase SQL Editor",
        },
        {
          error: "authentication failed",
          cause: "Incorrect password in connection string",
          solution: "Double-check your database password in the POSTGRES_URL",
        },
      ],
    },
    currentStatus: {
      timestamp: new Date().toISOString(),
      checkEndpoints: ["/api/env-check", "/api/test-supabase", "/api/health"],
    },
  })
}
