import { RowDataPacket } from 'mysql2';
import { randomUUID } from 'crypto';
import pool from '../database/connection';
import {
  IProduct,
  IProductWithCount,
  IProductImage,
  IComment,
  ISimilarPair,
  IProductStats,
} from '../types';

// ─── Products ────────────────────────────────────────────────────────────────

export const getAllProducts = async (): Promise<IProductWithCount[]> => {
  const [rows] = await pool.query<RowDataPacket[]>(`
    SELECT p.*, COUNT(c.comment_id) AS comment_count
    FROM products p
    LEFT JOIN comments c ON p.product_id = c.product_id
    GROUP BY p.product_id
    ORDER BY p.title
  `);
  return rows as IProductWithCount[];
};

export const getProductStats = async (): Promise<IProductStats> => {
  const [rows] = await pool.query<RowDataPacket[]>(
    'SELECT COUNT(*) AS count, COALESCE(SUM(price), 0) AS totalPrice FROM products'
  );
  const row = rows[0];
  return { count: Number(row.count), totalPrice: Number(row.totalPrice) };
};

export const getProductById = async (id: string): Promise<IProduct | null> => {
  const [rows] = await pool.query<RowDataPacket[]>(
    'SELECT * FROM products WHERE product_id = ?',
    [id]
  );
  return rows.length > 0 ? (rows[0] as IProduct) : null;
};

export const createProduct = async (
  title: string,
  description: string | null,
  price: number | null
): Promise<IProduct> => {
  const id = randomUUID();
  await pool.query(
    'INSERT INTO products (product_id, title, description, price) VALUES (?, ?, ?, ?)',
    [id, title, description, price]
  );
  return { product_id: id, title, description, price };
};

export const updateProduct = async (
  id: string,
  data: Partial<Omit<IProduct, 'product_id'>>
): Promise<void> => {
  const fields = Object.keys(data).map((k) => `${k} = ?`).join(', ');
  const values = [...Object.values(data), id];
  await pool.query(`UPDATE products SET ${fields} WHERE product_id = ?`, values);
};

/** Deletes product; FK ON DELETE CASCADE handles images/comments/similar_products */
export const deleteProduct = async (id: string): Promise<void> => {
  // Remove similar_products rows (bidirectional) before deleting the product
  await pool.query(
    'DELETE FROM similar_products WHERE product_id = ? OR similar_product_id = ?',
    [id, id]
  );
  await pool.query('DELETE FROM products WHERE product_id = ?', [id]);
};

// ─── Similar Products ─────────────────────────────────────────────────────────

/**
 * Returns products similar to the given product_id.
 * Query is bidirectional: looks in both columns of the similar_products table.
 */
export const getSimilarProducts = async (productId: string): Promise<IProduct[]> => {
  const [rows] = await pool.query<RowDataPacket[]>(
    `SELECT p.*
     FROM products p
     WHERE p.product_id IN (
       SELECT similar_product_id FROM similar_products WHERE product_id = ?
       UNION
       SELECT product_id FROM similar_products WHERE similar_product_id = ?
     )`,
    [productId, productId]
  );
  return rows as IProduct[];
};

/** Inserts pairs; uses INSERT IGNORE to skip duplicates */
export const addSimilarProducts = async (pairs: ISimilarPair[]): Promise<void> => {
  for (const pair of pairs) {
    await pool.query(
      'INSERT IGNORE INTO similar_products (product_id, similar_product_id) VALUES (?, ?)',
      [pair.product_id, pair.similar_product_id]
    );
  }
};

/**
 * Deletes ALL similar_products rows where any of the given ids appears
 * in either the product_id or similar_product_id column.
 */
export const deleteSimilarProducts = async (ids: string[]): Promise<void> => {
  if (ids.length === 0) return;
  const placeholders = ids.map(() => '?').join(', ');
  await pool.query(
    `DELETE FROM similar_products
     WHERE product_id IN (${placeholders}) OR similar_product_id IN (${placeholders})`,
    [...ids, ...ids]
  );
};

// ─── Images ──────────────────────────────────────────────────────────────────

export const getProductImages = async (productId: string): Promise<IProductImage[]> => {
  const [rows] = await pool.query<RowDataPacket[]>(
    'SELECT * FROM product_images WHERE product_id = ?',
    [productId]
  );
  return rows as IProductImage[];
};

export const addProductImage = async (
  productId: string,
  url: string
): Promise<IProductImage> => {
  const id = randomUUID();
  await pool.query(
    'INSERT INTO product_images (image_id, product_id, url) VALUES (?, ?, ?)',
    [id, productId, url]
  );
  return { image_id: id, product_id: productId, url };
};

export const deleteProductImage = async (imageId: string): Promise<void> => {
  await pool.query('DELETE FROM product_images WHERE image_id = ?', [imageId]);
};

// ─── Comments ─────────────────────────────────────────────────────────────────

export const getProductComments = async (productId: string): Promise<IComment[]> => {
  const [rows] = await pool.query<RowDataPacket[]>(
    'SELECT * FROM comments WHERE product_id = ? ORDER BY comment_id',
    [productId]
  );
  return rows as IComment[];
};

export const addProductComment = async (
  productId: string,
  title: string,
  email: string,
  body: string
): Promise<IComment> => {
  const id = randomUUID();
  await pool.query(
    'INSERT INTO comments (comment_id, product_id, title, email, body) VALUES (?, ?, ?, ?, ?)',
    [id, productId, title, email, body]
  );
  return { comment_id: id, product_id: productId, title, email, body };
};

export const deleteProductComment = async (commentId: string): Promise<void> => {
  await pool.query('DELETE FROM comments WHERE comment_id = ?', [commentId]);
};
