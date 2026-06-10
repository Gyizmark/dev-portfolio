import Message from '../models/Message.js'

/**
 * Create a new contact message.
 * @param {object} data - { name, email, subject, message, ipAddress }
 */
export async function createMessage(data) {
  const message = await Message.create(data)
  return message
}

/**
 * Paginated list of messages for the admin dashboard.
 * @param {object} opts - { page, limit, filter, search }
 */
export async function getMessages({ page = 1, limit = 20, filter = 'all', search = '' }) {
  const query = {}

  // isRead filter
  if (filter === 'read') query.isRead = true
  if (filter === 'unread') query.isRead = false

  // Full-text search across name, email, subject
  if (search.trim()) {
    const regex = new RegExp(search.trim(), 'i')
    query.$or = [{ name: regex }, { email: regex }, { subject: regex }, { message: regex }]
  }

  const skip = (page - 1) * limit

  const [messages, total] = await Promise.all([
    Message.find(query).sort({ createdAt: -1 }).skip(skip).limit(limit).lean(),
    Message.countDocuments(query),
  ])

  return {
    messages,
    pagination: {
      total,
      page: Number(page),
      limit: Number(limit),
      totalPages: Math.ceil(total / limit),
      hasNextPage: page * limit < total,
      hasPrevPage: page > 1,
    },
  }
}

/**
 * Get a single message by ID.
 */
export async function getMessageById(id) {
  const message = await Message.findById(id)
  if (!message) {
    const err = new Error('Message not found')
    err.statusCode = 404
    throw err
  }
  return message
}

/**
 * Toggle read status of a message.
 */
export async function setReadStatus(id, isRead) {
  const message = await Message.findByIdAndUpdate(
    id,
    { isRead },
    { new: true, runValidators: true }
  )
  if (!message) {
    const err = new Error('Message not found')
    err.statusCode = 404
    throw err
  }
  return message
}

/**
 * Delete a message permanently.
 */
export async function deleteMessage(id) {
  const message = await Message.findByIdAndDelete(id)
  if (!message) {
    const err = new Error('Message not found')
    err.statusCode = 404
    throw err
  }
  return message
}

/**
 * Dashboard counts: total, unread, today.
 */
export async function getMessageStats() {
  const startOfDay = new Date()
  startOfDay.setHours(0, 0, 0, 0)

  const [total, unread, today] = await Promise.all([
    Message.countDocuments(),
    Message.countDocuments({ isRead: false }),
    Message.countDocuments({ createdAt: { $gte: startOfDay } }),
  ])

  return { total, unread, today, read: total - unread }
}

/**
 * Admin: fetch the N most recent unread messages for the notification panel.
 */
export async function getRecentUnread(limit = 5) {
  return Message.find({ isRead: false })
    .sort({ createdAt: -1 })
    .limit(limit)
    .select('name subject createdAt')
    .lean()
}
