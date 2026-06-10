/**
 * Express error-handling middleware.
 * Catches anything passed to next(err).
 */
export function errorHandler(err, req, res, _next) {
  const isDev = process.env.NODE_ENV === 'development'

  // Mongoose validation error
  if (err.name === 'ValidationError') {
    const errors = Object.values(err.errors).map((e) => ({
      field: e.path,
      message: e.message,
    }))
    return res.status(422).json({ success: false, message: 'Validation failed', errors })
  }

  // Mongoose cast error (bad ObjectId)
  if (err.name === 'CastError') {
    return res.status(400).json({ success: false, message: 'Invalid resource identifier' })
  }

  // Mongoose duplicate key
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue ?? {})[0] ?? 'field'
    return res.status(409).json({
      success: false,
      message: `A record with this ${field} already exists`,
    })
  }

  const statusCode = err.statusCode ?? 500
  const message = statusCode < 500 ? err.message : 'Internal server error'

  if (statusCode >= 500) {
    console.error('[error]', err)
  }

  return res.status(statusCode).json({
    success: false,
    message,
    ...(isDev && statusCode >= 500 ? { stack: err.stack } : {}),
  })
}
