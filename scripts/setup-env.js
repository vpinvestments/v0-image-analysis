// Environment setup helper
const crypto = require("crypto")

console.log("🔧 VP Investments Environment Setup")
console.log("=====================================")
console.log("")

// Generate secrets
const nextAuthSecret = crypto.randomBytes(32).toString("hex")
const jwtSecret = crypto.randomBytes(32).toString("hex")

console.log("📋 Copy these environment variables to your .env.local file:")
console.log("")
console.log("# Authentication Secrets")
console.log(`NEXTAUTH_SECRET=${nextAuthSecret}`)
console.log(`JWT_SECRET=${jwtSecret}`)
console.log("")
console.log("# Database (you should already have this from Supabase)")
console.log("# POSTGRES_URL=your_supabase_connection_string")
console.log("")
console.log("# Optional: For production deployment")
console.log("# NODE_ENV=production")
console.log("")
console.log("✅ After adding these variables, restart your development server")
console.log("🚀 Then try logging in with: demo@vpinvestments.com / password123")
