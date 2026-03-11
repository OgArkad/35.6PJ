import { Request, Response } from 'express';
import { validationResult } from 'express-validator';
import * as ProductsModel from '../models/products.model';

// ─── Products ────────────────────────────────────────────────────────────────

export const getAll = async (req: Request, res: Response): Promise<void> => {
  try {
    const products = await ProductsModel.getAllProducts();
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch products', details: String(err) });
  }
};

export const getStats = async (_req: Request, res: Response): Promise<void> => {
  try {
    const stats = await ProductsModel.getProductStats();
    res.json(stats);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch stats', details: String(err) });
  }
};

export const getOne = async (req: Request, res: Response): Promise<void> => {
  try {
    const product = await ProductsModel.getProductById(req.params.id);
    if (!product) {
      res.status(404).json({ error: 'Product not found' });
      return;
    }
    res.json(product);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch product', details: String(err) });
  }
};

export const create = async (req: Request, res: Response): Promise<void> => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    res.status(400).json({ errors: errors.array() });
    return;
  }
  try {
    const { title, description = null, price = null } = req.body;
    const product = await ProductsModel.createProduct(
      title,
      description,
      price !== null ? parseFloat(price) : null
    );
    // Return the created product (IProduct) with status 201
    res.status(201).json(product);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create product', details: String(err) });
  }
};

export const update = async (req: Request, res: Response): Promise<void> => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    res.status(400).json({ errors: errors.array() });
    return;
  }
  try {
    const product = await ProductsModel.getProductById(req.params.id);
    if (!product) {
      res.status(404).json({ error: 'Product not found' });
      return;
    }
    const { title, description, price } = req.body;
    const updateData: Record<string, string | number | null> = {};
    if (title !== undefined) updateData.title = title;
    if (description !== undefined) updateData.description = description;
    if (price !== undefined) updateData.price = price !== null ? parseFloat(price) : null;
    await ProductsModel.updateProduct(req.params.id, updateData);
    res.json({ message: 'Product updated successfully' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to update product', details: String(err) });
  }
};

export const remove = async (req: Request, res: Response): Promise<void> => {
  try {
    const product = await ProductsModel.getProductById(req.params.id);
    if (!product) {
      res.status(404).json({ error: 'Product not found' });
      return;
    }
    await ProductsModel.deleteProduct(req.params.id);
    res.json({ message: 'Product deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete product', details: String(err) });
  }
};

// ─── Similar Products ─────────────────────────────────────────────────────────

export const getSimilar = async (req: Request, res: Response): Promise<void> => {
  try {
    const product = await ProductsModel.getProductById(req.params.id);
    if (!product) {
      res.status(404).json({ error: 'Product not found' });
      return;
    }
    const similar = await ProductsModel.getSimilarProducts(req.params.id);
    res.json(similar);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch similar products', details: String(err) });
  }
};

export const addSimilar = async (req: Request, res: Response): Promise<void> => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    res.status(400).json({ errors: errors.array() });
    return;
  }
  try {
    const { pairs } = req.body;
    await ProductsModel.addSimilarProducts(pairs);
    res.status(201).json({ message: 'Similar products added successfully' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to add similar products', details: String(err) });
  }
};

export const deleteSimilar = async (req: Request, res: Response): Promise<void> => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    res.status(400).json({ errors: errors.array() });
    return;
  }
  try {
    const { ids } = req.body;
    await ProductsModel.deleteSimilarProducts(ids);
    res.json({ message: 'Similar product connections deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete similar products', details: String(err) });
  }
};

// ─── Images ──────────────────────────────────────────────────────────────────

export const getImages = async (req: Request, res: Response): Promise<void> => {
  try {
    const images = await ProductsModel.getProductImages(req.params.id);
    res.json(images);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch images', details: String(err) });
  }
};

export const addImage = async (req: Request, res: Response): Promise<void> => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    res.status(400).json({ errors: errors.array() });
    return;
  }
  try {
    const image = await ProductsModel.addProductImage(req.params.id, req.body.url);
    res.status(201).json(image);
  } catch (err) {
    res.status(500).json({ error: 'Failed to add image', details: String(err) });
  }
};

export const deleteImage = async (req: Request, res: Response): Promise<void> => {
  try {
    await ProductsModel.deleteProductImage(req.params.imageId);
    res.json({ message: 'Image deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete image', details: String(err) });
  }
};

// ─── Comments ─────────────────────────────────────────────────────────────────

export const getComments = async (req: Request, res: Response): Promise<void> => {
  try {
    const comments = await ProductsModel.getProductComments(req.params.id);
    res.json(comments);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch comments', details: String(err) });
  }
};

export const addComment = async (req: Request, res: Response): Promise<void> => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    res.status(400).json({ errors: errors.array() });
    return;
  }
  try {
    const { title = null, email = null, body = null } = req.body;
    const comment = await ProductsModel.addProductComment(
      req.params.id,
      title,
      email,
      body
    );
    res.status(201).json(comment);
  } catch (err) {
    res.status(500).json({ error: 'Failed to add comment', details: String(err) });
  }
};

export const deleteComment = async (req: Request, res: Response): Promise<void> => {
  try {
    await ProductsModel.deleteProductComment(req.params.commentId);
    res.json({ message: 'Comment deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete comment', details: String(err) });
  }
};
