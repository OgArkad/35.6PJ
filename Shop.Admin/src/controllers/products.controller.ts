import { Request, Response } from 'express';
import * as ProductsModel from '../models/products.model';

// ─── Product List ─────────────────────────────────────────────────────────────

export const index = async (req: Request, res: Response): Promise<void> => {
  try {
    const products = await ProductsModel.getAllProducts();
    res.render('products/index', {
      title: 'Products — Shop Admin',
      products,
      success: req.query.success || null,
    });
  } catch (err) {
    res.status(500).send('Failed to load products: ' + String(err));
  }
};

// ─── Product Detail / Edit ────────────────────────────────────────────────────

export const show = async (req: Request, res: Response): Promise<void> => {
  try {
    const [product, images, comments, similarProducts, allProducts] = await Promise.all([
      ProductsModel.getProductById(req.params.id),
      ProductsModel.getProductImages(req.params.id),
      ProductsModel.getProductComments(req.params.id),
      ProductsModel.getSimilarProducts(req.params.id),
      ProductsModel.getAllProducts(),
    ]);

    const similarIds = new Set(similarProducts.map((p) => p.product_id));

    // Other products = all products minus current product and those already similar
    const otherProducts = allProducts.filter(
      (p) => p.product_id !== req.params.id && !similarIds.has(p.product_id)
    );

    res.render('products/product', {
      title: `${product.title} — Shop Admin`,
      product,
      images,
      comments,
      similarProducts,
      otherProducts,
      success: req.query.success || null,
      error: req.query.error || null,
    });
  } catch (err) {
    res.status(500).send('Failed to load product: ' + String(err));
  }
};

// ─── Save Product Changes ─────────────────────────────────────────────────────

export const update = async (req: Request, res: Response): Promise<void> => {
  const { id } = req.params;
  try {
    const {
      title,
      description,
      price,
      deleteImages,
      deleteComments,
      deleteSimilar,
      addSimilar,
      newImageUrl,
    } = req.body;

    // 1. Update product fields
    await ProductsModel.updateProduct(id, {
      title,
      description: description || null,
      price: price ? parseFloat(price) : null,
    });

    // 2. Delete images
    const imagesToDelete: string[] = toArray(deleteImages);
    for (const imageId of imagesToDelete) {
      await ProductsModel.deleteProductImage(id, imageId);
    }

    // 3. Add new image
    if (newImageUrl && newImageUrl.trim()) {
      await ProductsModel.addProductImage(id, newImageUrl.trim());
    }

    // 4. Delete comments
    const commentsToDelete: string[] = toArray(deleteComments);
    for (const commentId of commentsToDelete) {
      await ProductsModel.deleteProductComment(id, commentId);
    }

    // 5 & 6. Handle similar products
    // Strategy: delete ALL connections for current product, then re-add correct set
    const similarToRemove: string[] = toArray(deleteSimilar);
    const similarToAdd: string[] = toArray(addSimilar);

    if (similarToRemove.length > 0 || similarToAdd.length > 0) {
      // Get current similar before deleting
      const currentSimilar = await ProductsModel.getSimilarProducts(id);
      const currentSimilarIds = currentSimilar.map((p) => p.product_id);

      // Delete all current connections for this product
      await ProductsModel.deleteSimilarProducts([id]);

      // Compute final set: current - removed + added (deduplicated)
      const finalIds = [
        ...currentSimilarIds.filter((sid) => !similarToRemove.includes(sid)),
        ...similarToAdd,
      ];
      const uniqueIds = [...new Set(finalIds)].filter((sid) => sid !== id);

      if (uniqueIds.length > 0) {
        const pairs = uniqueIds.map((sid) => ({
          product_id: id,
          similar_product_id: sid,
        }));
        await ProductsModel.addSimilarProducts(pairs);
      }
    }

    res.redirect(`/admin/products/${id}?success=1`);
  } catch (err) {
    console.error('Update error:', err);
    res.redirect(`/admin/products/${id}?error=Failed+to+save+changes`);
  }
};

// ─── Delete Product ───────────────────────────────────────────────────────────

export const remove = async (req: Request, res: Response): Promise<void> => {
  try {
    await ProductsModel.deleteProduct(req.params.id);
    res.redirect('/admin/products?success=Product+deleted');
  } catch (err) {
    res.redirect(`/admin/products/${req.params.id}?error=Failed+to+delete+product`);
  }
};

// ─── New Product ──────────────────────────────────────────────────────────────

export const newProductForm = (_req: Request, res: Response): void => {
  res.render('products/new-product', {
    title: 'Add Product — Shop Admin',
    error: null,
  });
};

export const createProduct = async (req: Request, res: Response): Promise<void> => {
  const { title, description, price } = req.body;
  if (!title || !title.trim()) {
    res.render('products/new-product', {
      title: 'Add Product — Shop Admin',
      error: 'Title is required',
    });
    return;
  }
  try {
    const product = await ProductsModel.createProduct(
      title.trim(),
      description?.trim() || null,
      price ? parseFloat(price) : null
    );
    res.redirect(`/admin/products/${product.product_id}?success=1`);
  } catch (err) {
    res.render('products/new-product', {
      title: 'Add Product — Shop Admin',
      error: 'Failed to create product: ' + String(err),
    });
  }
};

// ─── Helpers ──────────────────────────────────────────────────────────────────

function toArray(value: string | string[] | undefined): string[] {
  if (!value) return [];
  return Array.isArray(value) ? value : [value];
}
