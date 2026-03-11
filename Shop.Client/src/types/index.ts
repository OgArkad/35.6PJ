export interface IProduct {
  product_id: string;
  title: string;
  description: string | null;
  price: number | null;
  comment_count?: number;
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

export interface IProductStats {
  count: number;
  totalPrice: number;
}

export interface IProductDetail extends IProduct {
  images: IProductImage[];
  comments: IComment[];
  similarProducts: IProduct[];
}
