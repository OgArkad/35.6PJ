import { Router } from 'express';
import * as ProductsController from '../controllers/products.controller';
import {
  createProductValidator,
  updateProductValidator,
  addSimilarValidator,
  deleteSimilarValidator,
  addImageValidator,
  addCommentValidator,
} from '../validators/products.validator';

const router = Router();

// ─── Stats (must be before /:id) ────────────────────────────────────────────
router.get('/stats', ProductsController.getStats);

// ─── Similar (must be before /:id) ──────────────────────────────────────────
router.post('/similar', addSimilarValidator, ProductsController.addSimilar);
router.delete('/similar', deleteSimilarValidator, ProductsController.deleteSimilar);

// ─── Products CRUD ──────────────────────────────────────────────────────────
router.get('/', ProductsController.getAll);
router.post('/', createProductValidator, ProductsController.create);
router.get('/:id', ProductsController.getOne);
router.patch('/:id', updateProductValidator, ProductsController.update);
router.delete('/:id', ProductsController.remove);

// ─── Similar for specific product ───────────────────────────────────────────
router.get('/:id/similar', ProductsController.getSimilar);

// ─── Images ─────────────────────────────────────────────────────────────────
router.get('/:id/images', ProductsController.getImages);
router.post('/:id/images', addImageValidator, ProductsController.addImage);
router.delete('/:id/images/:imageId', ProductsController.deleteImage);

// ─── Comments ────────────────────────────────────────────────────────────────
router.get('/:id/comments', ProductsController.getComments);
router.post('/:id/comments', addCommentValidator, ProductsController.addComment);
router.delete('/:id/comments/:commentId', ProductsController.deleteComment);

export default router;
