import { Router } from 'express'
import {
  listMessages,
  getMessage,
  updateReadStatus,
  removeMessage,
  fetchStats,
  fetchNotifications,
} from '../controllers/adminMessageController.js'
import { requireAuth } from '../middleware/auth.js'

const router = Router()

// All admin message routes require a valid JWT
router.use(requireAuth)

// GET  /api/admin/messages/stats  — must come before /:id to avoid conflict
router.get('/stats', fetchStats)

// GET  /api/admin/messages/notifications
router.get('/notifications', fetchNotifications)

// GET  /api/admin/messages
router.get('/', listMessages)

// GET  /api/admin/messages/:id
router.get('/:id', getMessage)

// PATCH /api/admin/messages/:id/read
router.patch('/:id/read', updateReadStatus)

// DELETE /api/admin/messages/:id
router.delete('/:id', removeMessage)

export default router
