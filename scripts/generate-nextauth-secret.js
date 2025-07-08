// Generate NEXTAUTH_SECRET for your environment
const crypto = require("crypto")

console.log("🔐 VP Investments - Generate NEXTAUTH_SECRET")
console.log("===========================================")
console.log("")

// Generate a secure 32-byte secret
const secret = crypto.randomBytes(32).toString("base64")

console.log("✅ Generated NEXTAUTH_SECRET:")
console.log(secret)
console.log("")
console.log("📋 Add this to your Vercel environment variables:")
console.log(`NEXTAUTH_SECRET=${secret}`)
console.log("")
console.log("🚀 Steps to add to Vercel:")
console.log("1. Go to your Vercel dashboard")
console.log("2. Select your project")
console.log("3. Go to Settings > Environment Variables")
console.log("4. Add new variable:")
console.log("   Name: NEXTAUTH_SECRET")
console.log(`   Value: ${secret}`)
console.log("5. Redeploy your project")
console.log("")
console.log("🔑 Then try logging in with:")
console.log("📧 demo@vpinvestments.com")
console.log("🔒 password123")
