import Post from '../models/Post.js'

/**
 * Public: paginated list of published posts.
 */
export async function getPublishedPosts({ page = 1, limit = 12, tag = '', search = '' }) {
  const query = { status: 'published' }

  if (tag) query.tags = tag

  if (search.trim()) {
    const regex = new RegExp(search.trim(), 'i')
    query.$or = [{ title: regex }, { excerpt: regex }, { tags: regex }]
  }

  const skip = (page - 1) * limit

  const [posts, total] = await Promise.all([
    Post.find(query)
      .sort({ publishedAt: -1 })
      .skip(skip)
      .limit(limit)
      .select('-content') // exclude heavy content field from list queries
      .lean(),
    Post.countDocuments(query),
  ])

  return {
    posts,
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
 * Public: single post by slug (published only).
 */
export async function getPublishedPostBySlug(slug) {
  const post = await Post.findOne({ slug, status: 'published' })
  if (!post) {
    const err = new Error('Post not found')
    err.statusCode = 404
    throw err
  }
  return post
}

/**
 * Public: all unique tags from published posts.
 */
export async function getPublishedTags() {
  const tags = await Post.distinct('tags', { status: 'published' })
  return tags.sort()
}

/**
 * Public: related posts (same tags, excluding current slug).
 */
export async function getRelatedPosts(slug, tags, limit = 3) {
  return Post.find({
    status: 'published',
    slug: { $ne: slug },
    tags: { $in: tags },
  })
    .sort({ publishedAt: -1 })
    .limit(limit)
    .select('-content')
    .lean()
}

// ── Admin ──────────────────────────────────────────────────────────────────

/**
 * Admin: paginated list — all statuses.
 */
export async function adminGetPosts({ page = 1, limit = 20, status = 'all', search = '' }) {
  const query = {}

  if (status !== 'all') query.status = status

  if (search.trim()) {
    const regex = new RegExp(search.trim(), 'i')
    query.$or = [{ title: regex }, { excerpt: regex }, { tags: regex }]
  }

  const skip = (page - 1) * limit

  const [posts, total] = await Promise.all([
    Post.find(query)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .select('-content')
      .lean(),
    Post.countDocuments(query),
  ])

  return {
    posts,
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
 * Admin: get single post by ID (includes content).
 */
export async function adminGetPostById(id) {
  const post = await Post.findById(id)
  if (!post) {
    const err = new Error('Post not found')
    err.statusCode = 404
    throw err
  }
  return post
}

/**
 * Admin: create post.
 */
export async function adminCreatePost(data) {
  const post = await Post.create(data)
  return post
}

/**
 * Admin: update post fields.
 */
export async function adminUpdatePost(id, data) {
  // Handle publishedAt on status change
  if (data.status === 'published') {
    const existing = await Post.findById(id).select('publishedAt')
    if (existing && !existing.publishedAt) {
      data.publishedAt = new Date()
    }
  }
  if (data.status === 'draft') {
    data.publishedAt = null
  }

  const post = await Post.findByIdAndUpdate(id, data, {
    new: true,
    runValidators: true,
  })
  if (!post) {
    const err = new Error('Post not found')
    err.statusCode = 404
    throw err
  }
  return post
}

/**
 * Admin: delete post.
 */
export async function adminDeletePost(id) {
  const post = await Post.findByIdAndDelete(id)
  if (!post) {
    const err = new Error('Post not found')
    err.statusCode = 404
    throw err
  }
  return post
}

/**
 * Admin: dashboard stats.
 */
export async function getPostStats() {
  const [total, published, draft, featured] = await Promise.all([
    Post.countDocuments(),
    Post.countDocuments({ status: 'published' }),
    Post.countDocuments({ status: 'draft' }),
    Post.countDocuments({ featured: true, status: 'published' }),
  ])
  return { total, published, draft, featured }
}
