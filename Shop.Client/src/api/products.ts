import client from './client';
import type { IProduct, IProductStats, IProductImage, IComment } from '../types';

export const fetchProducts = async (): Promise<IProduct[]> => {
  const { data } = await client.get<IProduct[]>('/products');
  return data;
};

export const fetchProductStats = async (): Promise<IProductStats> => {
  const { data } = await client.get<IProductStats>('/products/stats');
  return data;
};

export const fetchProductById = async (id: string): Promise<IProduct> => {
  const { data } = await client.get<IProduct>(`/products/${id}`);
  return data;
};

export const fetchProductImages = async (id: string): Promise<IProductImage[]> => {
  const { data } = await client.get<IProductImage[]>(`/products/${id}/images`);
  return data;
};

export const fetchProductComments = async (id: string): Promise<IComment[]> => {
  const { data } = await client.get<IComment[]>(`/products/${id}/comments`);
  return data;
};

export const fetchSimilarProducts = async (id: string): Promise<IProduct[]> => {
  const { data } = await client.get<IProduct[]>(`/products/${id}/similar`);
  return data;
};

export const postComment = async (
  productId: string,
  comment: { title: string; email: string; body: string }
): Promise<IComment> => {
  const { data } = await client.post<IComment>(`/products/${productId}/comments`, comment);
  return data;
};
