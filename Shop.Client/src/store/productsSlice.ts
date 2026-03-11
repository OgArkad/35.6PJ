import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import type { IProduct, IProductStats, IProductImage, IComment } from '../types';
import * as api from '../api/products';

interface ProductsState {
  products: IProduct[];
  stats: IProductStats | null;
  currentProduct: IProduct | null;
  currentImages: IProductImage[];
  currentComments: IComment[];
  similarProducts: IProduct[];
  loading: boolean;
  detailLoading: boolean;
  error: string | null;
}

const initialState: ProductsState = {
  products: [],
  stats: null,
  currentProduct: null,
  currentImages: [],
  currentComments: [],
  similarProducts: [],
  loading: false,
  detailLoading: false,
  error: null,
};

// ─── Thunks ──────────────────────────────────────────────────────────────────

export const loadProducts = createAsyncThunk('products/loadAll', async () => {
  return await api.fetchProducts();
});

export const loadStats = createAsyncThunk('products/loadStats', async () => {
  return await api.fetchProductStats();
});

export const loadProductDetail = createAsyncThunk(
  'products/loadDetail',
  async (id: string) => {
    const [product, images, comments, similar] = await Promise.all([
      api.fetchProductById(id),
      api.fetchProductImages(id),
      api.fetchProductComments(id),
      api.fetchSimilarProducts(id),
    ]);
    return { product, images, comments, similar };
  }
);

export const submitComment = createAsyncThunk(
  'products/submitComment',
  async ({
    productId,
    comment,
  }: {
    productId: string;
    comment: { title: string; email: string; body: string };
  }) => {
    return await api.postComment(productId, comment);
  }
);

// ─── Slice ────────────────────────────────────────────────────────────────────

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    clearCurrentProduct(state) {
      state.currentProduct = null;
      state.currentImages = [];
      state.currentComments = [];
      state.similarProducts = [];
    },
  },
  extraReducers: (builder) => {
    // Load all products
    builder
      .addCase(loadProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loadProducts.fulfilled, (state, action: PayloadAction<IProduct[]>) => {
        state.loading = false;
        state.products = action.payload;
      })
      .addCase(loadProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message ?? 'Failed to load products';
      });

    // Load stats
    builder
      .addCase(loadStats.fulfilled, (state, action: PayloadAction<IProductStats>) => {
        state.stats = action.payload;
      });

    // Load product detail
    builder
      .addCase(loadProductDetail.pending, (state) => {
        state.detailLoading = true;
        state.error = null;
      })
      .addCase(loadProductDetail.fulfilled, (state, action) => {
        state.detailLoading = false;
        const { product, images, comments, similar } = action.payload;
        state.currentProduct = product;
        state.currentImages = images;
        state.currentComments = comments;
        state.similarProducts = similar;
      })
      .addCase(loadProductDetail.rejected, (state, action) => {
        state.detailLoading = false;
        state.error = action.error.message ?? 'Failed to load product';
      });

    // Submit comment
    builder.addCase(submitComment.fulfilled, (state, action: PayloadAction<IComment>) => {
      state.currentComments.push(action.payload);
    });
  },
});

export const { clearCurrentProduct } = productsSlice.actions;
export default productsSlice.reducer;
