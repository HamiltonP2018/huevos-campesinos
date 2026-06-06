import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useSearchParams } from 'react-router-dom';
import { Filter, Grid3X3, List, ChevronDown } from 'lucide-react';
import { productsService } from '../services/productsService';
import { useSearchStore } from '../store/searchStore';
import { ProductCard } from '../components/shared/ProductCard';
import { FilterPanel } from '../components/shared/FilterPanel';
import { ProductCardSkeleton } from '../components/ui/Skeleton';
import type { ProductType } from '../types/domain';

const SORT_OPTIONS = [
  { value: 'relevance', label: 'Relevancia' },
  { value: 'price_asc', label: 'Menor precio' },
  { value: 'price_desc', label: 'Mayor precio' },
  { value: 'rating', label: 'Mejor calificación' },
  { value: 'distance', label: 'Más cercanos' },
];

export default function ProductsPage() {
  const [searchParams] = useSearchParams();
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [sort, setSort] = useState('relevance');
  const [layout, setLayout] = useState<'grid' | 'list'>('grid');
  const { filters, setFilters } = useSearchStore();

  useEffect(() => {
    const typeParam = searchParams.get('type') as ProductType | null;
    if (typeParam) {
      setFilters({ productType: [typeParam] });
    }
  }, [searchParams]);

  const { data: products, isLoading } = useQuery({
    queryKey: ['products', filters],
    queryFn: () => productsService.getAll(filters),
  });

  const sorted = [...(products ?? [])].sort((a, b) => {
    if (sort === 'price_asc') return a.price - b.price;
    if (sort === 'price_desc') return b.price - a.price;
    if (sort === 'rating') return b.rating - a.rating;
    if (sort === 'distance')
      return (a.producer?.distanceKm ?? 999) - (b.producer?.distanceKm ?? 999);
    return 0;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 page-enter">
      {/* Page header */}
      <div className="mb-6">
        <h1 className="font-display font-bold text-2xl md:text-3xl text-[#1b1c1a]">Explorar Productos</h1>
        <p className="text-[#717a6b] mt-1">Huevos campesinos frescos del Cauca</p>
      </div>

      <div className="flex flex-col md:flex-row gap-6">
        {/* Sidebar — Desktop */}
        <aside className="hidden md:block w-64 shrink-0">
          <div className="bg-white rounded-2xl p-5 border border-[#e5e2df] sticky top-24">
            <FilterPanel />
          </div>
        </aside>

        {/* Main content */}
        <div className="flex-1 min-w-0">
          {/* Toolbar */}
          <div className="flex items-center justify-between mb-4 gap-3">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setShowMobileFilters(true)}
                className="md:hidden flex items-center gap-2 px-4 py-2 bg-white border border-[#c1c9b9] rounded-full text-sm font-medium text-[#41493d] hover:border-[#3b7a2e] transition-colors"
              >
                <Filter size={14} />
                Filtros
              </button>
              {!isLoading && (
                <p className="text-sm text-[#717a6b]">
                  <span className="font-semibold text-[#1b1c1a]">{sorted.length}</span> resultados
                </p>
              )}
            </div>
            <div className="flex items-center gap-2">
              <div className="relative">
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                  className="appearance-none pl-3 pr-8 py-2 bg-white border border-[#c1c9b9] rounded-full text-sm text-[#41493d] focus:border-[#3b7a2e] outline-none"
                >
                  {SORT_OPTIONS.map((o) => (
                    <option key={o.value} value={o.value}>{o.label}</option>
                  ))}
                </select>
                <ChevronDown size={14} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#717a6b] pointer-events-none" />
              </div>
              <div className="hidden sm:flex items-center gap-1 bg-[#f0edea] rounded-full p-1">
                <button
                  onClick={() => setLayout('grid')}
                  className={`p-1.5 rounded-full transition-colors ${layout === 'grid' ? 'bg-white shadow-sm text-[#226117]' : 'text-[#717a6b]'}`}
                >
                  <Grid3X3 size={14} />
                </button>
                <button
                  onClick={() => setLayout('list')}
                  className={`p-1.5 rounded-full transition-colors ${layout === 'list' ? 'bg-white shadow-sm text-[#226117]' : 'text-[#717a6b]'}`}
                >
                  <List size={14} />
                </button>
              </div>
            </div>
          </div>

          {/* Product grid */}
          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
              {Array.from({ length: 6 }).map((_, i) => <ProductCardSkeleton key={i} />)}
            </div>
          ) : sorted.length === 0 ? (
            <div className="text-center py-20">
              <div className="w-20 h-20 bg-[#f0edea] rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-4xl">🥚</span>
              </div>
              <h3 className="font-display font-semibold text-lg text-[#1b1c1a] mb-2">Sin resultados</h3>
              <p className="text-[#717a6b] text-sm mb-4">Intenta con otros filtros</p>
              <button
                onClick={() => setFilters({ productType: [], presentation: [], priceRange: [0, 50000], availability: 'any', minRating: 0, municipio: '', isOrganic: false, maxDistance: 100 })}
                className="px-4 py-2 bg-[#3b7a2e] text-white rounded-full text-sm font-medium"
              >
                Limpiar filtros
              </button>
            </div>
          ) : (
            <div className={layout === 'grid' ? 'grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4' : 'space-y-3'}>
              {sorted.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {showMobileFilters && (
        <div className="fixed inset-0 z-50 flex">
          <div className="absolute inset-0 bg-black/40" onClick={() => setShowMobileFilters(false)} />
          <div className="absolute right-0 top-0 bottom-0 w-80 max-w-[90vw] bg-white rounded-l-3xl overflow-y-auto p-5 shadow-2xl">
            <FilterPanel mobile onClose={() => setShowMobileFilters(false)} />
          </div>
        </div>
      )}
    </div>
  );
}
