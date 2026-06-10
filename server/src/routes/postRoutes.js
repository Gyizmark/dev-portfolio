import { Router } from 'express'
import { listPosts, listTags, getPost } from '../controllers/postController.js'

const router = Router()

// GET /api/posts/tags — must come before /:slug
router.get('/tags', listTags)

// GET /api/posts
router.get('/', listPosts)

// GET /api/posts/:slug
router.get('/:slug', getPost)

export default router
