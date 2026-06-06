import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Eye, EyeOff, Lock, Mail, ArrowRight } from 'lucide-react';
import { authService } from '../services/authService';
import { useAuthStore } from '../store/authStore';
import { useUIStore } from '../store/uiStore';

const schema = z.object({
  email: z.string().email('Correo inválido'),
  password: z.string().min(4, 'Contraseña muy corta'),
});
type FormData = z.infer<typeof schema>;

export default function LoginPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { login } = useAuthStore();
  const { addToast } = useUIStore();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const { register, handleSubmit, formState: { errors }, setError } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const returnUrl = searchParams.get('returnUrl') ?? '/';

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    try {
      const { user, token } = await authService.login(data.email, data.password);
      login(user, token);
      addToast(`Bienvenido, ${user.name.split(' ')[0]}!`, 'success');
      navigate(user.role === 'producer' ? '/cuenta/dashboard' : returnUrl);
    } catch (err: any) {
      setError('root', { message: err.message });
    } finally {
      setLoading(false);
    }
  };

  const loginDemo = async (role: 'producer' | 'consumer') => {
    setLoading(true);
    try {
      const { user, token } = role === 'producer'
        ? await authService.getDemoProducer()
        : await authService.getDemoConsumer();
      login(user, token);
      addToast(`Bienvenido, ${user.name.split(' ')[0]}!`, 'success');
      navigate(role === 'producer' ? '/cuenta/dashboard' : '/');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-sm">
      <div className="bg-white rounded-3xl shadow-xl border border-[#e5e2df] p-8">
        <div className="text-center mb-8">
          <h1 className="font-display font-bold text-2xl text-[#1b1c1a] mb-1">Bienvenido</h1>
          <p className="text-sm text-[#717a6b]">Ingresa a tu cuenta de HuevosCampesinos</p>
        </div>

        {/* Demo buttons */}
        <div className="space-y-2 mb-6">
          <p className="text-xs font-bold uppercase tracking-wider text-[#717a6b] text-center">Acceso rápido demo</p>
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => loginDemo('producer')}
              disabled={loading}
              className="py-3 text-xs font-semibold bg-[#aef499]/30 text-[#226117] border border-[#3b7a2e]/20 rounded-xl hover:bg-[#aef499]/50 transition-colors disabled:opacity-50"
            >
              🌿 Soy Productor
            </button>
            <button
              onClick={() => loginDemo('consumer')}
              disabled={loading}
              className="py-3 text-xs font-semibold bg-[#f9bd14]/10 text-[#6c5000] border border-[#f9bd14]/30 rounded-xl hover:bg-[#f9bd14]/20 transition-colors disabled:opacity-50"
            >
              🛒 Soy Consumidor
            </button>
          </div>
        </div>

        <div className="relative flex items-center gap-3 mb-6">
          <div className="flex-1 h-px bg-[#e5e2df]" />
          <span className="text-xs text-[#717a6b] font-medium">o ingresa con tu cuenta</span>
          <div className="flex-1 h-px bg-[#e5e2df]" />
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* Email */}
          <div>
            <label className="block text-xs font-semibold text-[#1b1c1a] mb-1.5">Correo electrónico</label>
            <div className="relative">
              <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#717a6b]" />
              <input
                {...register('email')}
                type="email"
                placeholder="tu@correo.com"
                className={`w-full pl-10 pr-4 py-3 bg-[#f6f3f0] border-2 rounded-xl text-sm text-[#1b1c1a] placeholder-[#717a6b] outline-none transition-all ${errors.email ? 'border-[#ba1a1a]' : 'border-transparent focus:border-[#3b7a2e] focus:bg-white'}`}
              />
            </div>
            {errors.email && <p className="text-xs text-[#ba1a1a] mt-1">{errors.email.message}</p>}
          </div>

          {/* Password */}
          <div>
            <label className="block text-xs font-semibold text-[#1b1c1a] mb-1.5">Contraseña</label>
            <div className="relative">
              <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#717a6b]" />
              <input
                {...register('password')}
                type={showPassword ? 'text' : 'password'}
                placeholder="••••••"
                className={`w-full pl-10 pr-10 py-3 bg-[#f6f3f0] border-2 rounded-xl text-sm text-[#1b1c1a] placeholder-[#717a6b] outline-none transition-all ${errors.password ? 'border-[#ba1a1a]' : 'border-transparent focus:border-[#3b7a2e] focus:bg-white'}`}
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#717a6b] hover:text-[#1b1c1a]"
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
            {errors.password && <p className="text-xs text-[#ba1a1a] mt-1">{errors.password.message}</p>}
          </div>

          {errors.root && (
            <div className="px-4 py-3 bg-[#ffdad6] rounded-xl text-sm text-[#ba1a1a] font-medium">
              {errors.root.message}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 bg-[#3b7a2e] hover:bg-[#226117] disabled:opacity-50 text-white font-bold rounded-xl flex items-center justify-center gap-2 transition-all"
          >
            {loading ? (
              <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <>Ingresar <ArrowRight size={16} /></>
            )}
          </button>
        </form>

        <div className="text-center mt-6 text-sm text-[#717a6b]">
          ¿No tienes cuenta?{' '}
          <Link to="/auth/registro" className="text-[#226117] font-semibold hover:underline">
            Regístrate gratis
          </Link>
        </div>
        <div className="text-center mt-1">
          <p className="text-xs text-[#717a6b]">
            Demo: <code className="bg-[#f0edea] px-1.5 py-0.5 rounded text-[#226117]">productor@demo.co</code> / <code className="bg-[#f0edea] px-1.5 py-0.5 rounded text-[#226117]">demo123</code>
          </p>
        </div>
      </div>
    </div>
  );
}
