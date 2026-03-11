import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, List, ExternalLink, TrendingUp } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../store';
import { loadStats } from '../store/productsSlice';
import Loader from '../components/Loader';

export default function HomePage() {
  const dispatch = useAppDispatch();
  const { stats, loading } = useAppSelector((s) => s.products);

  useEffect(() => {
    dispatch(loadStats());
  }, [dispatch]);

  const formatPrice = (price: number) =>
    price.toLocaleString('ru-RU', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 flex flex-col items-center justify-center px-4 py-16">
      {/* Logo / Brand */}
      <div className="flex items-center gap-3 mb-3">
        <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center">
          <ShoppingBag size={26} className="text-white" />
        </div>
        <h1 className="text-4xl font-bold text-white tracking-tight">Shop.Client</h1>
      </div>
      <p className="text-slate-400 text-sm mb-10 tracking-widest uppercase">
        Your smart product catalogue
      </p>

      {/* Stats Card */}
      <div className="bg-white/5 border border-white/10 backdrop-blur rounded-2xl px-8 py-6 mb-8 text-center max-w-sm w-full">
        {loading || !stats ? (
          <Loader text="Loading stats…" />
        ) : (
          <>
            <div className="flex items-center justify-center gap-2 mb-1">
              <TrendingUp size={16} className="text-emerald-400" />
              <span className="text-emerald-400 text-xs font-medium uppercase tracking-wide">
                Database overview
              </span>
            </div>
            <p className="text-white text-base leading-relaxed">
              В базе данных находится{' '}
              <span className="font-bold text-white text-xl">{stats.count}</span>{' '}
              {declension(stats.count, 'товар', 'товара', 'товаров')} общей стоимостью{' '}
              <span className="font-bold text-emerald-400 text-xl">
                {formatPrice(stats.totalPrice)}
              </span>
            </p>
          </>
        )}
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-3 w-full max-w-sm">
        <Link
          to="/products-list"
          className="flex-1 flex items-center justify-center gap-2 bg-white text-slate-800 font-semibold py-3 px-5 rounded-xl hover:bg-slate-100 transition-colors"
        >
          <List size={18} />
          Перейти к списку товаров
        </Link>
        <a
          href="/admin"
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex items-center justify-center gap-2 bg-white/10 border border-white/20 text-white font-semibold py-3 px-5 rounded-xl hover:bg-white/20 transition-colors"
        >
          <ExternalLink size={18} />
          Панель администрирования
        </a>
      </div>
    </div>
  );
}

function declension(n: number, one: string, few: string, many: string): string {
  const abs = Math.abs(n) % 100;
  const mod10 = abs % 10;
  if (abs >= 11 && abs <= 19) return many;
  if (mod10 === 1) return one;
  if (mod10 >= 2 && mod10 <= 4) return few;
  return many;
}
