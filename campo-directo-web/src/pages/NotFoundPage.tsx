import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Home, Search } from 'lucide-react';

export default function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#f5f3ee] flex items-center justify-center p-6 page-enter">
      <div className="text-center max-w-md">
        <p className="text-8xl mb-6">🥚</p>
        <h1 className="font-display font-bold text-6xl text-[#3b7a2e] mb-3">404</h1>
        <h2 className="font-display font-semibold text-2xl text-[#1b1c1a] mb-3">
          Esta página se perdió en el campo
        </h2>
        <p className="text-[#717a6b] mb-8 leading-relaxed">
          No encontramos lo que buscabas. Puede que el enlace esté roto o que la página ya no exista.
          ¡No te preocupes, los huevos campesinos siguen disponibles!
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center justify-center gap-2 px-6 py-3 border-2 border-[#c1c9b9] text-[#41493d] font-semibold rounded-full hover:border-[#717a6b] transition-colors"
          >
            <ArrowLeft size={18} />
            Volver
          </button>
          <Link
            to="/"
            className="flex items-center justify-center gap-2 px-6 py-3 bg-[#3b7a2e] text-white font-bold rounded-full hover:bg-[#226117] transition-colors"
          >
            <Home size={18} />
            Ir al inicio
          </Link>
          <Link
            to="/buscar"
            className="flex items-center justify-center gap-2 px-6 py-3 bg-[#f9bd14] text-[#1b1c1a] font-bold rounded-full hover:bg-[#ffdf9d] transition-colors"
          >
            <Search size={18} />
            Buscar
          </Link>
        </div>
      </div>
    </div>
  );
}
