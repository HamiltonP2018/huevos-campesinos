import { useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { Link } from 'react-router-dom';
import { MapPin, Star, CheckCircle, SlidersHorizontal, X } from 'lucide-react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { MOCK_PRODUCERS } from '../mocks/producers';
import type { Producer } from '../types/domain';

// Fix Leaflet default icon
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

const createCustomIcon = (isVerified: boolean) =>
  L.divIcon({
    className: 'custom-marker',
    html: `<div style="
      background: ${isVerified ? '#226117' : '#845325'};
      width: 36px; height: 36px;
      border-radius: 50% 50% 50% 0;
      transform: rotate(-45deg);
      border: 3px solid white;
      box-shadow: 0 2px 8px rgba(0,0,0,0.25);
      display: flex; align-items: center; justify-content: center;
    ">
      <span style="transform: rotate(45deg); font-size: 14px;">🥚</span>
    </div>`,
    iconSize: [36, 36],
    iconAnchor: [18, 36],
    popupAnchor: [0, -36],
  });

export default function MapPage() {
  const [selected, setSelected] = useState<Producer | null>(null);
  const [filter, setFilter] = useState<'all' | 'verified' | 'organic'>('all');

  const filtered = MOCK_PRODUCERS.filter((p) => {
    if (!p.isActive) return false;
    if (filter === 'verified') return p.isVerified;
    if (filter === 'organic') return p.certifications.some((c) => c.toLowerCase().includes('orgánico') || c.toLowerCase().includes('organico'));
    return true;
  });

  const POPAYAN_CENTER: [number, number] = [2.4448, -76.6147];

  return (
    <div className="h-[calc(100vh-128px)] md:h-[calc(100vh-64px)] flex flex-col page-enter">
      {/* Filter bar */}
      <div className="glass-panel border-b border-[#c1c9b9]/20 px-4 py-2.5 flex items-center gap-3 overflow-x-auto hide-scrollbar shrink-0 z-10">
        <span className="text-xs font-bold uppercase tracking-wider text-[#717a6b] shrink-0 flex items-center gap-1">
          <SlidersHorizontal size={12} />
          Filtrar
        </span>
        {[
          { value: 'all', label: 'Todos' },
          { value: 'verified', label: 'Verificados' },
          { value: 'organic', label: 'Orgánicos' },
        ].map(({ value, label }) => (
          <button
            key={value}
            onClick={() => setFilter(value as typeof filter)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium border whitespace-nowrap transition-all ${
              filter === value
                ? 'bg-[#3b7a2e] text-white border-[#3b7a2e]'
                : 'bg-white text-[#41493d] border-[#c1c9b9] hover:border-[#3b7a2e]'
            }`}
          >
            {label}
          </button>
        ))}
        <span className="text-xs text-[#717a6b] ml-2 shrink-0">
          {filtered.length} productores
        </span>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Map */}
        <div className="flex-1 relative z-0">
          <MapContainer
            center={POPAYAN_CENTER}
            zoom={10}
            style={{ height: '100%', width: '100%' }}
            className="z-0"
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a>'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {filtered.map((producer) => (
              <Marker
                key={producer.id}
                position={[producer.location.lat, producer.location.lng]}
                icon={createCustomIcon(producer.isVerified)}
                eventHandlers={{
                  click: () => setSelected(producer),
                }}
              >
                <Popup>
                  <div className="p-1">
                    <div className="flex items-center gap-2 mb-2">
                      <img
                        src={producer.avatar}
                        alt={producer.name}
                        className="w-10 h-10 rounded-lg object-cover"
                      />
                      <div>
                        <p className="font-semibold text-sm">{producer.name.split(' ').slice(0, 2).join(' ')}</p>
                        <p className="text-xs text-gray-500">{producer.farmName}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 mb-2">
                      <Star size={11} className="text-yellow-400 fill-yellow-400" strokeWidth={0} />
                      <span className="text-xs font-bold">{producer.rating}</span>
                      <span className="text-xs text-gray-400">({producer.reviewCount})</span>
                    </div>
                    <Link
                      to={`/productores/${producer.id}`}
                      className="block text-center w-full py-1.5 bg-[#3b7a2e] text-white text-xs font-semibold rounded-lg hover:bg-[#226117] transition-colors"
                    >
                      Ver perfil →
                    </Link>
                  </div>
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </div>

        {/* Producer list sidebar */}
        <div className="hidden md:flex flex-col w-80 bg-white border-l border-[#e5e2df] overflow-y-auto">
          <div className="p-4 border-b border-[#e5e2df] sticky top-0 bg-white">
            <h2 className="font-display font-semibold text-[#1b1c1a]">Productores</h2>
            <p className="text-xs text-[#717a6b]">{filtered.length} disponibles</p>
          </div>
          <div className="divide-y divide-[#f0edea]">
            {filtered.map((producer) => (
              <button
                key={producer.id}
                onClick={() => setSelected(producer)}
                className={`w-full flex items-center gap-3 p-3 text-left hover:bg-[#f6f3f0] transition-colors ${selected?.id === producer.id ? 'bg-[#f6f3f0] border-l-4 border-[#3b7a2e]' : ''}`}
              >
                <div className="relative shrink-0">
                  <img
                    src={producer.avatar}
                    alt={producer.name}
                    className="w-12 h-12 rounded-xl object-cover"
                  />
                  {producer.isVerified && (
                    <span className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-[#1D9E75] rounded-full flex items-center justify-center border border-white">
                      <CheckCircle size={9} className="text-white" strokeWidth={3} />
                    </span>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-sm text-[#1b1c1a] truncate">{producer.name}</p>
                  <p className="text-xs text-[#717a6b] truncate">{producer.farmName}</p>
                  <p className="text-xs text-[#717a6b] flex items-center gap-1">
                    <MapPin size={9} />
                    {producer.location.municipio}
                    {producer.distanceKm && (
                      <span className="text-[#3b7a2e] font-semibold ml-1">· {producer.distanceKm} km</span>
                    )}
                  </p>
                </div>
                <div className="shrink-0 text-right">
                  <div className="flex items-center gap-0.5">
                    <Star size={11} className="text-[#f9bd14] fill-[#f9bd14]" strokeWidth={0} />
                    <span className="text-xs font-bold text-[#1b1c1a]">{producer.rating}</span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile - Selected producer card */}
      {selected && (
        <div className="md:hidden glass-panel border-t border-[#c1c9b9]/20 p-3 flex items-center gap-3">
          <img src={selected.avatar} alt={selected.name} className="w-11 h-11 rounded-xl object-cover shrink-0" />
          <div className="flex-1 min-w-0">
            <p className="font-semibold text-sm truncate">{selected.name}</p>
            <p className="text-xs text-[#717a6b]">{selected.location.municipio}</p>
            <div className="flex items-center gap-1">
              <Star size={11} className="text-[#f9bd14] fill-[#f9bd14]" strokeWidth={0} />
              <span className="text-xs font-bold">{selected.rating}</span>
            </div>
          </div>
          <Link
            to={`/productores/${selected.id}`}
            className="px-3 py-2 bg-[#3b7a2e] text-white text-xs font-semibold rounded-full shrink-0"
          >
            Ver perfil
          </Link>
          <button
            onClick={() => setSelected(null)}
            className="w-8 h-8 flex items-center justify-center text-[#717a6b] hover:text-[#1b1c1a] shrink-0"
          >
            <X size={16} />
          </button>
        </div>
      )}
    </div>
  );
}
