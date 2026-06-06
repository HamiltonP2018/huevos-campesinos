import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { Heart, Trash2 } from 'lucide-react';
import { useFavoritesStore } from '../store/favoritesStore';
import { productsService } from '../services/productsService';
import { producersService } from '../services/producersService';
import { ProductCard } from '../components/shared/ProductCard';
import { ProducerCard } from '../components/shared/ProducerCard';
import { ProductCardSkeleton } from '../components/ui/Skeleton';

export default function FavoritesPage() {
  const { productIds, producerIds, toggleProducer } = useFavoritesStore();

  const { data: favProducts, isLoading: loadingProducts } = useQuery({
    queryKey: ['favorites', 'products', productIds],
    queryFn: async () => {
      const all = await productsService.getAll();
      return all.filter((p) => productIds.includes(p.id));
    },
  });

  const { data: favProducers, isLoading: loadingProducers } = useQuery({
    queryKey: ['favorites', 'producers', producerIds],
    queryFn: async () => {
      const all = await producersService.getAll();
      return all.filter((p) => producerIds.includes(p.id));
    },
  });

  const total = productIds.length + producerIds.length;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 page-enter">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-10 h-10 bg-[#D85A30]/10 rounded-xl flex items-center justify-center">
          <Heart size={20} className="text-[#D85A30] fill-[#D85A30]" />
        </div>
        <div>
          <h1 className="font-display font-bold text-2xl text-[#1b1c1a]">Mis Favoritos</h1>
          <p className="text-sm text-[#717a6b]">
            {total === 0 ? 'No tienes nada guardado aún' : `${total} elemento${total > 1 ? 's' : ''} guardado${total > 1 ? 's' : ''}`}
          </p>
        </div>
      </div>

      {total === 0 && (
        <div className="bg-white border border-[#e5e2df] rounded-3xl p-16 text-center">
          <p className="text-6xl mb-4">🤍</p>
          <h2 className="font-display font-semibold text-xl text-[#1b1c1a] mb-2">Aún no hay favoritos</h2>
          <p className="text-[#717a6b] text-sm mb-6 max-w-sm mx-auto">
            Cuando encuentres productos o productores que te gusten, toca el corazón para guardarlos aquí.
          </p>
          <div className="flex gap-3 justify-center flex-wrap">
            <Link
              to="/productos"
              className="px-6 py-3 bg-[#3b7a2e] text-white font-semibold rounded-full text-sm hover:bg-[#226117] transition-colors"
            >
              Ver productos
            </Link>
            <Link
              to="/productores"
              className="px-6 py-3 bg-[#f0edea] text-[#41493d] font-semibold rounded-full text-sm hover:bg-[#e5e2df] transition-colors"
            >
              Ver productores
            </Link>
          </div>
        </div>
      )}

      {/* Favorite products */}
      {(loadingProducts || (favProducts && favProducts.length > 0)) && (
        <section className="mb-10">
          <h2 className="font-display font-semibold text-lg text-[#1b1c1a] mb-4">
            Productos ({productIds.length})
          </h2>
          {loadingProducts ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {Array.from({ length: 4 }).map((_, i) => <ProductCardSkeleton key={i} />)}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {favProducts?.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </section>
      )}

      {/* Favorite producers */}
      {(loadingProducers || (favProducers && favProducers.length > 0)) && (
        <section>
          <h2 className="font-display font-semibold text-lg text-[#1b1c1a] mb-4">
            Productores ({producerIds.length})
          </h2>
          {loadingProducers ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="h-40 bg-[#f0edea] rounded-2xl animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {favProducers?.map((producer) => (
                <div key={producer.id} className="relative">
                  <ProducerCard producer={producer} />
                  <button
                    onClick={() => toggleProducer(producer.id)}
                    className="absolute top-3 right-3 w-8 h-8 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center text-[#D85A30] hover:bg-white transition-all shadow-sm"
                    title="Quitar de favoritos"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>
      )}
    </div>
  );
}
