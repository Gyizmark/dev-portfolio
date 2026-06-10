import {
  adminGetPosts,
  adminGetPostById,
  adminCreatePost,
  adminUpdatePost,
  adminDeletePost,
  getPostStats,
} from '../services/postService.js'

/**
 * GET /api/admin/posts
 * Query: page, limit, status (all|draft|published), search
 */
export async function listPosts(req, res, next) {
  try {
    const { page = 1, limit = 20, status = 'all', search = '' } = req.query
    const result = await adminGetPosts({ page, limit, status, search })
    return res.json({ success: true, ...result })
  } catch (err) {
    next(err)
  }
}

/**
 * GET /api/admin/posts/stats
 */
export async function fetchStats(req, res, next) {
  try {
    const stats = await getPostStats()
    return res.json({ success: true, stats })
  } catch (err) {
    next(err)
  }
}

/**
 * GET /api/admin/posts/:id
 */
export async function getPost(req, res, next) {
  try {
    const post = await adminGetPostById(req.params.id)
    return res.json({ success: true, post })
  } catch (err) {
    next(err)
  }
}

/**
 * POST /api/admin/posts
 */
export async function createPost(req, res, next) {
  try {
    const { title, slug, excerpt, content, featuredImage, tags, status, featured } = req.body
    const post = await adminCreatePost({
      title,
      slug,
      excerpt,
      content,
      featuredImage,
      tags: Array.isArray(tags) ? tags : [],
      status: status ?? 'draft',
      featured: featured ?? false,
    })
    return res.status(201).json({ success: true, post })
  } catch (err) {
    next(err)
  }
}

/**
 * PATCH /api/admin/posts/:id
 */
export async function updatePost(req, res, next) {
  try {
    const allowed = ['title', 'slug', 'excerpt', 'content', 'featuredImage', 'tags', 'status', 'featured']
    const data = {}
    for (const key of allowed) {
      if (req.body[key] !== undefined) data[key] = req.body[key]
    }
    const post = await adminUpdatePost(req.params.id, data)
    return res.json({ success: true, post })
  } catch (err) {
    next(err)
  }
}

/**
 * DELETE /api/admin/posts/:id
 */
export async function removePost(req, res, next) {
  try {
    await adminDeletePost(req.params.id)
    return res.json({ success: true, message: 'Post deleted' })
  } catch (err) {
    next(err)
  }
}
