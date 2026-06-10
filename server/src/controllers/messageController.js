import { createMessage } from '../services/messageService.js'

/**
 * POST /api/contact
 * Public — no auth required.
 */
export async function submitContact(req, res, next) {
  try {
    const { name, email, subject, message } = req.body

    // Capture IP for rate-limit auditing (stored but not exposed)
    const ipAddress =
      req.headers['x-forwarded-for']?.split(',')[0].trim() ??
      req.socket.remoteAddress ??
      'unknown'

    await createMessage({ name, email, subject, message, ipAddress })

    return res.status(201).json({
      success: true,
      message: "Your message has been received. I'll be in touch soon.",
    })
  } catch (err) {
    next(err)
  }
}
