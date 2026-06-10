import { Router } from 'express'
import { submitContact } from '../controllers/messageController.js'
import { contactLimiter } from '../middleware/rateLimiter.js'
import { contactValidators } from '../validators/messageValidators.js'
import { handleValidation } from '../middleware/validate.js'

const router = Router()

// POST /api/contact
router.post('/', contactLimiter, contactValidators, handleValidation, submitContact)

export default router
