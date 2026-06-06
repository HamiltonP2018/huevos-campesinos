import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { Heart, MessageCircle, Search, MapPin, Clock } from 'lucide-react';

const PRODUCER_NAMES: Record<string, string> = {
  p1: 'Granja El Jardín',
  p2: 'Finca La Rejoya',
  p3: 'Granja El Cascabel',
  p4: 'Granja El Zarzal',
  p5: 'Finca La Guaduilla',
  p6: 'Granja Ancestral Misak',
  p7: 'Finca Las Brisas',
  p8: 'Avícola Los Pinos',
};
import { useAuthStore } from '../store/authStore';
import { useFavoritesStore } from '../store/favoritesStore';
import { productsService } from '../services/productsService';
import { producersService } from '../services/producersService';
import { messagesService } from '../services/messagesService';
import { StarRating } from '../components/shared/StarRating';

export default function ConsumerDashboardPage() {
  const { user } = useAuthStore();
  const { productIds, producerIds } = useFavoritesStore();
  const firstName = user?.name?.split(' ')[0] ?? 'Usuario';

  const { data: conversations } = useQuery({
    queryKey: ['conversations', 'consumer'],
    queryFn: () => messagesService.getConsumerConversations(),
  });

  const { data: favProducts } = useQuery({
    queryKey: ['favorites', 'products', productIds],
    queryFn: async () => {
      const all = await productsService.getAll();
      return all.filter((p) => productIds.includes(p.id)).slice(0, 4);
    },
  });

  const { data: favProducers } = useQuery({
    queryKey: ['favorites', 'producers', producerIds],
    queryFn: async () => {
      const all = await producersService.getAll();
      return all.filter((p) => producerIds.includes(p.id)).slice(0, 3);
    },
  });

  const totalFavs = productIds.length + producerIds.length;
  const unreadCount = conversations?.reduce((sum, c) => sum + c.unreadCount, 0) ?? 0;

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 page-enter">
      {/* Welcome */}
      <div className="bg-gradient-to-br from-[#f9bd14] to-[#f0a800] rounded-3xl p-6 mb-8 text-[#1b1c1a] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-40 h-40 opacity-20">
          <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <ellipse cx="50" cy="55" rx="32" ry="42" fill="currentColor"/>
          </svg>
        </div>
        <div className="relative">
          <p className="text-sm font-medium text-[#6c5000] uppercase tracking-wider mb-1">Mi cuenta</p>
          <h1 className="font-display font-bold text-2xl md:text-3xl">Hola, {firstName} 👋</h1>
          <p className="text-[#6c5000] text-sm mt-2">
            Tienes <strong>{totalFavs} favoritos</strong> guardados{unreadCount > 0 && <> y <strong>{unreadCount} mensaje{unreadCount > 1 ? 's' : ''} nuevo{unreadCount > 1 ? 's' : ''}</strong></>}
          </p>
        </div>
        <div className="flex gap-3 mt-5 relative flex-wrap">
          <Link
            to="/productos"
            className="flex items-center gap-2 px-5 py-2.5 bg-[#1b1c1a] text-white font-semibold rounded-full text-sm hover:bg-[#3b7a2e] transition-colors"
          >
            <Search size={16} />
            Buscar huevos
          </Link>
          <Link
            to="/mapa"
            className="flex items-center gap-2 px-5 py-2.5 bg-white/70 text-[#1b1c1a] font-semibold rounded-full text-sm hover:bg-white transition-colors"
          >
            <MapPin size={16} />
            Ver mapa
          </Link>
        </div>
      </div>

      {/* Quick actions */}
      <div className="grid grid-cols-3 gap-3 mb-8">
        {[
          { icon: Heart, label: 'Favoritos', value: totalFavs, to: '/cuenta/favoritos', color: 'text-[#D85A30]', bg: 'bg-[#D85A30]/10' },
          { icon: MessageCircle, label: 'Mensajes', value: conversations?.length ?? 0, to: '/cuenta/mensajes', color: 'text-[#3b7a2e]', bg: 'bg-[#aef499]/20' },
          { icon: Clock, label: 'Recientes', value: '3', to: '/productos', color: 'text-[#845325]', bg: 'bg-[#fdbc84]/20' },
        ].map(({ icon: Icon, label, value, to, color, bg }) => (
          <Link
            key={label}
            to={to}
            className="bg-white border border-[#e5e2df] rounded-2xl p-4 text-center hover:border-[#c1c9b9] hover:shadow-sm transition-all"
          >
            <div className={`w-10 h-10 ${bg} rounded-xl flex items-center justify-center mx-auto mb-2`}>
              <Icon size={18} className={color} />
            </div>
            <p className="font-display font-bold text-xl text-[#1b1c1a]">{value}</p>
            <p className="text-xs text-[#717a6b] font-medium">{label}</p>
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Favorite products */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display font-semibold text-[#1b1c1a]">Productos Guardados</h2>
            <Link to="/cuenta/favoritos" className="text-sm text-[#226117] font-semibold hover:underline">
              Ver todos
            </Link>
          </div>
          {favProducts && favProducts.length > 0 ? (
            <div className="space-y-2">
              {favProducts.map((product) => (
                <Link
                  key={product.id}
                  to={`/productos/${product.id}`}
                  className="flex items-center gap-3 bg-white border border-[#e5e2df] rounded-2xl p-3 hover:border-[#c1c9b9] hover:shadow-sm transition-all"
                >
                  <img src={product.images[0]} alt={product.name} className="w-14 h-14 rounded-xl object-cover shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-sm text-[#1b1c1a] line-clamp-1">{product.name}</p>
                    <p className="text-xs text-[#717a6b] mt-0.5">{PRODUCER_NAMES[product.producerId] ?? 'Productor'}</p>
                    <p className="text-sm font-bold text-[#226117] mt-0.5">
                      {new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(product.price)}
                    </p>
                  </div>
                  <Heart size={16} className="text-[#D85A30] fill-[#D85A30] shrink-0" />
                </Link>
              ))}
            </div>
          ) : (
            <div className="bg-white border border-[#e5e2df] rounded-2xl p-8 text-center">
              <Heart size={32} className="mx-auto text-[#c1c9b9] mb-3" />
              <p className="text-sm text-[#717a6b]">No tienes productos guardados</p>
              <Link to="/productos" className="inline-block mt-3 text-sm font-semibold text-[#226117] hover:underline">
                Explorar productos
              </Link>
            </div>
          )}
        </div>

        {/* Recent conversations */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display font-semibold text-[#1b1c1a]">Conversaciones</h2>
            <Link to="/cuenta/mensajes" className="text-sm text-[#226117] font-semibold hover:underline">
              Ver todas
            </Link>
          </div>
          {conversations && conversations.length > 0 ? (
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
                      <div className="w-10 h-10 rounded-full bg-[#845325] flex items-center justify-center text-white font-bold text-sm">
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
                    <p className="font-semibold text-sm text-[#1b1c1a] truncate">{conv.participantName}</p>
                    <p className="text-xs text-[#717a6b] truncate mt-0.5">{conv.lastMessage}</p>
                    {conv.productName && (
                      <p className="text-[10px] text-[#845325] font-medium mt-0.5">📦 {conv.productName}</p>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="bg-white border border-[#e5e2df] rounded-2xl p-8 text-center">
              <MessageCircle size={32} className="mx-auto text-[#c1c9b9] mb-3" />
              <p className="text-sm text-[#717a6b]">No tienes conversaciones</p>
              <Link to="/productores" className="inline-block mt-3 text-sm font-semibold text-[#226117] hover:underline">
                Contactar un productor
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* Favorite producers */}
      {favProducers && favProducers.length > 0 && (
        <div className="mt-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display font-semibold text-[#1b1c1a]">Productores Favoritos</h2>
            <Link to="/cuenta/favoritos" className="text-sm text-[#226117] font-semibold hover:underline">
              Ver todos
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {favProducers.map((producer) => (
              <Link
                key={producer.id}
                to={`/productores/${producer.id}`}
                className="bg-white border border-[#e5e2df] rounded-2xl p-4 flex items-center gap-3 hover:border-[#c1c9b9] hover:shadow-sm transition-all"
              >
                <img src={producer.avatar} alt={producer.name} className="w-12 h-12 rounded-xl object-cover shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-sm text-[#1b1c1a] truncate">{producer.name.split(' ').slice(0, 2).join(' ')}</p>
                  <p className="text-xs text-[#717a6b] truncate">{producer.location.municipio}</p>
                  <StarRating rating={producer.rating} reviewCount={producer.reviewCount} />
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
