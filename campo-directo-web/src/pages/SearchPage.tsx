import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import { productsService } from '../services/productsService';
import { producersService } from '../services/producersService';
import { ProductCard } from '../components/shared/ProductCard';
import { ProducerCard } from '../components/shared/ProducerCard';
import { ProductCardSkeleton } from '../components/ui/Skeleton';
import type { Product } from '../types/domain';
import type { Producer } from '../types/domain';
import { useDebounce } from '../hooks/useDebounce';

const SUGGESTIONS = [
  'Huevos criollos cubeta',
  'Ecológicos certificados',
  'Doble yema',
  'Popayán',
  'El Tambo',
  'Sin antibióticos',
  'Disponible hoy',
  'Panal 12 unidades',
];

export default function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') ?? '');
  const [tab, setTab] = useState<'products' | 'producers'>('products');
  const [products, setProducts] = useState<Product[]>([]);
  const [producers, setProducers] = useState<Producer[]>([]);
  const [loading, setLoading] = useState(false);
  const debouncedQuery = useDebounce(query, 400);

  useEffect(() => {
    if (!debouncedQuery.trim()) {
      setProducts([]);
      setProducers([]);
      return;
    }
    setLoading(true);
    Promise.all([
      productsService.search(debouncedQuery),
      producersService.search(debouncedQuery),
    ]).then(([prods, prods2]) => {
      setProducts(prods);
      setProducers(prods2);
      setLoading(false);
    });
    setSearchParams({ q: debouncedQuery });
  }, [debouncedQuery]);

  const totalResults = products.length + producers.length;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 page-enter">
      {/* Search input */}
      <div className="relative max-w-2xl mx-auto mb-8">
        <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#717a6b]" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Buscar huevos, productores, municipios..."
          autoFocus
          className="w-full pl-12 pr-12 py-4 bg-white border-2 border-[#c1c9b9] rounded-2xl text-[#1b1c1a] placeholder-[#717a6b] focus:border-[#3b7a2e] outline-none text-base shadow-sm transition-all"
        />
        {query && (
          <button
            onClick={() => setQuery('')}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-[#717a6b] hover:text-[#1b1c1a] transition-colors"
          >
            <X size={18} />
          </button>
        )}
      </div>

      {/* Quick suggestions */}
      {!query && (
        <div className="max-w-2xl mx-auto">
          <p className="text-xs font-bold uppercase tracking-wider text-[#717a6b] mb-3">Búsquedas populares</p>
          <div className="flex flex-wrap gap-2">
            {SUGGESTIONS.map((s) => (
              <button
                key={s}
                onClick={() => setQuery(s)}
                className="px-4 py-2 bg-white border border-[#c1c9b9] rounded-full text-sm text-[#41493d] hover:border-[#3b7a2e] hover:text-[#226117] transition-all"
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Results */}
      {debouncedQuery && (
        <div>
          {/* Result count + tabs */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
            <p className="text-sm text-[#717a6b]">
              <span className="font-bold text-[#1b1c1a]">{totalResults}</span> resultados para "{debouncedQuery}"
            </p>
            <div className="flex gap-1 bg-[#f0edea] rounded-full p-1">
              <button
                onClick={() => setTab('products')}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${tab === 'products' ? 'bg-white shadow-sm text-[#226117]' : 'text-[#717a6b]'}`}
              >
                Productos ({products.length})
              </button>
              <button
                onClick={() => setTab('producers')}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${tab === 'producers' ? 'bg-white shadow-sm text-[#226117]' : 'text-[#717a6b]'}`}
              >
                Productores ({producers.length})
              </button>
            </div>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {Array.from({ length: 6 }).map((_, i) => <ProductCardSkeleton key={i} />)}
            </div>
          ) : tab === 'products' ? (
            products.length === 0 ? (
              <div className="text-center py-16">
                <p className="text-4xl mb-3">🔍</p>
                <p className="text-[#717a6b]">No encontramos productos para "{debouncedQuery}"</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {products.map((p) => <ProductCard key={p.id} product={p} />)}
              </div>
            )
          ) : (
            producers.length === 0 ? (
              <div className="text-center py-16">
                <p className="text-4xl mb-3">👨‍🌾</p>
                <p className="text-[#717a6b]">No encontramos productores para "{debouncedQuery}"</p>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {producers.map((p) => <ProducerCard key={p.id} producer={p} />)}
              </div>
            )
          )}
        </div>
      )}
    </div>
  );
}
