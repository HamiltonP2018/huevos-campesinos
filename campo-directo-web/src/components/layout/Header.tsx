import { useState, useRef, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
  Search, User, Heart, Menu, X, Egg, MapPin, ChevronDown, LogOut, LayoutDashboard,
} from 'lucide-react';
import { useAuthStore } from '../../store/authStore';
import { useUIStore } from '../../store/uiStore';
import { MOCK_PRODUCTS } from '../../mocks/products';
import { MOCK_PRODUCERS } from '../../mocks/producers';
import { useDebounce } from '../../hooks/useDebounce';
import { BRAND, NAV_LABELS, SEARCH_LABELS } from '../../utils/labels';

export function Header() {
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthenticated, user, role, logout } = useAuthStore();
  const { mobileMenuOpen, setMobileMenuOpen } = useUIStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const debouncedQuery = useDebounce(searchQuery, 250);
  const searchRef = useRef<HTMLDivElement>(null);
  const userMenuRef = useRef<HTMLDivElement>(null);

  const navLinks = [
    { to: '/productos', label: NAV_LABELS.products },
    { to: '/productores', label: NAV_LABELS.producers },
    { to: '/mapa', label: NAV_LABELS.map, icon: <MapPin size={14} /> },
  ];

  useEffect(() => {
    if (!debouncedQuery.trim()) {
      setSuggestions([]);
      return;
    }
    const q = debouncedQuery.toLowerCase();
    const productSugg = MOCK_PRODUCTS
      .filter((p) => p.name.toLowerCase().includes(q))
      .map((p) => p.name)
      .slice(0, 3);
    const producerSugg = MOCK_PRODUCERS
      .filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.location.vereda.toLowerCase().includes(q) ||
          p.location.municipio.toLowerCase().includes(q)
      )
      .map((p) => `${p.name} — ${p.location.vereda}`)
      .slice(0, 3);
    const typeSugg = ['criollo', 'ecológico', 'doble yema', 'campesino']
      .filter((t) => t.includes(q))
      .slice(0, 2);
    setSuggestions([...typeSugg, ...productSugg, ...producerSugg].slice(0, 8));
  }, [debouncedQuery]);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setShowSuggestions(false);
      }
      if (userMenuRef.current && !userMenuRef.current.contains(e.target as Node)) {
        setShowUserMenu(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleSearch = (q: string) => {
    setSearchQuery(q);
    setShowSuggestions(false);
    if (q.trim()) navigate(`/buscar?q=${encodeURIComponent(q)}`);
  };

  const handleLogout = () => {
    logout();
    setShowUserMenu(false);
    navigate('/');
  };

  const isActive = (to: string) => location.pathname.startsWith(to);

  return (
    <header className="sticky top-0 z-50 glass-header border-b border-[#c1c9b9]/30 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center gap-3">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 shrink-0 group">
          <div className="w-9 h-9 bg-[#3b7a2e] rounded-xl flex items-center justify-center shadow-sm group-hover:bg-[#226117] transition-colors">
            <Egg size={18} className="text-white" />
          </div>
          <span className="font-display font-800 text-lg text-[#1b1c1a] hidden sm:block leading-none">
            {BRAND.namePart1}<span className="text-[#3b7a2e]">{BRAND.namePart2}</span>
          </span>
        </Link>

        {/* Search */}
        <div ref={searchRef} className="flex-1 max-w-lg relative">
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#717a6b]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setShowSuggestions(true);
              }}
              onFocus={() => setShowSuggestions(true)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleSearch(searchQuery);
              }}
              placeholder={SEARCH_LABELS.headerPlaceholder}
              className="w-full pl-9 pr-4 py-2.5 bg-[#f0edea] rounded-full text-sm text-[#1b1c1a] placeholder-[#717a6b] border-2 border-transparent focus:border-[#3b7a2e] focus:bg-white outline-none transition-all"
            />
          </div>
          {showSuggestions && suggestions.length > 0 && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-xl border border-[#c1c9b9]/30 overflow-hidden z-50">
              {suggestions.map((s, i) => (
                <button
                  key={i}
                  onClick={() => handleSearch(s)}
                  className="w-full text-left px-4 py-3 text-sm text-[#1b1c1a] hover:bg-[#f0edea] flex items-center gap-2 transition-colors"
                >
                  <Search size={12} className="text-[#717a6b] shrink-0" />
                  {s}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Nav Links - Desktop */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                isActive(link.to)
                  ? 'text-[#226117] bg-[#aef499]/30'
                  : 'text-[#41493d] hover:text-[#226117] hover:bg-[#f0edea]'
              }`}
            >
              {link.icon}
              {link.label}
            </Link>
          ))}
        </nav>

        {/* User Area */}
        <div className="flex items-center gap-2 shrink-0">
          {isAuthenticated ? (
            <>
              <Link
                to="/favoritos"
                className="hidden sm:flex w-9 h-9 items-center justify-center rounded-full text-[#41493d] hover:bg-[#f0edea] transition-colors"
              >
                <Heart size={18} />
              </Link>
              <div ref={userMenuRef} className="relative">
                <button
                  onClick={() => setShowUserMenu((v) => !v)}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#c1c9b9] hover:border-[#3b7a2e] transition-colors"
                >
                  {user?.avatar ? (
                    <img src={user.avatar} alt={user.name} className="w-7 h-7 rounded-full object-cover" />
                  ) : (
                    <div className="w-7 h-7 rounded-full bg-[#3b7a2e] flex items-center justify-center">
                      <User size={14} className="text-white" />
                    </div>
                  )}
                  <span className="text-sm font-medium text-[#1b1c1a] hidden sm:block max-w-[100px] truncate">
                    {user?.name?.split(' ')[0]}
                  </span>
                  <ChevronDown size={14} className="text-[#717a6b]" />
                </button>
                {showUserMenu && (
                  <div className="absolute right-0 top-full mt-2 w-52 bg-white rounded-2xl shadow-xl border border-[#c1c9b9]/30 overflow-hidden z-50">
                    <div className="px-4 py-3 border-b border-[#f0edea]">
                      <p className="text-sm font-semibold text-[#1b1c1a] truncate">{user?.name}</p>
                      <p className="text-xs text-[#717a6b]">{role === 'producer' ? NAV_LABELS.producer : NAV_LABELS.consumer}</p>
                    </div>
                    <Link
                      to={role === 'producer' ? '/cuenta/dashboard' : '/cuenta/favoritos'}
                      onClick={() => setShowUserMenu(false)}
                      className="flex items-center gap-3 px-4 py-3 text-sm text-[#41493d] hover:bg-[#f0edea] transition-colors"
                    >
                      <LayoutDashboard size={15} />
                      {NAV_LABELS.account}
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-3 px-4 py-3 text-sm text-[#D85A30] hover:bg-[#f0edea] transition-colors"
                    >
                      <LogOut size={15} />
                      {NAV_LABELS.logout}
                    </button>
                  </div>
                )}
              </div>
            </>
          ) : (
            <>
              <Link
                to="/auth/login"
                className="hidden sm:block px-4 py-2 text-sm font-medium text-[#226117] hover:bg-[#f0edea] rounded-full transition-colors"
              >
                {NAV_LABELS.login}
              </Link>
              <Link
                to="/auth/registro"
                className="hidden sm:block px-4 py-2 text-sm font-semibold text-white bg-[#3b7a2e] hover:bg-[#226117] rounded-full transition-colors shadow-sm"
              >
                {NAV_LABELS.register}
              </Link>
            </>
          )}

          {/* Mobile menu toggle */}
          <button
            className="md:hidden w-9 h-9 flex items-center justify-center text-[#41493d] hover:bg-[#f0edea] rounded-full"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#c1c9b9]/20 bg-white">
          <nav className="p-4 space-y-1">
            <Link to="/" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-3 px-3 py-3 rounded-xl text-[#41493d] hover:bg-[#f0edea]">
              Inicio
            </Link>
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-3 px-3 py-3 rounded-xl text-[#41493d] hover:bg-[#f0edea]"
              >
                {link.icon} {link.label}
              </Link>
            ))}
            {!isAuthenticated && (
              <div className="pt-2 border-t border-[#f0edea] flex gap-2">
                <Link to="/auth/login" onClick={() => setMobileMenuOpen(false)} className="flex-1 py-2.5 text-center text-sm font-medium text-[#226117] border border-[#3b7a2e] rounded-full">
                  Ingresar
                </Link>
                <Link to="/auth/registro" onClick={() => setMobileMenuOpen(false)} className="flex-1 py-2.5 text-center text-sm font-semibold text-white bg-[#3b7a2e] rounded-full">
                  Registrarse
                </Link>
              </div>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
