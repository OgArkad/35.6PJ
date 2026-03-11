import { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Tag,
  MessageSquare,
  Image as ImageIcon,
  AlertCircle,
  Layers,
} from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../store';
import { loadProductDetail, clearCurrentProduct } from '../store/productsSlice';
import Loader from '../components/Loader';
import CommentForm from '../components/CommentForm';

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { currentProduct, currentImages, currentComments, similarProducts, detailLoading, error } =
    useAppSelector((s) => s.products);

  useEffect(() => {
    if (id) dispatch(loadProductDetail(id));
    return () => {
      dispatch(clearCurrentProduct());
    };
  }, [id, dispatch]);

  if (detailLoading) return <Loader text="Loading product…" />;

  if (error || (!detailLoading && !currentProduct)) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 text-slate-500">
        <AlertCircle size={40} className="text-red-400" />
        <p className="font-medium">Product not found</p>
        <button
          onClick={() => navigate('/products-list')}
          className="text-sm text-slate-600 underline"
        >
          Back to list
        </button>
      </div>
    );
  }

  if (!currentProduct) return null;

  const coverImage = currentImages[0];
  const otherImages = currentImages.slice(1);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-slate-900 text-white px-4 py-4 sticky top-0 z-10 shadow">
        <div className="max-w-5xl mx-auto flex items-center gap-4">
          <Link
            to="/products-list"
            className="flex items-center gap-1 text-slate-400 hover:text-white transition-colors text-sm"
          >
            <ArrowLeft size={16} />
            Back
          </Link>
          <h1 className="font-bold text-lg truncate">{currentProduct.title}</h1>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* ── Left: Images ──────────────────────────────────── */}
          <div className="lg:col-span-1 space-y-4">
            {/* Cover image */}
            <div className="bg-white border border-slate-200 rounded-xl overflow-hidden aspect-square">
              {coverImage ? (
                <img
                  src={coverImage.url}
                  alt={currentProduct.title}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src =
                      `https://picsum.photos/seed/${currentProduct.product_id}/400/400`;
                  }}
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center text-slate-300">
                  <ImageIcon size={48} />
                  <p className="text-sm mt-2">No image</p>
                  <img
                    src={`https://picsum.photos/seed/${currentProduct.product_id}/400/400?grayscale`}
                    alt={currentProduct.title}
                    className="absolute inset-0 w-full h-full object-cover opacity-30"
                  />
                </div>
              )}
            </div>

            {/* Other images */}
            {otherImages.length > 0 && (
              <div>
                <p className="text-xs font-medium text-slate-500 mb-2 uppercase tracking-wide">
                  More images
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {otherImages.map((img) => (
                    <div
                      key={img.image_id}
                      className="aspect-square rounded-lg overflow-hidden border border-slate-200"
                    >
                      <img
                        src={img.url}
                        alt=""
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src =
                            'https://picsum.photos/100/100?grayscale';
                        }}
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* ── Right: Details ─────────────────────────────────── */}
          <div className="lg:col-span-2 space-y-6">
            {/* Product info */}
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <h2 className="text-2xl font-bold text-slate-800 mb-2">
                {currentProduct.title}
              </h2>

              {currentProduct.price !== null && (
                <div className="flex items-center gap-2 mb-4">
                  <Tag size={16} className="text-slate-400" />
                  <span className="text-2xl font-bold text-slate-800">
                    {Number(currentProduct.price).toLocaleString('ru-RU', {
                      minimumFractionDigits: 2,
                    })}
                  </span>
                </div>
              )}

              {currentProduct.description && (
                <p className="text-slate-600 leading-relaxed">{currentProduct.description}</p>
              )}
            </div>

            {/* Similar products */}
            {similarProducts.length > 0 && (
              <div className="bg-white border border-slate-200 rounded-xl p-5">
                <div className="flex items-center gap-2 mb-4">
                  <Layers size={16} className="text-slate-500" />
                  <h3 className="font-semibold text-slate-800">
                    Похожие товары ({similarProducts.length})
                  </h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {similarProducts.map((sp) => (
                    <Link
                      key={sp.product_id}
                      to={`/${sp.product_id}`}
                      className="flex items-center gap-3 p-3 border border-slate-100 rounded-lg hover:border-slate-300 hover:bg-slate-50 transition-colors"
                    >
                      <img
                        src={`https://picsum.photos/seed/${sp.product_id}/60/60`}
                        alt={sp.title}
                        className="w-10 h-10 rounded-lg object-cover flex-shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="font-medium text-slate-800 text-sm truncate">{sp.title}</p>
                        {sp.price !== null && (
                          <p className="text-slate-500 text-xs">
                            {Number(sp.price).toLocaleString('ru-RU', { minimumFractionDigits: 2 })}
                          </p>
                        )}
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Comments */}
            <div className="bg-white border border-slate-200 rounded-xl p-5">
              <div className="flex items-center gap-2 mb-4">
                <MessageSquare size={16} className="text-slate-500" />
                <h3 className="font-semibold text-slate-800">
                  Комментарии ({currentComments.length})
                </h3>
              </div>

              {currentComments.length === 0 ? (
                <p className="text-slate-400 text-sm">No comments yet. Be the first!</p>
              ) : (
                <div className="space-y-3 mb-5">
                  {currentComments.map((comment) => (
                    <div
                      key={comment.comment_id}
                      className="border border-slate-100 rounded-lg p-4"
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-semibold text-sm text-slate-800">
                          {comment.title || '—'}
                        </span>
                        {comment.email && (
                          <span className="text-xs text-slate-400">{comment.email}</span>
                        )}
                      </div>
                      {comment.body && (
                        <p className="text-slate-600 text-sm">{comment.body}</p>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {/* Comment form */}
              {currentProduct && <CommentForm productId={currentProduct.product_id} />}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
