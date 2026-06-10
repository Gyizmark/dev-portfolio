import jwt from 'jsonwebtoken'
import Admin from '../models/Admin.js'

const signToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN ?? '7d',
  })

/**
 * POST /api/auth/login
 */
export async function login(req, res, next) {
  try {
    const { email, password } = req.body

    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Email and password are required' })
    }

    // Explicitly select password (excluded by default)
    const admin = await Admin.findOne({ email }).select('+password')
    if (!admin || !(await admin.comparePassword(password))) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' })
    }

    // Update lastLogin
    admin.lastLogin = new Date()
    await admin.save({ validateBeforeSave: false })

    const token = signToken(admin._id)

    return res.json({
      success: true,
      token,
      admin: { id: admin._id, email: admin.email, name: admin.name },
    })
  } catch (err) {
    next(err)
  }
}

/**
 * POST /api/auth/logout
 * Stateless JWT — client discards token. Server-side is a no-op.
 */
export async function logout(_req, res) {
  return res.json({ success: true, message: 'Logged out successfully' })
}

/**
 * GET /api/auth/me
 * Requires auth middleware.
 */
export async function getMe(req, res, next) {
  try {
    const admin = await Admin.findById(req.adminId)
    if (!admin) {
      return res.status(404).json({ success: false, message: 'Admin not found' })
    }
    return res.json({ success: true, admin: { id: admin._id, email: admin.email, name: admin.name } })
  } catch (err) {
    next(err)
  }
}

/**
 * POST /api/auth/change-password
 * Requires auth middleware.
 */
export async function changePassword(req, res, next) {
  try {
    const { currentPassword, newPassword } = req.body
    if (!currentPassword || !newPassword) {
      return res.status(400).json({ success: false, message: 'Both currentPassword and newPassword are required' })
    }
    if (newPassword.length < 8) {
      return res.status(400).json({ success: false, message: 'New password must be at least 8 characters' })
    }
    const admin = await Admin.findById(req.adminId).select('+password')
    if (!admin || !(await admin.comparePassword(currentPassword))) {
      return res.status(401).json({ success: false, message: 'Current password is incorrect' })
    }
    admin.password = newPassword
    await admin.save()
    return res.json({ success: true, message: 'Password updated successfully' })
  } catch (err) {
    next(err)
  }
}
