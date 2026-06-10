import {
  getPublishedPosts,
  getPublishedPostBySlug,
  getPublishedTags,
  getRelatedPosts,
} from '../services/postService.js'

/**
 * GET /api/posts
 * Query: page, limit, tag, search
 */
export async function listPosts(req, res, next) {
  try {
    const { page = 1, limit = 12, tag = '', search = '' } = req.query
    const result = await getPublishedPosts({ page, limit, tag, search })
    return res.json({ success: true, ...result })
  } catch (err) {
    next(err)
  }
}

/**
 * GET /api/posts/tags
 */
export async function listTags(req, res, next) {
  try {
    const tags = await getPublishedTags()
    return res.json({ success: true, tags })
  } catch (err) {
    next(err)
  }
}

/**
 * GET /api/posts/:slug
 */
export async function getPost(req, res, next) {
  try {
    const post = await getPublishedPostBySlug(req.params.slug)
    const related = await getRelatedPosts(post.slug, post.tags)
    return res.json({ success: true, post, related })
  } catch (err) {
    next(err)
  }
}
