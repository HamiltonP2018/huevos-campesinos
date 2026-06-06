import { useQuery } from '@tanstack/react-query';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, MapPin, ChevronRight } from 'lucide-react';
import { productsService } from '../services/productsService';
import { producersService } from '../services/producersService';
import { ProductCard } from '../components/shared/ProductCard';
import { ProducerCard } from '../components/shared/ProducerCard';
import { ProductCardSkeleton, ProducerCardSkeleton } from '../components/ui/Skeleton';
import { HOME_CATEGORIES, HOME_LABELS, BRAND, CONTENT_LABELS } from '../utils/labels';

export default function HomePage() {
  const navigate = useNavigate();

  const { data: featuredProducts, isLoading: loadingProducts } = useQuery({
    queryKey: ['products', 'featured'],
    queryFn: productsService.getFeatured,
  });

  const { data: producers, isLoading: loadingProducers } = useQuery({
    queryKey: ['producers'],
    queryFn: producersService.getAll,
  });

  return (
    <div className="page-enter">
      {/* Hero — Figura 6.3, mockup p.33 */}
      <section className="relative min-h-[480px] md:min-h-[560px] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1600&q=80"
            alt="Campo caucano"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1b1c1a]/80 via-[#1b1c1a]/60 to-[#1b1c1a]/30" />
        </div>
        <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 py-10 md:py-16">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#3b7a2e]/20 border border-[#3b7a2e]/40 text-[#93d87f] rounded-full text-xs font-semibold mb-5">
              <MapPin size={12} />
              Productores del Cauca
            </span>
            <h1 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-white leading-tight mb-3 md:mb-4">
              {HOME_LABELS.heroTitle}
            </h1>
            <p className="text-[#c1c9b9] text-sm md:text-lg mb-6 md:mb-8 leading-relaxed">
              {HOME_LABELS.heroSubtitle}
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                to="/productos"
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3.5 bg-[#f2b705] hover:bg-[#ffdf9d] text-[#1b1c1a] font-bold rounded-full transition-all shadow-lg shadow-[#f2b705]/30"
              >
                {HOME_LABELS.heroCta}
              </Link>
              <Link
                to="/auth/registro"
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3.5 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-full border border-white/30 transition-all"
              >
                {HOME_LABELS.heroCtaProducer}
                <ArrowRight size={16} />
              </Link>
            </div>
            <div className="flex items-center flex-wrap gap-x-4 gap-y-2 mt-6 md:mt-8 text-xs md:text-sm text-[#c1c9b9]">
              <span className="flex items-center gap-1.5 whitespace-nowrap"><span className="font-bold text-white">+50</span> productores</span>
              <span className="flex items-center gap-1.5 whitespace-nowrap"><span className="font-bold text-white">8</span> municipios</span>
              <span className="flex items-center gap-1.5 whitespace-nowrap"><span className="font-bold text-white">4.8★</span> calificación</span>
            </div>
          </div>
        </div>
      </section>

      {/* Categorías — "¿Qué estás buscando hoy?" (Sección 2.3.4 + mockup p.33) */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display font-bold text-2xl text-[#1b1c1a]">{HOME_LABELS.categoriesTitle}</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {HOME_CATEGORIES.map(({ type, label, emoji, color }) => (
            <button
              key={type}
              onClick={() => navigate(`/productos?type=${type}`)}
              className={`group flex flex-col items-center gap-3 p-5 rounded-2xl border ${color} transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md`}
            >
              <div className="w-12 h-12 rounded-2xl bg-white/60 flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform text-2xl">
                {emoji}
              </div>
              <span className="font-semibold text-sm">{label}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Productores destacados — "CERCA DE TI: POPAYÁN" (mockup p.33) */}
      <section className="bg-[#f5f3ee] py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between mb-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#717a6b] mb-1">
                {HOME_LABELS.producersSectionBadge}
              </p>
              <h2 className="font-display font-bold text-2xl text-[#1b1c1a]">{HOME_LABELS.producersSectionTitle}</h2>
            </div>
            <Link
              to="/mapa"
              className="flex items-center gap-2 px-4 py-2 bg-[#3b7a2e] hover:bg-[#226117] text-white text-sm font-semibold rounded-full transition-colors shadow-sm"
            >
              <MapPin size={14} />
              {HOME_LABELS.producersSectionLink}
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {loadingProducers
              ? Array.from({ length: 4 }).map((_, i) => <ProducerCardSkeleton key={i} />)
              : producers?.slice(0, 4).map((producer) => (
                  <ProducerCard key={producer.id} producer={producer} />
                ))}
          </div>
        </div>
      </section>

      {/* Mapa de Productores — banner visual */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#183d1f] via-[#2a6120] to-[#3b7a2e] py-14">
        {/* Decorative pins */}
        <div className="absolute inset-0 pointer-events-none select-none">
          <span className="absolute top-6 left-[12%] text-2xl opacity-30">📍</span>
          <span className="absolute top-12 left-[38%] text-xl opacity-20">📍</span>
          <span className="absolute top-4 right-[18%] text-3xl opacity-25">📍</span>
          <span className="absolute bottom-8 left-[22%] text-xl opacity-20">📍</span>
          <span className="absolute bottom-6 right-[30%] text-2xl opacity-30">📍</span>
          <span className="absolute top-1/2 right-[10%] text-lg opacity-15">📍</span>
          {/* Connecting lines suggestion */}
          <div className="absolute top-1/3 left-0 right-0 h-px bg-white/5" />
          <div className="absolute top-2/3 left-0 right-0 h-px bg-white/5" />
        </div>

        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-white/10 rounded-3xl mb-6 ring-1 ring-white/20">
            <MapPin size={30} className="text-white" />
          </div>
          <p className="text-xs font-bold uppercase tracking-widest text-[#93d87f] mb-3">
            Cauca, Colombia
          </p>
          <h2 className="font-display font-bold text-3xl md:text-4xl text-white leading-tight mb-4">
            Conoce a los productores<br className="hidden sm:block" /> en su territorio
          </h2>
          <p className="text-[#c3ffae] text-base md:text-lg mb-8 max-w-xl mx-auto leading-relaxed">
            Explora el mapa interactivo y descubre granjas cercanas a ti. Cada punto es un productor real con huevos frescos disponibles hoy.
          </p>
          <Link
            to="/mapa"
            className="inline-flex items-center gap-3 px-8 py-4 bg-[#f2b705] hover:bg-[#ffdf9d] text-[#1b1c1a] font-bold rounded-full text-base shadow-2xl shadow-black/40 transition-all hover:scale-105"
          >
            <MapPin size={20} />
            Abrir mapa interactivo
            <ArrowRight size={18} />
          </Link>
          <div className="flex items-center justify-center gap-6 md:gap-10 mt-10 text-sm text-[#93d87f] flex-wrap">
            <span className="flex items-center gap-2 font-semibold">
              <span className="w-2 h-2 rounded-full bg-[#f2b705]" />
              8 municipios
            </span>
            <span className="flex items-center gap-2 font-semibold">
              <span className="w-2 h-2 rounded-full bg-[#f2b705]" />
              50+ productores
            </span>
            <span className="flex items-center gap-2 font-semibold">
              <span className="w-2 h-2 rounded-full bg-[#f2b705]" />
              Actualizado diario
            </span>
          </div>
        </div>
      </section>

      {/* Productos destacados */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="font-display font-bold text-2xl text-[#1b1c1a]">{HOME_LABELS.productsSectionTitle}</h2>
            <p className="text-sm text-[#717a6b] mt-1">{HOME_LABELS.productsSectionSubtitle}</p>
          </div>
          <Link
            to="/productos"
            className="flex items-center gap-1 text-sm font-semibold text-[#226117] hover:text-[#3b7a2e] transition-colors"
          >
            {CONTENT_LABELS.viewAll} <ChevronRight size={16} />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {loadingProducts
            ? Array.from({ length: 4 }).map((_, i) => <ProductCardSkeleton key={i} />)
            : featuredProducts?.slice(0, 4).map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
        </div>
      </section>

      {/* CTA Banner — "¿Eres productor en el Cauca?" (mockup p.33) */}
      <section className="bg-[#f2b705] py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="font-display font-bold text-3xl text-[#1b1c1a] mb-4">
            {HOME_LABELS.ctaBannerTitle}
          </h2>
          <p className="text-[#41493d] text-lg mb-8">
            {HOME_LABELS.ctaBannerSubtitle}
          </p>
          <Link
            to="/auth/registro"
            className="inline-flex items-center gap-2 px-8 py-4 bg-[#1b1c1a] hover:bg-[#30302e] text-white font-bold rounded-full transition-all shadow-lg text-base"
          >
            {HOME_LABELS.ctaBannerButton}
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-white py-12 border-b border-[#e5e2df]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { number: '50+', label: 'Productores activos' },
              { number: '8', label: 'Municipios del Cauca' },
              { number: '2.000+', label: 'Contactos realizados' },
              { number: '4.8', label: 'Calificación promedio' },
            ].map(({ number, label }) => (
              <div key={label}>
                <p className="font-display font-bold text-3xl text-[#3b7a2e]">{number}</p>
                <p className="text-sm text-[#717a6b] mt-1">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Acerca de — identidad de la plataforma */}
      <section className="bg-[#f5f3ee] py-12 border-b border-[#e5e2df]">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-[#717a6b] mb-3">{BRAND.course}</p>
          <h3 className="font-display font-bold text-xl text-[#1b1c1a] mb-2">{BRAND.institution}</h3>
          <p className="text-sm text-[#717a6b]">{BRAND.copyright}</p>
        </div>
      </section>
    </div>
  );
}
