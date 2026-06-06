import { Link } from 'react-router-dom';
import { MapPin, CheckCircle, Heart } from 'lucide-react';
import type { Producer } from '../../types/domain';
import { StarRating } from './StarRating';
import { useFavoritesStore } from '../../store/favoritesStore';
import { useUIStore } from '../../store/uiStore';

interface ProducerCardProps {
  producer: Producer;
  variant?: 'grid' | 'horizontal';
}

export function ProducerCard({ producer, variant = 'grid' }: ProducerCardProps) {
  const { isProducerFavorite, toggleProducer } = useFavoritesStore();
  const { addToast } = useUIStore();
  const isFav = isProducerFavorite(producer.id);

  const handleFavorite = (e: React.MouseEvent) => {
    e.preventDefault();
    toggleProducer(producer.id);
    addToast(isFav ? 'Productor eliminado de favoritos' : 'Productor guardado en favoritos', isFav ? 'info' : 'success');
  };

  if (variant === 'horizontal') {
    return (
      <Link
        to={`/productores/${producer.id}`}
        className="flex items-center gap-4 p-4 bg-white rounded-2xl border border-[#e5e2df] hover:shadow-md transition-all group"
      >
        <div className="relative shrink-0">
          <img
            src={producer.avatar}
            alt={producer.name}
            className="w-16 h-16 rounded-2xl object-cover"
          />
          {producer.isVerified && (
            <span className="absolute -bottom-1 -right-1 w-5 h-5 bg-[#1D9E75] rounded-full flex items-center justify-center border-2 border-white">
              <CheckCircle size={10} className="text-white" strokeWidth={3} />
            </span>
          )}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-[#1b1c1a] text-sm truncate">{producer.name}</h3>
          <p className="text-xs text-[#717a6b] truncate">{producer.farmName}</p>
          <p className="text-xs text-[#717a6b] flex items-center gap-1 mt-0.5">
            <MapPin size={10} />
            {producer.location.vereda}, {producer.location.municipio}
            {producer.distanceKm && (
              <span className="text-[#3b7a2e] font-medium ml-1">· {producer.distanceKm} km</span>
            )}
          </p>
          <StarRating rating={producer.rating} reviewCount={producer.reviewCount} size={12} />
        </div>
        <button onClick={handleFavorite} className={`shrink-0 ${isFav ? 'text-[#D85A30]' : 'text-[#c1c9b9] hover:text-[#D85A30]'} transition-colors`}>
          <Heart size={16} fill={isFav ? 'currentColor' : 'none'} />
        </button>
      </Link>
    );
  }

  return (
    <Link
      to={`/productores/${producer.id}`}
      className="group bg-white rounded-2xl overflow-hidden border border-[#e5e2df] hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200"
    >
      {/* Cover */}
      <div className="relative h-36 bg-[#f0edea] overflow-hidden">
        <img
          src={producer.coverImage}
          alt={producer.farmName}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-60"
          loading="lazy"
        />
        <button
          onClick={handleFavorite}
          className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center shadow-sm transition-all ${
            isFav ? 'bg-[#D85A30] text-white' : 'bg-white/90 text-[#717a6b] hover:text-[#D85A30]'
          }`}
        >
          <Heart size={14} fill={isFav ? 'currentColor' : 'none'} />
        </button>
        {/* Avatar */}
        <div className="absolute -bottom-6 left-4">
          <div className="relative">
            <img
              src={producer.avatar}
              alt={producer.name}
              className="w-14 h-14 rounded-2xl object-cover border-3 border-white shadow-md"
              style={{ border: '3px solid white' }}
            />
            {producer.isVerified && (
              <span className="absolute -bottom-1 -right-1 w-5 h-5 bg-[#1D9E75] rounded-full flex items-center justify-center border-2 border-white">
                <CheckCircle size={10} className="text-white" strokeWidth={3} />
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="pt-8 pb-4 px-4">
        <h3 className="font-semibold text-[#1b1c1a] text-sm leading-tight">{producer.name}</h3>
        <p className="text-xs text-[#845325] font-medium">{producer.farmName}</p>
        <p className="text-xs text-[#717a6b] flex items-center gap-1 mt-1">
          <MapPin size={10} className="shrink-0" />
          {producer.location.vereda}, {producer.location.municipio}
          {producer.distanceKm && (
            <span className="text-[#3b7a2e] font-semibold ml-1">{producer.distanceKm} km</span>
          )}
        </p>
        <div className="flex items-center justify-between mt-2">
          <StarRating rating={producer.rating} reviewCount={producer.reviewCount} size={13} />
          {!producer.isActive && (
            <span className="text-[10px] text-[#717a6b] bg-[#f0edea] px-2 py-0.5 rounded-full">Inactivo</span>
          )}
        </div>
        {producer.certifications.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-2">
            {producer.certifications.slice(0, 2).map((cert) => (
              <span key={cert} className="text-[10px] px-2 py-0.5 bg-[#1D9E75]/10 text-[#1D9E75] rounded-full font-medium">
                {cert}
              </span>
            ))}
          </div>
        )}
      </div>
    </Link>
  );
}
