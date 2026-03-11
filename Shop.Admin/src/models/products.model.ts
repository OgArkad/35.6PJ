import axios from 'axios';
import dotenv from 'dotenv';

dotenv.config();

const API_BASE = `${process.env.API_BASE_URL || 'http://localhost:3000'}/api`;

export interface IProduct {
  product_id: string;
  title: string;
  description: string | null;
  price: number | null;
}

export interface IProductWithCount extends IProduct {
  comment_count: number;
}

export interface IProductImage {
  image_id: string;
  product_id: string;
  url: string;
}

export interface IComment {
  comment_id: string;
  product_id: string;
  title: string | null;
  email: string | null;
  body: string | null;
}

export interface ISimilarPair {
  product_id: string;
  similar_product_id: string;
}

// ─── Products ────────────────────────────────────────────────────────────────

export const getAllProducts = async (): Promise<IProductWithCount[]> => {
  const { data } = await axios.get<IProductWithCount[]>(`${API_BASE}/products`);
  return data;
};

export const getProductById = async (id: string): Promise<IProduct> => {
  const { data } = await axios.get<IProduct>(`${API_BASE}/products/${id}`);
  return data;
};

export const createProduct = async (
  title: string,
  description: string | null,
  price: number | null
): Promise<IProduct> => {
  const { data } = await axios.post<IProduct>(`${API_BASE}/products`, {
    title,
    description,
    price,
  });
  return data;
};

export const updateProduct = async (
  id: string,
  data: { title?: string; description?: string | null; price?: number | null }
): Promise<void> => {
  await axios.patch(`${API_BASE}/products/${id}`, data);
};

export const deleteProduct = async (id: string): Promise<void> => {
  await axios.delete(`${API_BASE}/products/${id}`);
};

// ─── Similar Products ─────────────────────────────────────────────────────────

export const getSimilarProducts = async (productId: string): Promise<IProduct[]> => {
  const { data } = await axios.get<IProduct[]>(`${API_BASE}/products/${productId}/similar`);
  return data;
};

export const addSimilarProducts = async (pairs: ISimilarPair[]): Promise<void> => {
  await axios.post(`${API_BASE}/products/similar`, { pairs });
};

export const deleteSimilarProducts = async (ids: string[]): Promise<void> => {
  await axios.delete(`${API_BASE}/products/similar`, { data: { ids } });
};

// ─── Images ──────────────────────────────────────────────────────────────────

export const getProductImages = async (productId: string): Promise<IProductImage[]> => {
  const { data } = await axios.get<IProductImage[]>(`${API_BASE}/products/${productId}/images`);
  return data;
};

export const addProductImage = async (productId: string, url: string): Promise<void> => {
  await axios.post(`${API_BASE}/products/${productId}/images`, { url });
};

export const deleteProductImage = async (productId: string, imageId: string): Promise<void> => {
  await axios.delete(`${API_BASE}/products/${productId}/images/${imageId}`);
};

// ─── Comments ─────────────────────────────────────────────────────────────────

export const getProductComments = async (productId: string): Promise<IComment[]> => {
  const { data } = await axios.get<IComment[]>(`${API_BASE}/products/${productId}/comments`);
  return data;
};

export const deleteProductComment = async (productId: string, commentId: string): Promise<void> => {
  await axios.delete(`${API_BASE}/products/${productId}/comments/${commentId}`);
};
