import { X, SlidersHorizontal } from 'lucide-react';
import { useSearchStore } from '../../store/searchStore';
import type { FilterState, ProductType, Presentation } from '../../types/domain';
import { MUNICIPIOS } from '../../mocks/messages';

const PRODUCT_TYPES: { value: ProductType; label: string }[] = [
  { value: 'criollo', label: 'Criollos' },
  { value: 'ecologico', label: 'Ecológicos' },
  { value: 'doble_yema', label: 'Doble Yema' },
  { value: 'campesino', label: 'Campesinos' },
];

const PRESENTATIONS: { value: Presentation; label: string }[] = [
  { value: 'unidad', label: 'Unidad' },
  { value: 'panal', label: 'Panal (12)' },
  { value: 'cubeta', label: 'Cubeta (30)' },
  { value: 'docena', label: 'Docena' },
];

interface FilterPanelProps {
  mobile?: boolean;
  onClose?: () => void;
}

export function FilterPanel({ mobile, onClose }: FilterPanelProps) {
  const { filters, setFilters, resetFilters } = useSearchStore();

  const toggleType = (type: ProductType) => {
    const current = filters.productType;
    setFilters({
      productType: current.includes(type)
        ? current.filter((t) => t !== type)
        : [...current, type],
    });
  };

  const togglePresentation = (pres: Presentation) => {
    const current = filters.presentation;
    setFilters({
      presentation: current.includes(pres)
        ? current.filter((p) => p !== pres)
        : [...current, pres],
    });
  };

  const hasActiveFilters =
    filters.productType.length > 0 ||
    filters.presentation.length > 0 ||
    filters.priceRange[0] > 0 ||
    filters.priceRange[1] < 50000 ||
    filters.availability !== 'any' ||
    filters.minRating > 0 ||
    filters.isOrganic ||
    filters.municipio !== '';

  const formatCOP = (v: number) =>
    new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(v);

  return (
    <div className={mobile ? '' : ''}>
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <h3 className="font-display font-semibold text-[#1b1c1a] flex items-center gap-2">
          <SlidersHorizontal size={16} className="text-[#3b7a2e]" />
          Filtros
        </h3>
        <div className="flex items-center gap-2">
          {hasActiveFilters && (
            <button
              onClick={resetFilters}
              className="text-xs text-[#D85A30] font-medium hover:underline"
            >
              Limpiar
            </button>
          )}
          {onClose && (
            <button onClick={onClose} className="text-[#717a6b] hover:text-[#1b1c1a]">
              <X size={18} />
            </button>
          )}
        </div>
      </div>

      <div className="space-y-5">
        {/* Tipo de producto */}
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#717a6b] mb-3">
            Tipo de huevo
          </p>
          <div className="flex flex-wrap gap-2">
            {PRODUCT_TYPES.map(({ value, label }) => (
              <button
                key={value}
                onClick={() => toggleType(value)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${
                  filters.productType.includes(value)
                    ? 'bg-[#3b7a2e] text-white border-[#3b7a2e]'
                    : 'bg-white text-[#41493d] border-[#c1c9b9] hover:border-[#3b7a2e]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Presentación */}
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#717a6b] mb-3">
            Presentación
          </p>
          <div className="flex flex-wrap gap-2">
            {PRESENTATIONS.map(({ value, label }) => (
              <button
                key={value}
                onClick={() => togglePresentation(value)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${
                  filters.presentation.includes(value)
                    ? 'bg-[#3b7a2e] text-white border-[#3b7a2e]'
                    : 'bg-white text-[#41493d] border-[#c1c9b9] hover:border-[#3b7a2e]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Rango de precio */}
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#717a6b] mb-3">
            Precio máximo
          </p>
          <input
            type="range"
            min={0}
            max={50000}
            step={1000}
            value={filters.priceRange[1]}
            onChange={(e) =>
              setFilters({ priceRange: [filters.priceRange[0], +e.target.value] })
            }
            className="w-full accent-[#3b7a2e]"
          />
          <div className="flex justify-between text-xs text-[#717a6b] mt-1">
            <span>{formatCOP(0)}</span>
            <span className="text-[#3b7a2e] font-semibold">{formatCOP(filters.priceRange[1])}</span>
          </div>
        </div>

        {/* Disponibilidad */}
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#717a6b] mb-3">
            Disponibilidad
          </p>
          <div className="flex gap-2">
            {[
              { value: 'any', label: 'Cualquiera' },
              { value: 'today', label: 'Disponible hoy' },
            ].map(({ value, label }) => (
              <button
                key={value}
                onClick={() =>
                  setFilters({ availability: value as FilterState['availability'] })
                }
                className={`flex-1 py-2 rounded-full text-xs font-medium border transition-all ${
                  filters.availability === value
                    ? 'bg-[#3b7a2e] text-white border-[#3b7a2e]'
                    : 'bg-white text-[#41493d] border-[#c1c9b9] hover:border-[#3b7a2e]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Calificación mínima */}
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#717a6b] mb-3">
            Calificación mínima
          </p>
          <div className="flex gap-1">
            {[0, 3, 4, 4.5].map((rating) => (
              <button
                key={rating}
                onClick={() => setFilters({ minRating: rating })}
                className={`flex-1 py-2 rounded-full text-xs font-medium border transition-all ${
                  filters.minRating === rating
                    ? 'bg-[#f9bd14] text-[#1b1c1a] border-[#f9bd14]'
                    : 'bg-white text-[#41493d] border-[#c1c9b9] hover:border-[#f9bd14]'
                }`}
              >
                {rating === 0 ? 'Todas' : `${rating}+★`}
              </button>
            ))}
          </div>
        </div>

        {/* Municipio */}
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#717a6b] mb-3">
            Municipio
          </p>
          <select
            value={filters.municipio}
            onChange={(e) => setFilters({ municipio: e.target.value })}
            className="w-full px-3 py-2.5 bg-white border border-[#c1c9b9] rounded-xl text-sm text-[#1b1c1a] focus:border-[#3b7a2e] outline-none"
          >
            <option value="">Todos los municipios</option>
            {MUNICIPIOS.map((m) => (
              <option key={m} value={m}>{m}</option>
            ))}
          </select>
        </div>

        {/* Orgánico */}
        <label className="flex items-center gap-3 cursor-pointer group">
          <div className="relative">
            <input
              type="checkbox"
              checked={filters.isOrganic}
              onChange={(e) => setFilters({ isOrganic: e.target.checked })}
              className="sr-only"
            />
            <div className={`w-11 h-6 rounded-full transition-colors ${filters.isOrganic ? 'bg-[#1D9E75]' : 'bg-[#e5e2df]'}`} />
            <div className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${filters.isOrganic ? 'translate-x-5' : ''}`} />
          </div>
          <span className="text-sm text-[#41493d] font-medium">Solo orgánicos certificados</span>
        </label>
      </div>
    </div>
  );
}
