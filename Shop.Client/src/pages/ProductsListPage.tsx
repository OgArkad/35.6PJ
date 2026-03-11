import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Package } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../store';
import { loadProducts } from '../store/productsSlice';
import ProductCard from '../components/ProductCard';
import ProductFilter from '../components/ProductFilter';
import Loader from '../components/Loader';

interface FilterState {
  search: string;
  minPrice: string;
  maxPrice: string;
}

export default function ProductsListPage() {
  const dispatch = useAppDispatch();
  const { products, loading, error } = useAppSelector((s) => s.products);

  const [filters, setFilters] = useState<FilterState>({
    search: '',
    minPrice: '',
    maxPrice: '',
  });

  useEffect(() => {
    dispatch(loadProducts());
  }, [dispatch]);

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchesSearch =
        !filters.search ||
        p.title.toLowerCase().includes(filters.search.toLowerCase());
      const matchesMin =
        !filters.minPrice ||
        (p.price !== null && Number(p.price) >= parseFloat(filters.minPrice));
      const matchesMax =
        !filters.maxPrice ||
        (p.price !== null && Number(p.price) <= parseFloat(filters.maxPrice));
      return matchesSearch && matchesMin && matchesMax;
    });
  }, [products, filters]);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-slate-900 text-white px-4 py-4 sticky top-0 z-10 shadow">
        <div className="max-w-7xl mx-auto flex items-center gap-4">
          <Link
            to="/"
            className="flex items-center gap-1 text-slate-400 hover:text-white transition-colors text-sm"
          >
            <ArrowLeft size={16} />
            Home
          </Link>
          <h1 className="font-bold text-lg">
            Список товаров
            {!loading && (
              <span className="ml-2 text-sm font-normal text-slate-400">
                ({filtered.length}{products.length !== filtered.length ? ` / ${products.length}` : ''})
              </span>
            )}
          </h1>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-6 space-y-5">
        {/* Filter */}
        <ProductFilter filters={filters} onChange={setFilters} />

        {/* Content */}
        {loading ? (
          <Loader text="Loading products…" />
        ) : error ? (
          <div className="text-center py-20 text-red-500">
            <p>Failed to load products.</p>
            <p className="text-sm mt-1">{error}</p>
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20 text-slate-400">
            <Package size={40} className="mx-auto mb-3 opacity-30" />
            <p className="font-medium">No products found</p>
            <p className="text-sm mt-1">Try adjusting your filters</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {filtered.map((product) => (
              <ProductCard key={product.product_id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
