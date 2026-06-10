import express from 'express'
import cors from 'cors'
import { apiLimiter } from './middleware/rateLimiter.js'
import { errorHandler } from './middleware/errorHandler.js'
import { requireDB } from './config/db.js'
import contactRoutes from './routes/contactRoutes.js'
import adminMessageRoutes from './routes/adminMessageRoutes.js'
import authRoutes from './routes/authRoutes.js'
import postRoutes from './routes/postRoutes.js'
import adminPostRoutes from './routes/adminPostRoutes.js'

export function createApp() {
  const app = express()

  // ── Core middleware ──────────────────────────────
  app.use(
    cors({
      origin: process.env.CLIENT_ORIGIN ?? 'http://localhost:5173',
      credentials: true,
    })
  )
  app.use(express.json({ limit: '2mb' }))
  app.use(express.urlencoded({ extended: true, limit: '2mb' }))

  // ── Rate limiting ────────────────────────────────
  app.use('/api', apiLimiter)

  // ── Health check (no DB needed) ──────────────────
  app.get('/api/health', (_req, res) => {
    res.json({
      status: 'ok',
      timestamp: new Date().toISOString(),
    })
  })

  // ── Routes that require DB ───────────────────────
  app.use('/api/auth', requireDB, authRoutes)
  app.use('/api/contact', requireDB, contactRoutes)
  app.use('/api/posts', requireDB, postRoutes)
  app.use('/api/admin/messages', requireDB, adminMessageRoutes)
  app.use('/api/admin/posts', requireDB, adminPostRoutes)

  // ── 404 for unknown API routes ───────────────────
  app.use('/api/*', (_req, res) => {
    res.status(404).json({ success: false, message: 'API route not found' })
  })

  // ── Global error handler (must be last) ─────────
  app.use(errorHandler)

  return app
}
