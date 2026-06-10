import { Router } from 'express'
import {
  listPosts,
  fetchStats,
  getPost,
  createPost,
  updatePost,
  removePost,
} from '../controllers/adminPostController.js'
import { requireAuth } from '../middleware/auth.js'
import { createPostValidators, updatePostValidators } from '../validators/postValidators.js'
import { handleValidation } from '../middleware/validate.js'

const router = Router()

router.use(requireAuth)

// Stats before /:id to avoid conflict
router.get('/stats', fetchStats)

router.get('/', listPosts)
router.get('/:id', getPost)
router.post('/', createPostValidators, handleValidation, createPost)
router.patch('/:id', updatePostValidators, handleValidation, updatePost)
router.delete('/:id', removePost)

export default router
