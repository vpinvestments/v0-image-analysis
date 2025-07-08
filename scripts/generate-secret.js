// Generate a secure random secret for NEXTAUTH_SECRET
const crypto = require("crypto")

// Generate a 64-character random hex string
const secret = crypto.randomBytes(32).toString("hex")

console.log("Generated NEXTAUTH_SECRET:")
console.log(secret)
console.log("")
console.log("Add this to your environment variables:")
console.log(`NEXTAUTH_SECRET=${secret}`)
