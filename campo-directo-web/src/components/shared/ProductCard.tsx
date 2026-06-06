import { Link } from 'react-router-dom';
import { MapPin, Heart, MessageCircle } from 'lucide-react';
import type { Product } from '../../types/domain';
import { StarRating } from './StarRating';
import { AvailabilityBadge } from './AvailabilityBadge';
import { useFavoritesStore } from '../../store/favoritesStore';
import { useUIStore } from '../../store/uiStore';
import { PRESENTATION_LABELS, PRODUCT_TYPE_LABELS } from '../../mocks/products';

interface ProductCardProps {
  product: Product;
  showDistance?: boolean;
}

export function ProductCard({ product, showDistance = true }: ProductCardProps) {
  const { isProductFavorite, toggleProduct } = useFavoritesStore();
  const { addToast } = useUIStore();
  const isFav = isProductFavorite(product.id);

  const handleFavorite = (e: React.MouseEvent) => {
    e.preventDefault();
    toggleProduct(product.id);
    addToast(isFav ? 'Eliminado de favoritos' : 'Guardado en favoritos', isFav ? 'info' : 'success');
  };

  const price = new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0,
  }).format(product.price);

  return (
    <Link
      to={`/productos/${product.id}`}
      className="group bg-white rounded-2xl overflow-hidden border border-[#e5e2df] hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 flex flex-col"
    >
      {/* Image */}
      <div className="relative h-48 overflow-hidden bg-[#e8f5e2]">
        <img
          src={product.images[0]}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
          onError={(e) => {
            const img = e.currentTarget;
            img.style.display = 'none';
            const parent = img.parentElement;
            if (parent && !parent.querySelector('.img-fallback')) {
              const fb = document.createElement('div');
              fb.className = 'img-fallback absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-[#d4edcd] to-[#aef499]/40';
              fb.innerHTML = '<span style="font-size:3rem">🥚</span><span style="font-size:0.7rem;color:#41493d;margin-top:4px;font-weight:600">Huevos Campesinos</span>';
              parent.appendChild(fb);
            }
          }}
        />
        {/* Type badge */}
        <span className="absolute top-3 left-3 px-2.5 py-1 bg-white/90 backdrop-blur-sm text-[10px] font-bold text-[#226117] rounded-full shadow-sm">
          {PRODUCT_TYPE_LABELS[product.type] ?? product.type}
        </span>
        {/* Organic badge */}
        {product.isOrganic && (
          <span className="absolute top-3 left-3 mt-7 px-2.5 py-1 bg-[#1D9E75] text-[10px] font-bold text-white rounded-full shadow-sm">
            Orgánico
          </span>
        )}
        {/* Favorite button */}
        <button
          onClick={handleFavorite}
          aria-label="Guardar en favoritos"
          className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center shadow-sm transition-all ${
            isFav
              ? 'bg-[#D85A30] text-white'
              : 'bg-white/90 text-[#717a6b] hover:text-[#D85A30]'
          }`}
        >
          <Heart size={14} fill={isFav ? 'currentColor' : 'none'} />
        </button>
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col gap-2 flex-1">
        <div>
          <h3 className="font-semibold text-[#1b1c1a] text-sm leading-snug line-clamp-2">
            {product.name}
          </h3>
          {product.producer && showDistance && (
            <p className="text-xs text-[#717a6b] mt-1 flex items-center gap-1">
              <MapPin size={10} className="shrink-0" />
              {product.producer.location.vereda} · {product.producer.name.split(' ')[0]}{' '}
              {product.producer.name.split(' ')[1]}
              {product.producer.distanceKm && (
                <span className="ml-1 text-[#3b7a2e] font-medium">
                  {product.producer.distanceKm} km
                </span>
              )}
            </p>
          )}
        </div>

        <div className="flex items-center justify-between mt-auto pt-1">
          <div>
            <p className="text-base font-bold text-[#1b1c1a]">{price}</p>
            <p className="text-[10px] text-[#717a6b]">/ {PRESENTATION_LABELS[product.presentation] ?? product.presentation}</p>
          </div>
          <StarRating rating={product.rating} reviewCount={product.reviewCount} size={13} />
        </div>

        <AvailabilityBadge availability={product.availability} />

        <div className="flex gap-2 mt-1">
          <span className="flex-1 py-2 text-center text-xs font-semibold text-[#226117] border border-[#3b7a2e] rounded-full hover:bg-[#3b7a2e] hover:text-white transition-colors">
            Ver detalle
          </span>
          <span className="flex items-center justify-center gap-1 px-3 py-2 text-xs font-semibold text-white bg-[#3b7a2e] rounded-full hover:bg-[#226117] transition-colors">
            <MessageCircle size={12} />
            Contactar
          </span>
        </div>
      </div>
    </Link>
  );
}
