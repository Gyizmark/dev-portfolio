/**
 * Run once to create the initial admin account:
 *   node src/seed.js
 */
import 'dotenv/config'
import mongoose from 'mongoose'
import Admin from './models/Admin.js'
import { connectDB } from './config/db.js'

async function seed() {
  await connectDB()

  const email = process.env.ADMIN_EMAIL
  const password = process.env.ADMIN_PASSWORD
  const name = process.env.ADMIN_NAME ?? 'Admin'

  if (!email || !password) {
    console.error('Set ADMIN_EMAIL and ADMIN_PASSWORD in your .env file')
    process.exit(1)
  }

  const existing = await Admin.findOne({ email })
  if (existing) {
    console.log(`Admin account already exists for ${email}`)
    await mongoose.disconnect()
    return
  }

  await Admin.create({ email, password, name })
  console.log(`✓ Admin account created for ${email}`)

  await mongoose.disconnect()
}

seed().catch((err) => {
  console.error('Seed failed:', err)
  process.exit(1)
})
