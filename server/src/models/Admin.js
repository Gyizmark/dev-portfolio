import mongoose from 'mongoose'
import bcrypt from 'bcryptjs'

const adminSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      trim: true,
      lowercase: true,
    },
    password: {
      type: String,
      required: [true, 'Password is required'],
      minlength: [8, 'Password must be at least 8 characters'],
      select: false, // never return password in queries
    },
    name: {
      type: String,
      default: 'Admin',
    },
    lastLogin: {
      type: Date,
    },
  },
  { timestamps: true }
)

// Hash password before save
adminSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next()
  this.password = await bcrypt.hash(this.password, 12)
  next()
})

// Instance method: compare plaintext password to hash
adminSchema.methods.comparePassword = async function (plaintext) {
  return bcrypt.compare(plaintext, this.password)
}

const Admin = mongoose.model('Admin', adminSchema)

export default Admin
