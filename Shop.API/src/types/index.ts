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

export interface IProductStats {
  count: number;
  totalPrice: number;
}

// Extend express-session
declare module 'express-session' {
  interface SessionData {
    authenticated: boolean;
  }
}

// Type declaration for express-ejs-layouts (no @types package available)
declare module 'express-ejs-layouts';
