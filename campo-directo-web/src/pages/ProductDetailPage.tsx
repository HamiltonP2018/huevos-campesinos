import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import {
  ArrowLeft, MessageCircle, Phone, MapPin, CheckCircle, Star, Heart, Share2, ChevronRight,
} from 'lucide-react';
import { productsService } from '../services/productsService';
import { getReviewsByProduct } from '../mocks/reviews';
import { AvailabilityBadge } from '../components/shared/AvailabilityBadge';
import { StarRating } from '../components/shared/StarRating';
import { useFavoritesStore } from '../store/favoritesStore';
import { useUIStore } from '../store/uiStore';
import { PRODUCT_TYPE_LABELS, PRESENTATION_LABELS } from '../mocks/products';
import { Skeleton } from '../components/ui/Skeleton';

const DEMO_PHONE = '+573105158516';
const DEMO_WA = '573105158516';

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { isProductFavorite, toggleProduct } = useFavoritesStore();
  const { addToast } = useUIStore();
  const [selectedImage, setSelectedImage] = useState(0);

  const { data: product, isLoading } = useQuery({
    queryKey: ['product', id],
    queryFn: () => productsService.getById(id!),
    enabled: !!id,
  });

  const reviews = getReviewsByProduct(id ?? '');
  const isFav = isProductFavorite(id ?? '');

  const handleFavorite = () => {
    toggleProduct(id!);
    addToast(isFav ? 'Eliminado de favoritos' : 'Guardado en favoritos', isFav ? 'info' : 'success');
  };

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <Skeleton className="h-6 w-40 mb-6" />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <Skeleton className="aspect-square" />
          <div className="space-y-4">
            <Skeleton className="h-8 w-3/4" />
            <Skeleton className="h-6 w-1/2" />
            <Skeleton className="h-24" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="text-center py-20">
        <p className="text-[#717a6b]">Producto no encontrado</p>
        <Link to="/productos" className="text-[#226117] font-medium mt-2 inline-block">Volver a productos</Link>
      </div>
    );
  }

  const price = new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(product.price);
  const pricePerUnit = product.pricePerUnit
    ? new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(product.pricePerUnit)
    : null;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 page-enter">
      {/* Breadcrumb */}
      <nav className="hidden sm:flex items-center gap-2 text-sm text-[#717a6b] mb-6">
        <Link to="/" className="hover:text-[#226117]">Inicio</Link>
        <ChevronRight size={14} />
        <Link to="/productos" className="hover:text-[#226117]">Productos</Link>
        <ChevronRight size={14} />
        <span className="text-[#1b1c1a] font-medium truncate max-w-[200px]">{product.name}</span>
      </nav>

      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-sm text-[#717a6b] hover:text-[#1b1c1a] mb-6 transition-colors"
      >
        <ArrowLeft size={16} />
        Volver
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 xl:gap-16">
        {/* Gallery */}
        <div className="space-y-3">
          <div className="relative aspect-square rounded-3xl overflow-hidden bg-[#f0edea]">
            <img
              src={product.images[selectedImage]}
              alt={product.name}
              className="w-full h-full object-cover"
            />
            {product.isOrganic && (
              <span className="absolute top-4 left-4 px-3 py-1.5 bg-[#1D9E75] text-white text-xs font-bold rounded-full">
                Orgánico Certificado
              </span>
            )}
            <div className="absolute top-4 right-4 flex gap-2">
              <button onClick={handleFavorite} className={`w-10 h-10 rounded-full flex items-center justify-center shadow-lg transition-all ${isFav ? 'bg-[#D85A30] text-white' : 'bg-white text-[#717a6b] hover:text-[#D85A30]'}`}>
                <Heart size={18} fill={isFav ? 'currentColor' : 'none'} />
              </button>
              <button className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-lg text-[#717a6b] hover:text-[#226117] transition-colors">
                <Share2 size={16} />
              </button>
            </div>
          </div>
          {product.images.length > 1 && (
            <div className="grid grid-cols-4 gap-2">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImage(i)}
                  className={`aspect-square rounded-xl overflow-hidden border-2 transition-all ${selectedImage === i ? 'border-[#3b7a2e]' : 'border-transparent opacity-60 hover:opacity-100'}`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="px-3 py-1 bg-[#aef499]/40 text-[#226117] text-xs font-bold rounded-full">
              {PRODUCT_TYPE_LABELS[product.type] ?? product.type}
            </span>
            <span className="text-xs text-[#717a6b]">
              {PRESENTATION_LABELS[product.presentation]} · {product.quantity} unidades
            </span>
          </div>

          <h1 className="font-display font-bold text-2xl md:text-3xl text-[#1b1c1a] leading-tight mb-3">
            {product.name}
          </h1>

          <div className="flex items-center gap-3 mb-4">
            <StarRating rating={product.rating} reviewCount={product.reviewCount} size={16} />
            <span className="text-xs text-[#717a6b]">·</span>
            <span className="text-xs text-[#717a6b]">Publicado hace 2 días</span>
          </div>

          <div className="mb-4">
            <span className="font-display font-bold text-3xl text-[#1b1c1a]">{price}</span>
            {pricePerUnit && (
              <span className="text-sm text-[#717a6b] ml-2">({pricePerUnit} c/u)</span>
            )}
          </div>

          <AvailabilityBadge availability={product.availability} size="md" />

          {/* Details card */}
          <div className="mt-5 bg-[#f6f3f0] rounded-2xl p-5 space-y-3">
            {[
              { label: 'Disponibilidad', value: `${product.quantity} ${product.unit}s disponibles` },
              { label: 'Presentación', value: PRESENTATION_LABELS[product.presentation] ?? product.presentation },
              { label: 'Tipo', value: PRODUCT_TYPE_LABELS[product.type] ?? product.type },
              { label: 'Certificación', value: product.isOrganic ? 'Orgánico certificado' : 'Producción natural' },
            ].map(({ label, value }) => (
              <div key={label} className="flex justify-between items-center">
                <span className="text-sm text-[#717a6b]">{label}</span>
                <span className="text-sm font-semibold text-[#1b1c1a]">{value}</span>
              </div>
            ))}
          </div>

          {/* Description */}
          <div className="mt-5">
            <h3 className="font-semibold text-[#1b1c1a] mb-2">Descripción</h3>
            <p className="text-sm text-[#41493d] leading-relaxed">{product.description}</p>
          </div>

          {/* Tags */}
          {product.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-4">
              {product.tags.map((tag) => (
                <span key={tag} className="px-3 py-1 bg-[#f0edea] text-xs text-[#41493d] rounded-full font-medium">
                  {tag}
                </span>
              ))}
            </div>
          )}

          {/* CTA Buttons */}
          <div className="mt-6 space-y-3">
            <a
              href={`https://wa.me/${DEMO_WA}?text=${encodeURIComponent(`Hola, vi tu producto "${product.name}" en HuevosCampesinos y me gustaría más información.`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-4 bg-[#3b7a2e] hover:bg-[#226117] text-white font-bold rounded-2xl flex items-center justify-center gap-3 shadow-lg shadow-[#3b7a2e]/20 transition-all text-base"
            >
              <MessageCircle size={20} />
              Contactar al Productor
            </a>
            <a
              href={`tel:${DEMO_PHONE}`}
              className="w-full py-4 bg-[#f6f3f0] hover:bg-[#eae8e4] text-[#1b1c1a] font-bold rounded-2xl flex items-center justify-center gap-3 transition-colors"
            >
              <Phone size={20} />
              Llamar Directamente
            </a>
          </div>

          {/* Trust row */}
          <div className="flex items-center gap-2 mt-4 text-sm text-[#1D9E75]">
            <CheckCircle size={16} />
            <span>Contacto directo garantizado · Sin intermediarios</span>
          </div>

          {/* Producer mini-card */}
          {product.producer && (
            <Link
              to={`/productores/${product.producerId}`}
              className="mt-6 flex items-center gap-4 p-4 rounded-2xl border border-dashed border-[#c1c9b9] hover:bg-[#f6f3f0] hover:border-[#3b7a2e] cursor-pointer transition-all group"
            >
              <div className="relative shrink-0">
                <img
                  src={product.producer.avatar}
                  alt={product.producer.name}
                  className="w-12 h-12 rounded-xl object-cover"
                />
                {product.producer.isVerified && (
                  <span className="absolute -bottom-1 -right-1 w-5 h-5 bg-[#1D9E75] rounded-full flex items-center justify-center border-2 border-white">
                    <CheckCircle size={10} className="text-white" strokeWidth={3} />
                  </span>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-[#717a6b]">Producido por</p>
                <h4 className="font-semibold text-sm text-[#1b1c1a]">{product.producer.name}</h4>
                <p className="text-xs text-[#717a6b] flex items-center gap-1 mt-0.5">
                  <MapPin size={10} />
                  {product.producer.location.vereda}, {product.producer.location.municipio}
                </p>
              </div>
              <ChevronRight size={16} className="text-[#717a6b] group-hover:text-[#226117] transition-colors" />
            </Link>
          )}
        </div>
      </div>

      {/* Reviews */}
      {reviews.length > 0 && (
        <div className="mt-16 border-t border-[#e5e2df] pt-10">
          <h2 className="font-display font-bold text-xl text-[#1b1c1a] mb-6 flex items-center gap-2">
            <Star size={20} className="text-[#f9bd14] fill-[#f9bd14]" strokeWidth={0} />
            Reseñas del producto ({reviews.length})
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {reviews.map((review) => (
              <div key={review.id} className="bg-white rounded-2xl p-5 border border-[#e5e2df]">
                <div className="flex items-center gap-3 mb-3">
                  {review.reviewerAvatar ? (
                    <img src={review.reviewerAvatar} alt={review.reviewerName} className="w-10 h-10 rounded-full object-cover" />
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-[#3b7a2e] flex items-center justify-center text-white font-bold text-sm">
                      {review.reviewerName[0]}
                    </div>
                  )}
                  <div>
                    <p className="font-semibold text-sm text-[#1b1c1a]">{review.reviewerName}</p>
                    <div className="flex items-center gap-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} size={11} className={i < review.rating ? 'text-[#f9bd14] fill-[#f9bd14]' : 'text-[#c1c9b9]'} strokeWidth={0} />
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
  );
}
