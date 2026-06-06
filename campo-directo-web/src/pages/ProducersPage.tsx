import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { MapPin, Map } from 'lucide-react';
import { Link } from 'react-router-dom';
import { producersService } from '../services/producersService';
import { ProducerCard } from '../components/shared/ProducerCard';
import { ProducerCardSkeleton } from '../components/ui/Skeleton';
import { MUNICIPIOS } from '../mocks/messages';

export default function ProducersPage() {
  const [selectedMunicipio, setSelectedMunicipio] = useState('');

  const { data: producers, isLoading } = useQuery({
    queryKey: ['producers'],
    queryFn: producersService.getAll,
  });

  const filtered = producers?.filter((p) =>
    selectedMunicipio ? p.location.municipio === selectedMunicipio : true
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 page-enter">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <h1 className="font-display font-bold text-2xl md:text-3xl text-[#1b1c1a]">
            Productores del Cauca
          </h1>
          <p className="text-[#717a6b] mt-1">
            {filtered?.length ?? 0} productores activos
          </p>
        </div>
        <Link
          to="/mapa"
          className="flex items-center gap-2 px-5 py-2.5 bg-[#3b7a2e] text-white rounded-full text-sm font-semibold hover:bg-[#226117] transition-colors shadow-sm"
        >
          <Map size={16} />
          Ver en mapa
        </Link>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2 mb-6">
        <button
          onClick={() => setSelectedMunicipio('')}
          className={`px-4 py-2 rounded-full text-sm font-medium border transition-all ${
            selectedMunicipio === ''
              ? 'bg-[#3b7a2e] text-white border-[#3b7a2e]'
              : 'bg-white text-[#41493d] border-[#c1c9b9] hover:border-[#3b7a2e]'
          }`}
        >
          Todos
        </button>
        {MUNICIPIOS.map((m) => (
          <button
            key={m}
            onClick={() => setSelectedMunicipio(m)}
            className={`px-4 py-2 rounded-full text-sm font-medium border transition-all ${
              selectedMunicipio === m
                ? 'bg-[#3b7a2e] text-white border-[#3b7a2e]'
                : 'bg-white text-[#41493d] border-[#c1c9b9] hover:border-[#3b7a2e]'
            }`}
          >
            <span className="flex items-center gap-1">
              <MapPin size={12} />
              {m}
            </span>
          </button>
        ))}
      </div>

      {/* Grid */}
      {isLoading ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {Array.from({ length: 8 }).map((_, i) => <ProducerCardSkeleton key={i} />)}
        </div>
      ) : filtered?.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-4xl mb-4">🌿</p>
          <p className="text-[#717a6b]">No hay productores en este municipio</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filtered?.map((producer) => (
            <ProducerCard key={producer.id} producer={producer} />
          ))}
        </div>
      )}
    </div>
  );
}
