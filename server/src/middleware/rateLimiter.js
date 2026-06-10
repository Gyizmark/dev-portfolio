import rateLimit from 'express-rate-limit'

/**
 * Applied to POST /api/contact — prevents form spam.
 * 5 submissions per IP per 15 minutes.
 */
export const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many messages submitted from this IP. Please try again in 15 minutes.',
  },
})

/**
 * General API limiter — applied to all routes.
 * 200 requests per IP per 15 minutes.
 */
export const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 200,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many requests from this IP. Please try again later.',
  },
})
