import { Link } from 'react-router-dom';
import { Egg, MapPin } from 'lucide-react';
import { BRAND, NAV_LABELS } from '../../utils/labels';

export function Footer() {
  return (
    <footer className="bg-[#1b1c1a] text-[#c1c9b9] mt-auto pb-16 md:pb-0">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-[#3b7a2e] rounded-xl flex items-center justify-center">
                <Egg size={18} className="text-white" />
              </div>
              <span className="font-display font-bold text-lg text-white">
                {BRAND.namePart1}<span className="text-[#f2b705]">{BRAND.namePart2}</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed text-[#717a6b] max-w-xs">
              {BRAND.description}
            </p>
            <div className="flex items-center gap-2 mt-4 text-sm text-[#717a6b]">
              <MapPin size={14} className="text-[#93d87f]" />
              {BRAND.location}
            </div>
          </div>

          {/* Nav */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Explorar</h4>
            <ul className="space-y-2 text-sm">
              {[
                { to: '/productos', label: NAV_LABELS.products },
                { to: '/productores', label: NAV_LABELS.producers },
                { to: '/mapa', label: 'Mapa de Productores' },
                { to: '/buscar', label: NAV_LABELS.search },
              ].map(({ to, label }) => (
                <li key={to}>
                  <Link to={to} className="hover:text-[#93d87f] transition-colors">{label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Account */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">{NAV_LABELS.account}</h4>
            <ul className="space-y-2 text-sm">
              {[
                { to: '/auth/login', label: NAV_LABELS.login },
                { to: '/auth/registro', label: NAV_LABELS.register },
                { to: '/cuenta/dashboard', label: 'Dashboard Productor' },
                { to: '/cuenta/mensajes', label: NAV_LABELS.messages },
              ].map(({ to, label }) => (
                <li key={to}>
                  <Link to={to} className="hover:text-[#93d87f] transition-colors">{label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-[#30302e] mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#717a6b]">
          <p>{BRAND.copyright}</p>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-[#93d87f] transition-colors">Términos</a>
            <a href="#" className="hover:text-[#93d87f] transition-colors">Privacidad</a>
            <a href="#" className="hover:text-[#93d87f] transition-colors">Ayuda</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
