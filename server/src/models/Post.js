import mongoose from 'mongoose'

const postSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      maxlength: [200, 'Title must be 200 characters or fewer'],
    },
    slug: {
      type: String,
      required: [true, 'Slug is required'],
      unique: true,
      trim: true,
      lowercase: true,
      match: [/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Slug must be lowercase alphanumeric with hyphens'],
    },
    excerpt: {
      type: String,
      required: [true, 'Excerpt is required'],
      trim: true,
      maxlength: [500, 'Excerpt must be 500 characters or fewer'],
    },
    content: {
      type: String,
      required: [true, 'Content is required'],
      trim: true,
    },
    featuredImage: {
      type: String,
      trim: true,
      default: '',
    },
    tags: {
      type: [String],
      default: [],
      set: (tags) => tags.map((t) => t.trim().toLowerCase()).filter(Boolean),
    },
    status: {
      type: String,
      enum: ['draft', 'published'],
      default: 'draft',
    },
    featured: {
      type: Boolean,
      default: false,
    },
    publishedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
)

// Set publishedAt when status transitions to published
postSchema.pre('save', function (next) {
  if (this.isModified('status') && this.status === 'published' && !this.publishedAt) {
    this.publishedAt = new Date()
  }
  if (this.isModified('status') && this.status === 'draft') {
    this.publishedAt = null
  }
  next()
})

// Also handle findOneAndUpdate (used in patch operations)
postSchema.pre('findOneAndUpdate', function (next) {
  const update = this.getUpdate()
  if (update?.status === 'published' && !update?.publishedAt) {
    this.setUpdate({ ...update, $setOnInsert: {}, publishedAt: new Date() })
  }
  next()
})

postSchema.index({ status: 1, publishedAt: -1 })
postSchema.index({ tags: 1, status: 1 })
postSchema.index({ featured: 1, status: 1 })
postSchema.index({ createdAt: -1 })

const Post = mongoose.model('Post', postSchema)

export default Post
