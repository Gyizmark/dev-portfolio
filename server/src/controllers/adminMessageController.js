import {
  getMessages,
  getMessageById,
  setReadStatus,
  deleteMessage,
  getMessageStats,
  getRecentUnread,
} from '../services/messageService.js'

/**
 * GET /api/admin/messages
 * Query params: page, limit, filter (all|read|unread), search
 */
export async function listMessages(req, res, next) {
  try {
    const { page = 1, limit = 20, filter = 'all', search = '' } = req.query
    const result = await getMessages({ page, limit, filter, search })
    return res.json({ success: true, ...result })
  } catch (err) {
    next(err)
  }
}

/**
 * GET /api/admin/messages/:id
 */
export async function getMessage(req, res, next) {
  try {
    const message = await getMessageById(req.params.id)
    return res.json({ success: true, message })
  } catch (err) {
    next(err)
  }
}

/**
 * PATCH /api/admin/messages/:id/read
 * Body: { isRead: boolean }
 */
export async function updateReadStatus(req, res, next) {
  try {
    const { isRead } = req.body
    if (typeof isRead !== 'boolean') {
      return res.status(400).json({ success: false, message: '`isRead` must be a boolean' })
    }
    const message = await setReadStatus(req.params.id, isRead)
    return res.json({ success: true, message })
  } catch (err) {
    next(err)
  }
}

/**
 * DELETE /api/admin/messages/:id
 */
export async function removeMessage(req, res, next) {
  try {
    await deleteMessage(req.params.id)
    return res.json({ success: true, message: 'Message deleted successfully' })
  } catch (err) {
    next(err)
  }
}

/**
 * GET /api/admin/messages/stats
 */
export async function fetchStats(req, res, next) {
  try {
    const stats = await getMessageStats()
    return res.json({ success: true, stats })
  } catch (err) {
    next(err)
  }
}

/**
 * GET /api/admin/messages/notifications
 * Returns unread count + 5 most recent unread messages for the bell dropdown.
 */
export async function fetchNotifications(req, res, next) {
  try {
    const [stats, recent] = await Promise.all([
      getMessageStats(),
      getRecentUnread(5),
    ])
    return res.json({ success: true, unread: stats.unread, recent })
  } catch (err) {
    next(err)
  }
}
