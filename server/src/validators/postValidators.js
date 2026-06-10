import { body } from 'express-validator'

export const createPostValidators = [
  body('title')
    .trim()
    .notEmpty().withMessage('Title is required')
    .isLength({ max: 200 }).withMessage('Title must be 200 characters or fewer'),

  body('slug')
    .trim()
    .notEmpty().withMessage('Slug is required')
    .matches(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
    .withMessage('Slug must be lowercase letters, numbers, and hyphens only'),

  body('excerpt')
    .trim()
    .notEmpty().withMessage('Excerpt is required')
    .isLength({ max: 500 }).withMessage('Excerpt must be 500 characters or fewer'),

  body('content')
    .trim()
    .notEmpty().withMessage('Content is required'),

  body('status')
    .optional()
    .isIn(['draft', 'published']).withMessage('Status must be draft or published'),

  body('tags')
    .optional()
    .isArray().withMessage('Tags must be an array'),

  body('featured')
    .optional()
    .isBoolean().withMessage('Featured must be a boolean'),
]

export const updatePostValidators = [
  body('title')
    .optional()
    .trim()
    .isLength({ min: 1, max: 200 }).withMessage('Title must be 1–200 characters'),

  body('slug')
    .optional()
    .trim()
    .matches(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
    .withMessage('Slug must be lowercase letters, numbers, and hyphens only'),

  body('excerpt')
    .optional()
    .trim()
    .isLength({ max: 500 }).withMessage('Excerpt must be 500 characters or fewer'),

  body('status')
    .optional()
    .isIn(['draft', 'published']).withMessage('Status must be draft or published'),

  body('tags')
    .optional()
    .isArray().withMessage('Tags must be an array'),

  body('featured')
    .optional()
    .isBoolean().withMessage('Featured must be a boolean'),
]
