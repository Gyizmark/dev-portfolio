import mongoose from 'mongoose'

export async function connectDB() {
  const uri = process.env.MONGODB_URI

  if (!uri) {
    throw new Error('MONGODB_URI is not defined in environment variables')
  }

  try {
    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 5000, // fail fast instead of hanging 30s
    })
    console.log(`[db] MongoDB connected: ${mongoose.connection.host}`)
  } catch (err) {
    console.error('[db] Connection failed:', err.message)
    console.error('[db] Make sure MongoDB is running: mongod --dbpath ~/data/db')
    // Do NOT exit — let Express start so Vite proxy gets a real response
    // instead of ETIMEDOUT. Routes that need the DB will fail with a 503.
  }

  mongoose.connection.on('disconnected', () => {
    console.warn('[db] MongoDB disconnected — reconnecting…')
  })

  mongoose.connection.on('reconnected', () => {
    console.log('[db] MongoDB reconnected')
  })

  mongoose.connection.on('error', (err) => {
    console.error('[db] MongoDB error:', err.message)
  })
}

// Middleware to return 503 when DB is not connected
export function requireDB(req, res, next) {
  if (mongoose.connection.readyState !== 1) {
    return res.status(503).json({
      success: false,
      message: 'Database unavailable. Make sure MongoDB is running.',
    })
  }
  next()
}
