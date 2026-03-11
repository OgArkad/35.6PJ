import { Search, SlidersHorizontal, X } from 'lucide-react';

interface FilterState {
  search: string;
  minPrice: string;
  maxPrice: string;
}

interface ProductFilterProps {
  filters: FilterState;
  onChange: (filters: FilterState) => void;
}

export default function ProductFilter({ filters, onChange }: ProductFilterProps) {
  const hasFilters = filters.search || filters.minPrice || filters.maxPrice;

  const reset = () => onChange({ search: '', minPrice: '', maxPrice: '' });

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm">
      <div className="flex items-center gap-2 mb-3">
        <SlidersHorizontal size={16} className="text-slate-500" />
        <span className="text-sm font-medium text-slate-700">Filter</span>
        {hasFilters && (
          <button
            onClick={reset}
            className="ml-auto flex items-center gap-1 text-xs text-slate-400 hover:text-slate-600 transition-colors"
          >
            <X size={12} /> Reset
          </button>
        )}
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        {/* Search */}
        <div className="relative flex-grow">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search by name…"
            value={filters.search}
            onChange={(e) => onChange({ ...filters, search: e.target.value })}
            className="w-full pl-8 pr-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-800/20 focus:border-slate-400"
          />
        </div>

        {/* Price range */}
        <div className="flex items-center gap-2">
          <input
            type="number"
            placeholder="Price from"
            value={filters.minPrice}
            min={0}
            onChange={(e) => onChange({ ...filters, minPrice: e.target.value })}
            className="w-28 px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-800/20 focus:border-slate-400"
          />
          <span className="text-slate-400 text-sm">–</span>
          <input
            type="number"
            placeholder="Price to"
            value={filters.maxPrice}
            min={0}
            onChange={(e) => onChange({ ...filters, maxPrice: e.target.value })}
            className="w-28 px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-800/20 focus:border-slate-400"
          />
        </div>
      </div>
    </div>
  );
}
