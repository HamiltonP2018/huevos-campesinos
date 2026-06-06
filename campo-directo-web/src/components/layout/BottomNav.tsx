import { Link, useLocation } from 'react-router-dom';
import { Home, Search, MapPin, ShoppingBasket, User, Heart, MessageCircle } from 'lucide-react';
import { useAuthStore } from '../../store/authStore';
import { MOCK_CONVERSATIONS_PRODUCER, MOCK_CONVERSATIONS_CONSUMER } from '../../mocks/messages';

export function BottomNav() {
  const location = useLocation();
  const { isAuthenticated, role } = useAuthStore();

  const totalUnread = isAuthenticated
    ? (role === 'producer' ? MOCK_CONVERSATIONS_PRODUCER : MOCK_CONVERSATIONS_CONSUMER)
        .reduce((acc, c) => acc + c.unreadCount, 0)
    : 0;

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  const navItems = isAuthenticated
    ? [
        { to: '/', icon: Home, label: 'Inicio' },
        { to: '/buscar', icon: Search, label: 'Buscar' },
        { to: '/mapa', icon: MapPin, label: 'Mapa' },
        {
          to: '/cuenta/mensajes',
          icon: MessageCircle,
          label: 'Mensajes',
          badge: totalUnread,
        },
        {
          to: role === 'producer' ? '/cuenta/dashboard' : '/cuenta/favoritos',
          icon: role === 'producer' ? User : Heart,
          label: role === 'producer' ? 'Mi Cuenta' : 'Favoritos',
        },
      ]
    : [
        { to: '/', icon: Home, label: 'Inicio' },
        { to: '/buscar', icon: Search, label: 'Buscar' },
        { to: '/mapa', icon: MapPin, label: 'Mapa' },
        { to: '/productos', icon: ShoppingBasket, label: 'Productos' },
        { to: '/auth/login', icon: User, label: 'Mi Cuenta' },
      ];

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/95 backdrop-blur border-t border-[#c1c9b9]/30 safe-area-inset-bottom">
      <div className="flex justify-around items-center py-1">
        {navItems.map(({ to, icon: Icon, label, badge }) => {
          const active = isActive(to);
          return (
            <Link
              key={to}
              to={to}
              className={`relative flex flex-col items-center gap-0.5 px-3 py-2 min-w-[52px] transition-colors ${
                active ? 'text-[#226117]' : 'text-[#717a6b]'
              }`}
            >
              <div className="relative">
                <Icon size={22} strokeWidth={active ? 2.5 : 1.75} />
                {badge && badge > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#D85A30] text-white text-[9px] font-bold rounded-full flex items-center justify-center">
                    {badge > 9 ? '9+' : badge}
                  </span>
                )}
              </div>
              <span className={`text-[10px] font-medium leading-none ${active ? 'text-[#226117]' : ''}`}>
                {label}
              </span>
              {active && (
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 bg-[#3b7a2e] rounded-full" />
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
