import { useParams, Link, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { ArrowLeft, MapPin, CheckCircle, MessageCircle, Phone, Share2, Heart, Star, Clock } from 'lucide-react';
import { producersService } from '../services/producersService';
import { productsService } from '../services/productsService';
import { getReviewsByProducer } from '../mocks/reviews';
import { AvailabilityBadge } from '../components/shared/AvailabilityBadge';
import { useFavoritesStore } from '../store/favoritesStore';
import { useUIStore } from '../store/uiStore';
import { Skeleton } from '../components/ui/Skeleton';

const DEMO_PHONE = '+573105158516';
const DEMO_WA = '573105158516';

export default function ProducerProfilePage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { isProducerFavorite, toggleProducer } = useFavoritesStore();
  const { addToast } = useUIStore();

  const { data: producer, isLoading } = useQuery({
    queryKey: ['producer', id],
    queryFn: () => producersService.getById(id!),
    enabled: !!id,
  });

  const { data: products } = useQuery({
    queryKey: ['products', 'producer', id],
    queryFn: () => productsService.getByProducer(id!),
    enabled: !!id,
  });

  const reviews = getReviewsByProducer(id ?? '');
  const isFav = isProducerFavorite(id ?? '');

  const handleFavorite = () => {
    toggleProducer(id!);
    addToast(isFav ? 'Productor eliminado de favoritos' : 'Productor guardado', isFav ? 'info' : 'success');
  };

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <Skeleton className="h-48 w-full rounded-2xl mb-4" />
        <div className="space-y-4">
          <Skeleton className="h-8 w-1/2" />
          <Skeleton className="h-4 w-1/3" />
        </div>
      </div>
    );
  }

  if (!producer) {
    return (
      <div className="text-center py-20">
        <p className="text-[#717a6b]">Productor no encontrado</p>
      </div>
    );
  }

  const avgRating = reviews.length > 0
    ? reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length
    : producer.rating;

  return (
    <div className="page-enter">
      {/* Back */}
      <div className="max-w-7xl mx-auto px-4 pt-6">
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-sm text-[#717a6b] hover:text-[#1b1c1a] mb-4 transition-colors">
          <ArrowLeft size={16} /> Volver
        </button>
      </div>

      {/* Profile Header */}
      <div className="bg-white border-b border-[#e5e2df]">
        {/* Cover */}
        <div className="relative h-48 md:h-72 overflow-hidden bg-[#f0edea]">
          <img
            src={producer.coverImage}
            alt={producer.farmName}
            className="w-full h-full object-cover opacity-70"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
        </div>

        <div className="max-w-7xl mx-auto px-4">
          {/* Avatar row */}
          <div className="relative -mt-12 md:-mt-16 pb-6">
            <div className="flex flex-col md:flex-row md:items-end gap-4 md:gap-6">
              <div className="relative shrink-0">
                <img
                  src={producer.avatar}
                  alt={producer.name}
                  className="w-24 h-24 md:w-32 md:h-32 rounded-2xl md:rounded-3xl object-cover border-4 border-white shadow-lg"
                />
                {producer.isVerified && (
                  <span className="absolute -bottom-1 -right-1 w-7 h-7 bg-[#1D9E75] rounded-full flex items-center justify-center border-2 border-white shadow">
                    <CheckCircle size={14} className="text-white" strokeWidth={2.5} />
                  </span>
                )}
              </div>

              <div className="flex-1">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h1 className="font-display font-bold text-2xl md:text-3xl text-[#1b1c1a] leading-tight">
                      {producer.name}
                    </h1>
                    <p className="text-[#845325] font-semibold">{producer.farmName}</p>
                    <p className="text-sm text-[#717a6b] flex items-center gap-1.5 mt-1">
                      <MapPin size={13} className="text-[#3b7a2e]" />
                      {producer.location.vereda}, {producer.location.municipio}, Cauca
                      {producer.distanceKm && (
                        <span className="text-[#3b7a2e] font-semibold ml-1">· {producer.distanceKm} km</span>
                      )}
                    </p>
                  </div>
                  <div className="flex gap-2 shrink-0">
                    <button onClick={handleFavorite} className={`w-10 h-10 rounded-full border flex items-center justify-center transition-all ${isFav ? 'bg-[#D85A30] text-white border-[#D85A30]' : 'border-[#c1c9b9] text-[#717a6b] hover:border-[#D85A30] hover:text-[#D85A30]'}`}>
                      <Heart size={16} fill={isFav ? 'currentColor' : 'none'} />
                    </button>
                    <button className="w-10 h-10 rounded-full border border-[#c1c9b9] flex items-center justify-center text-[#717a6b] hover:border-[#226117] hover:text-[#226117] transition-all">
                      <Share2 size={16} />
                    </button>
                  </div>
                </div>

                {/* Stats row */}
                <div className="flex flex-wrap gap-4 mt-4">
                  {[
                    { value: avgRating.toFixed(1), label: 'Puntuación', icon: <Star size={14} className="text-[#f9bd14] fill-[#f9bd14]" strokeWidth={0} /> },
                    { value: `+${producer.totalSales}`, label: 'Ventas', icon: null },
                    { value: producer.responseTime, label: 'Respuesta', icon: <Clock size={14} className="text-[#3b7a2e]" /> },
                    { value: `${producer.reviewCount}`, label: 'Reseñas', icon: null },
                  ].map(({ value, label, icon }) => (
                    <div key={label} className="bg-[#f6f3f0] px-4 py-2.5 rounded-xl text-center min-w-[80px]">
                      <div className="flex items-center justify-center gap-1">
                        {icon}
                        <span className="font-display font-bold text-lg text-[#1b1c1a]">{value}</span>
                      </div>
                      <span className="text-[10px] text-[#717a6b] uppercase tracking-wider font-bold">{label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Sidebar */}
          <div className="space-y-6">
            {/* Contact — shown first on mobile, hidden on desktop (desktop has sticky bar) */}
            <div className="bg-white rounded-2xl border border-[#e5e2df] p-4 space-y-3 lg:hidden">
              <a
                href={`https://wa.me/${DEMO_WA}?text=${encodeURIComponent(`Hola ${producer.name}, te contacto desde HuevosCampesinos.`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 bg-[#3b7a2e] hover:bg-[#226117] text-white font-bold rounded-xl flex items-center justify-center gap-2 transition-colors"
              >
                <MessageCircle size={18} />
                Enviar mensaje
              </a>
              <a
                href={`tel:${DEMO_PHONE}`}
                className="w-full py-3.5 bg-[#f6f3f0] hover:bg-[#eae8e4] text-[#1b1c1a] font-bold rounded-xl flex items-center justify-center gap-2 transition-colors"
              >
                <Phone size={18} />
                Llamar
              </a>
            </div>

            {/* Bio */}
            <div>
              <h3 className="font-display font-semibold text-[#1b1c1a] mb-3">Sobre el productor</h3>
              <p className="text-sm text-[#41493d] leading-relaxed">{producer.bio}</p>
            </div>

            {/* Certifications */}
            {producer.certifications.length > 0 && (
              <div>
                <h3 className="font-display font-semibold text-[#1b1c1a] mb-3">Certificaciones</h3>
                <div className="flex flex-wrap gap-2">
                  {producer.certifications.map((cert) => (
                    <span key={cert} className="flex items-center gap-1.5 px-3 py-1.5 bg-[#1D9E75]/10 text-[#1D9E75] rounded-full text-xs font-semibold border border-[#1D9E75]/20">
                      <CheckCircle size={11} strokeWidth={2.5} />
                      {cert}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Map placeholder */}
            <div>
              <h3 className="font-display font-semibold text-[#1b1c1a] mb-3 flex items-center gap-2">
                <MapPin size={15} className="text-[#3b7a2e]" />
                Ubicación aproximada
              </h3>
              <div
                className="rounded-2xl overflow-hidden border border-[#e5e2df] cursor-pointer hover:opacity-90 transition-opacity"
                onClick={() => navigate('/mapa')}
              >
                <div className="bg-[#e5e2df] h-48 flex flex-col items-center justify-center text-[#717a6b] gap-2">
                  <MapPin size={24} className="text-[#3b7a2e]" />
                  <p className="text-sm font-medium">{producer.location.vereda}</p>
                  <p className="text-xs">{producer.location.municipio}, Cauca</p>
                  <span className="text-xs text-[#3b7a2e] font-semibold mt-1">Ver en mapa →</span>
                </div>
              </div>
            </div>
          </div>

          {/* Main - Products + Reviews */}
          <div className="lg:col-span-2 space-y-10">
            {/* Products */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-display font-semibold text-xl text-[#1b1c1a]">Catálogo de productos</h3>
                <span className="text-sm text-[#717a6b]">{products?.length ?? 0} productos</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {products?.map((product) => (
                  <Link
                    key={product.id}
                    to={`/productos/${product.id}`}
                    className={`flex gap-4 p-4 rounded-2xl border transition-all group ${
                      product.availability === 'out_of_stock'
                        ? 'bg-[#f6f3f0] border-[#e5e2df] opacity-60'
                        : 'bg-white border-[#e5e2df] hover:shadow-md hover:border-[#3b7a2e]/30'
                    }`}
                  >
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="w-20 h-20 rounded-xl object-cover shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-sm text-[#1b1c1a] line-clamp-2">{product.name}</h4>
                      <p className="text-[#845325] font-bold text-sm mt-1">
                        {new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(product.price)}
                      </p>
                      <AvailabilityBadge availability={product.availability} />
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Reviews */}
            {reviews.length > 0 && (
              <div>
                <h3 className="font-display font-semibold text-xl text-[#1b1c1a] mb-4 flex items-center gap-2">
                  <Star size={18} className="text-[#f9bd14] fill-[#f9bd14]" strokeWidth={0} />
                  Reseñas ({reviews.length})
                </h3>
                <div className="space-y-4">
                  {reviews.map((review) => (
                    <div key={review.id} className="bg-white rounded-2xl p-5 border border-[#e5e2df]">
                      <div className="flex items-start gap-3 mb-3">
                        {review.reviewerAvatar ? (
                          <img src={review.reviewerAvatar} alt={review.reviewerName} className="w-10 h-10 rounded-full object-cover shrink-0" />
                        ) : (
                          <div className="w-10 h-10 rounded-full bg-[#3b7a2e] flex items-center justify-center text-white font-bold text-sm shrink-0">
                            {review.reviewerName[0]}
                          </div>
                        )}
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <p className="font-semibold text-sm text-[#1b1c1a]">{review.reviewerName}</p>
                            <p className="text-xs text-[#717a6b]">
                              {new Date(review.createdAt).toLocaleDateString('es-CO', { month: 'long', year: 'numeric' })}
                            </p>
                          </div>
                          <div className="flex items-center gap-0.5 mt-0.5">
                            {Array.from({ length: 5 }).map((_, i) => (
                              <Star key={i} size={12} className={i < review.rating ? 'text-[#f9bd14] fill-[#f9bd14]' : 'text-[#c1c9b9]'} strokeWidth={0} />
                            ))}
                          </div>
                        </div>
                      </div>
                      <p className="text-sm text-[#41493d] leading-relaxed">{review.comment}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Sticky contact bar - Desktop */}
      <div className="hidden lg:block fixed bottom-0 left-0 right-0 z-40 bg-white/90 backdrop-blur border-t border-[#e5e2df] px-4 py-4 shadow-lg">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <img src={producer.avatar} alt={producer.name} className="w-10 h-10 rounded-xl object-cover" />
            <div>
              <p className="font-semibold text-sm text-[#1b1c1a]">{producer.name}</p>
              <p className="text-xs text-[#717a6b]">{producer.location.municipio} · Responde {producer.responseTime}</p>
            </div>
          </div>
          <div className="flex gap-3">
            <a
              href={`tel:${DEMO_PHONE}`}
              className="flex items-center gap-2 px-5 py-2.5 bg-[#f6f3f0] hover:bg-[#eae8e4] text-[#1b1c1a] font-semibold rounded-full transition-colors"
            >
              <Phone size={16} />
              Llamar
            </a>
            <a
              href={`https://wa.me/${DEMO_WA}?text=${encodeURIComponent(`Hola ${producer.name}, te contacto desde HuevosCampesinos.`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-2.5 bg-[#3b7a2e] hover:bg-[#226117] text-white font-semibold rounded-full transition-colors shadow-md"
            >
              <MessageCircle size={16} />
              Enviar mensaje
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
