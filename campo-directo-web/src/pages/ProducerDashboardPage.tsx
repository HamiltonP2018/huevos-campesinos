import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import {
  MessageCircle, Eye, BarChart3, Package, Plus, RefreshCw, CheckCircle, XCircle,
} from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import { productsService } from '../services/productsService';
import { MOCK_CONVERSATIONS_PRODUCER } from '../mocks/messages';
import { AvailabilityBadge } from '../components/shared/AvailabilityBadge';
import { useUIStore } from '../store/uiStore';
import type { Product } from '../types/domain';

const STATS = [
  { label: 'Mensajes nuevos', value: 12, icon: MessageCircle, color: 'text-[#3b7a2e]', bg: 'bg-[#aef499]/20' },
  { label: 'Visitas esta semana', value: 1240, icon: Eye, color: 'text-[#845325]', bg: 'bg-[#fdbc84]/20' },
  { label: 'Disponibilidad', value: '84%', icon: BarChart3, color: 'text-[#1D9E75]', bg: 'bg-[#1D9E75]/10' },
  { label: 'Productos activos', value: 3, icon: Package, color: 'text-[#6c5000]', bg: 'bg-[#f9bd14]/20' },
];

export default function ProducerDashboardPage() {
  const { user } = useAuthStore();
  const { addToast } = useUIStore();
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const { data: products, refetch } = useQuery({
    queryKey: ['products', 'my', user?.id],
    queryFn: () => productsService.getByProducer('p1'),
  });

  const conversations = MOCK_CONVERSATIONS_PRODUCER;
  const firstName = user?.name?.split(' ')[0] ?? 'Productor';

  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Buenos días' : hour < 18 ? 'Buenas tardes' : 'Buenas noches';

  const handleToggleAvailability = async (product: Product) => {
    setUpdatingId(product.id);
    const next = product.availability === 'today' ? 'out_of_stock' : 'today';
    await productsService.updateAvailability(product.id, next);
    await refetch();
    addToast(`${product.name}: ${next === 'today' ? 'Disponible hoy ✓' : 'Marcado como agotado'}`, next === 'today' ? 'success' : 'info');
    setUpdatingId(null);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 page-enter">
      {/* Greeting */}
      <div className="bg-[#3b7a2e] rounded-3xl p-6 mb-8 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1200&q=60" className="w-full h-full object-cover" alt="" />
        </div>
        <div className="relative">
          <p className="text-sm text-[#c3ffae] font-medium uppercase tracking-wider mb-1">{greeting}, productor</p>
          <h1 className="font-display font-bold text-2xl md:text-3xl">{firstName} 👋</h1>
          <p className="text-[#c3ffae] mt-2 text-sm">Tienes <strong>12 mensajes nuevos</strong> y <strong>1,240 visitas</strong> esta semana</p>
        </div>
        <div className="flex gap-3 mt-5 relative">
          <Link
            to="/cuenta/mensajes"
            className="flex items-center gap-2 px-5 py-2.5 bg-white text-[#226117] font-semibold rounded-full text-sm hover:bg-[#f0edea] transition-colors"
          >
            <MessageCircle size={16} />
            Ver mensajes
          </Link>
          <Link
            to="/cuenta/nuevo-producto"
            className="flex items-center gap-2 px-5 py-2.5 bg-[#f9bd14] text-[#1b1c1a] font-semibold rounded-full text-sm hover:bg-[#ffdf9d] transition-colors"
          >
            <Plus size={16} />
            Publicar
          </Link>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {STATS.map(({ label, value, icon: Icon, color, bg }) => (
          <div key={label} className="bg-white rounded-2xl p-5 border border-[#e5e2df]">
            <div className={`w-11 h-11 ${bg} rounded-xl flex items-center justify-center mb-3`}>
              <Icon size={20} className={color} />
            </div>
            <p className="font-display font-bold text-2xl text-[#1b1c1a]">{value}</p>
            <p className="text-xs text-[#717a6b] mt-1 font-medium">{label}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Mis productos */}
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display font-semibold text-lg text-[#1b1c1a]">Mis Productos</h2>
            <Link
              to="/cuenta/nuevo-producto"
              className="flex items-center gap-1.5 px-4 py-2 bg-[#3b7a2e] text-white rounded-full text-sm font-semibold hover:bg-[#226117] transition-colors"
            >
              <Plus size={14} />
              Nuevo
            </Link>
          </div>
          <div className="space-y-3">
            {products?.map((product) => (
              <div key={product.id} className="bg-white rounded-2xl border border-[#e5e2df] p-4 flex items-center gap-4">
                <img
                  src={product.images[0]}
                  alt={product.name}
                  className="w-16 h-16 rounded-xl object-cover shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-sm text-[#1b1c1a] line-clamp-1">{product.name}</h3>
                  <p className="text-xs text-[#717a6b] mt-0.5">
                    {new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(product.price)}
                  </p>
                  <div className="mt-1.5">
                    <AvailabilityBadge availability={product.availability} />
                  </div>
                </div>
                <div className="flex flex-col gap-2 shrink-0">
                  <button
                    onClick={() => handleToggleAvailability(product)}
                    disabled={updatingId === product.id}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all disabled:opacity-50 ${
                      product.availability === 'today'
                        ? 'bg-[#ba1a1a]/10 text-[#ba1a1a] hover:bg-[#ba1a1a]/20'
                        : 'bg-[#1D9E75]/10 text-[#1D9E75] hover:bg-[#1D9E75]/20'
                    }`}
                  >
                    {updatingId === product.id ? (
                      <span className="w-3.5 h-3.5 border border-current border-t-transparent rounded-full animate-spin" />
                    ) : product.availability === 'today' ? (
                      <><XCircle size={12} /> Agotar</>
                    ) : (
                      <><CheckCircle size={12} /> Disponible</>
                    )}
                  </button>
                  <button className="flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold bg-[#f0edea] text-[#41493d] hover:bg-[#e5e2df] transition-colors">
                    <RefreshCw size={11} />
                    Editar
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mensajes recientes */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display font-semibold text-lg text-[#1b1c1a]">Mensajes</h2>
            <Link to="/cuenta/mensajes" className="text-sm text-[#226117] font-semibold hover:underline">
              Ver todos
            </Link>
          </div>
          <div className="space-y-2">
            {conversations.map((conv) => (
              <Link
                key={conv.id}
                to={`/cuenta/mensajes?conv=${conv.id}`}
                className={`flex items-start gap-3 p-3 rounded-2xl border transition-all hover:bg-[#f6f3f0] ${
                  conv.unreadCount > 0 ? 'bg-[#aef499]/10 border-[#3b7a2e]/20' : 'bg-white border-[#e5e2df]'
                }`}
              >
                <div className="relative shrink-0">
                  {conv.participantAvatar ? (
                    <img src={conv.participantAvatar} alt={conv.participantName} className="w-10 h-10 rounded-full object-cover" />
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-[#3b7a2e] flex items-center justify-center text-white font-bold">
                      {conv.participantName[0]}
                    </div>
                  )}
                  {conv.unreadCount > 0 && (
                    <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-[#D85A30] text-white text-[9px] font-bold rounded-full flex items-center justify-center">
                      {conv.unreadCount}
                    </span>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-baseline justify-between">
                    <p className="font-semibold text-sm text-[#1b1c1a] truncate">{conv.participantName}</p>
                    <span className="text-[10px] text-[#717a6b] shrink-0 ml-2">
                      {new Date(conv.lastMessageTime).toLocaleTimeString('es-CO', { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                  <p className="text-xs text-[#717a6b] truncate mt-0.5">{conv.lastMessage}</p>
                  {conv.productName && (
                    <p className="text-[10px] text-[#845325] font-medium mt-0.5">📦 {conv.productName}</p>
                  )}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
