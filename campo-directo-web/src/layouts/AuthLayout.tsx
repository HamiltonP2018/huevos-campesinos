import { Outlet, Link } from 'react-router-dom';
import { Egg } from 'lucide-react';

export function AuthLayout() {
  return (
    <div className="min-h-screen bg-[#f5f3ee] flex flex-col">
      {/* Header simple */}
      <header className="py-4 px-6">
        <Link to="/" className="flex items-center gap-2 w-fit">
          <div className="w-9 h-9 bg-[#3b7a2e] rounded-xl flex items-center justify-center">
            <Egg size={18} className="text-white" />
          </div>
          <span className="font-display font-bold text-lg text-[#1b1c1a]">
            Huevos<span className="text-[#3b7a2e]">Campesinos</span>
          </span>
        </Link>
      </header>

      {/* Background image overlay */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <img
          src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1600&q=60"
          alt=""
          className="w-full h-full object-cover opacity-[0.06]"
        />
      </div>

      <main className="flex-1 flex items-center justify-center px-4 py-8 relative z-10">
        <Outlet />
      </main>

      <footer className="py-4 text-center text-xs text-[#717a6b] relative z-10">
        © 2026 Huevos Campesinos · Universidad del Cauca
      </footer>
    </div>
  );
}
