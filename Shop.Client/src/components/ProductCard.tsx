import { Link } from 'react-router-dom';
import { MessageSquare, Tag } from 'lucide-react';
import type { IProduct } from '../types';

interface ProductCardProps {
  product: IProduct;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { product_id, title, price, comment_count } = product;

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden hover:shadow-md transition-shadow duration-200 flex flex-col">
      {/* Cover Image */}
      <Link to={`/${product_id}`} className="block overflow-hidden bg-slate-100 aspect-[4/3]">
        <img
          src={`https://picsum.photos/seed/${product_id}/400/300`}
          alt={title}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
          onError={(e) => {
            (e.target as HTMLImageElement).src =
              'https://picsum.photos/400/300?grayscale';
          }}
        />
      </Link>

      {/* Content */}
      <div className="p-4 flex flex-col flex-grow">
        <Link
          to={`/${product_id}`}
          className="font-semibold text-slate-800 hover:text-slate-600 transition-colors line-clamp-2 mb-auto"
        >
          {title}
        </Link>

        <div className="flex items-center justify-between mt-3 pt-3 border-t border-slate-100">
          <div className="flex items-center gap-1 text-slate-700 font-semibold">
            <Tag size={14} className="text-slate-400" />
            {price !== null ? (
              <span>{Number(price).toLocaleString('ru-RU', { minimumFractionDigits: 2 })}</span>
            ) : (
              <span className="text-slate-400 text-sm">N/A</span>
            )}
          </div>
          <div className="flex items-center gap-1 text-slate-500 text-sm">
            <MessageSquare size={14} />
            <span>{comment_count ?? 0}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
