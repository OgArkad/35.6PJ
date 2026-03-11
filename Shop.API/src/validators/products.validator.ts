import { body, param } from 'express-validator';

export const createProductValidator = [
  body('title')
    .trim()
    .notEmpty().withMessage('Title is required')
    .isLength({ max: 255 }).withMessage('Title must be at most 255 characters'),
  body('description')
    .optional({ nullable: true })
    .isString().withMessage('Description must be a string'),
  body('price')
    .optional({ nullable: true })
    .isFloat({ min: 0 }).withMessage('Price must be a non-negative number'),
];

export const updateProductValidator = [
  param('id').notEmpty().withMessage('Product ID is required'),
  body('title')
    .optional()
    .trim()
    .notEmpty().withMessage('Title cannot be empty')
    .isLength({ max: 255 }).withMessage('Title must be at most 255 characters'),
  body('price')
    .optional({ nullable: true })
    .isFloat({ min: 0 }).withMessage('Price must be a non-negative number'),
];

export const addSimilarValidator = [
  body('pairs')
    .isArray({ min: 1 }).withMessage('pairs must be a non-empty array'),
  body('pairs.*.product_id')
    .notEmpty().withMessage('Each pair must have product_id')
    .isString().withMessage('product_id must be a string'),
  body('pairs.*.similar_product_id')
    .notEmpty().withMessage('Each pair must have similar_product_id')
    .isString().withMessage('similar_product_id must be a string')
    .custom((value, { req }) => {
      // A product cannot be similar to itself
      const index = Number((req as any).body.pairs?.findIndex(
        (p: any) => p.similar_product_id === value && p.product_id === value
      ));
      if (index !== -1) throw new Error('A product cannot be similar to itself');
      return true;
    }),
];

export const deleteSimilarValidator = [
  body('ids')
    .isArray({ min: 1 }).withMessage('ids must be a non-empty array'),
  body('ids.*')
    .notEmpty().withMessage('Each id must be a non-empty string')
    .isString().withMessage('Each id must be a string'),
];

export const addImageValidator = [
  param('id').notEmpty().withMessage('Product ID is required'),
  body('url')
    .notEmpty().withMessage('URL is required')
    .isURL().withMessage('URL must be a valid URL'),
];

export const addCommentValidator = [
  param('id').notEmpty().withMessage('Product ID is required'),
  body('title').optional().isString().isLength({ max: 255 }),
  body('email').optional().isEmail().withMessage('Must be a valid email'),
  body('body').optional().isString(),
];
