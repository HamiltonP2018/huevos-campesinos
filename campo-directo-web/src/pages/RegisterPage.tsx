import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { User, Mail, Lock, Phone, ArrowRight, ArrowLeft, CheckCircle } from 'lucide-react';
import { authService } from '../services/authService';
import { useAuthStore } from '../store/authStore';
import { useUIStore } from '../store/uiStore';

const schema = z.object({
  name: z.string().min(3, 'Nombre muy corto'),
  email: z.string().email('Correo inválido'),
  phone: z.string().min(10, 'Teléfono inválido'),
  role: z.enum(['producer', 'consumer']),
  password: z.string().min(6, 'Mínimo 6 caracteres'),
  confirmPassword: z.string(),
}).refine((d) => d.password === d.confirmPassword, {
  message: 'Las contraseñas no coinciden',
  path: ['confirmPassword'],
});
type FormData = z.infer<typeof schema>;

export default function RegisterPage() {
  const navigate = useNavigate();
  const { login } = useAuthStore();
  const { addToast } = useUIStore();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);

  const { register, handleSubmit, formState: { errors }, watch, trigger } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { role: 'consumer' },
  });

  const role = watch('role');

  const nextStep = async () => {
    const valid = await trigger(step === 1 ? ['role'] : ['name', 'phone', 'email']);
    if (valid) setStep((s) => s + 1);
  };

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    try {
      const { user, token } = await authService.register(data);
      login(user, token);
      addToast('¡Cuenta creada con éxito! Bienvenido a HuevosCampesinos.', 'success');
      navigate(data.role === 'producer' ? '/cuenta/dashboard' : '/');
    } catch (err: any) {
      addToast('Error al crear la cuenta. Intenta de nuevo.', 'error');
    } finally {
      setLoading(false);
    }
  };

  const steps = [
    { label: 'Rol', number: 1 },
    { label: 'Datos', number: 2 },
    { label: 'Acceso', number: 3 },
  ];

  return (
    <div className="w-full max-w-md">
      <div className="bg-white rounded-3xl shadow-xl border border-[#e5e2df] p-8">
        <div className="text-center mb-6">
          <h1 className="font-display font-bold text-2xl text-[#1b1c1a] mb-1">Crear cuenta</h1>
          <p className="text-sm text-[#717a6b]">Únete a la comunidad HuevosCampesinos</p>
        </div>

        {/* Progress */}
        <div className="flex items-center gap-2 mb-8">
          {steps.map(({ label, number }, i) => (
            <div key={number} className="flex items-center gap-2 flex-1">
              <div className={`flex items-center justify-center w-8 h-8 rounded-full text-xs font-bold transition-all ${
                step > number ? 'bg-[#1D9E75] text-white' : step === number ? 'bg-[#3b7a2e] text-white' : 'bg-[#f0edea] text-[#717a6b]'
              }`}>
                {step > number ? <CheckCircle size={14} strokeWidth={3} /> : number}
              </div>
              <span className={`text-xs font-medium hidden sm:block ${step === number ? 'text-[#226117]' : 'text-[#717a6b]'}`}>
                {label}
              </span>
              {i < steps.length - 1 && (
                <div className={`flex-1 h-0.5 transition-colors ${step > number ? 'bg-[#3b7a2e]' : 'bg-[#e5e2df]'}`} />
              )}
            </div>
          ))}
        </div>

        <form onSubmit={handleSubmit(onSubmit)}>
          {/* Step 1: Role */}
          {step === 1 && (
            <div className="space-y-4">
              <p className="font-display font-semibold text-[#1b1c1a] mb-4">¿Cuál es tu rol?</p>
              <div className="grid grid-cols-1 gap-3">
                <label className={`flex items-start gap-4 p-4 rounded-2xl border-2 cursor-pointer transition-all ${role === 'consumer' ? 'border-[#3b7a2e] bg-[#aef499]/10' : 'border-[#e5e2df] hover:border-[#c1c9b9]'}`}>
                  <input type="radio" value="consumer" {...register('role')} className="sr-only" />
                  <div className="w-12 h-12 rounded-xl bg-[#f9bd14]/20 flex items-center justify-center text-2xl shrink-0">🛒</div>
                  <div>
                    <p className="font-semibold text-[#1b1c1a]">Soy Consumidor</p>
                    <p className="text-xs text-[#717a6b] mt-0.5">Busco huevos campesinos frescos del Cauca directamente del productor</p>
                  </div>
                </label>
                <label className={`flex items-start gap-4 p-4 rounded-2xl border-2 cursor-pointer transition-all ${role === 'producer' ? 'border-[#3b7a2e] bg-[#aef499]/10' : 'border-[#e5e2df] hover:border-[#c1c9b9]'}`}>
                  <input type="radio" value="producer" {...register('role')} className="sr-only" />
                  <div className="w-12 h-12 rounded-xl bg-[#3b7a2e]/10 flex items-center justify-center text-2xl shrink-0">🌿</div>
                  <div>
                    <p className="font-semibold text-[#1b1c1a]">Soy Productor</p>
                    <p className="text-xs text-[#717a6b] mt-0.5">Tengo una granja en el Cauca y quiero vender mis huevos directamente</p>
                  </div>
                </label>
              </div>
            </div>
          )}

          {/* Step 2: Personal data */}
          {step === 2 && (
            <div className="space-y-4">
              <p className="font-display font-semibold text-[#1b1c1a] mb-2">Tus datos personales</p>
              {[
                { name: 'name', label: 'Nombre completo', icon: User, type: 'text', placeholder: 'Hamilton Efraín Pipicano' },
                { name: 'email', label: 'Correo electrónico', icon: Mail, type: 'email', placeholder: 'tu@correo.com' },
                { name: 'phone', label: 'Teléfono / WhatsApp', icon: Phone, type: 'tel', placeholder: '+57 312 456 7890' },
              ].map(({ name, label, icon: Icon, type, placeholder }) => (
                <div key={name}>
                  <label className="block text-xs font-semibold text-[#1b1c1a] mb-1.5">{label}</label>
                  <div className="relative">
                    <Icon size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#717a6b]" />
                    <input
                      {...register(name as any)}
                      type={type}
                      placeholder={placeholder}
                      className={`w-full pl-10 pr-4 py-3 bg-[#f6f3f0] border-2 rounded-xl text-sm outline-none transition-all ${(errors as any)[name] ? 'border-[#ba1a1a]' : 'border-transparent focus:border-[#3b7a2e] focus:bg-white'}`}
                    />
                  </div>
                  {(errors as any)[name] && <p className="text-xs text-[#ba1a1a] mt-1">{(errors as any)[name]?.message}</p>}
                </div>
              ))}
            </div>
          )}

          {/* Step 3: Password */}
          {step === 3 && (
            <div className="space-y-4">
              <p className="font-display font-semibold text-[#1b1c1a] mb-2">Elige tu contraseña</p>
              {[
                { name: 'password', label: 'Contraseña', placeholder: 'Mínimo 6 caracteres' },
                { name: 'confirmPassword', label: 'Confirmar contraseña', placeholder: 'Repite la contraseña' },
              ].map(({ name, label, placeholder }) => (
                <div key={name}>
                  <label className="block text-xs font-semibold text-[#1b1c1a] mb-1.5">{label}</label>
                  <div className="relative">
                    <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#717a6b]" />
                    <input
                      {...register(name as any)}
                      type="password"
                      placeholder={placeholder}
                      className={`w-full pl-10 pr-4 py-3 bg-[#f6f3f0] border-2 rounded-xl text-sm outline-none transition-all ${(errors as any)[name] ? 'border-[#ba1a1a]' : 'border-transparent focus:border-[#3b7a2e] focus:bg-white'}`}
                    />
                  </div>
                  {(errors as any)[name] && <p className="text-xs text-[#ba1a1a] mt-1">{(errors as any)[name]?.message}</p>}
                </div>
              ))}
            </div>
          )}

          {/* Navigation */}
          <div className="flex gap-3 mt-6">
            {step > 1 && (
              <button
                type="button"
                onClick={() => setStep((s) => s - 1)}
                className="flex items-center gap-2 px-5 py-3 border-2 border-[#c1c9b9] text-[#41493d] font-semibold rounded-xl hover:border-[#717a6b] transition-colors"
              >
                <ArrowLeft size={16} />
                Atrás
              </button>
            )}
            {step < 3 ? (
              <button
                type="button"
                onClick={nextStep}
                className="flex-1 flex items-center justify-center gap-2 py-3 bg-[#3b7a2e] hover:bg-[#226117] text-white font-bold rounded-xl transition-colors"
              >
                Continuar
                <ArrowRight size={16} />
              </button>
            ) : (
              <button
                type="submit"
                disabled={loading}
                className="flex-1 flex items-center justify-center gap-2 py-3 bg-[#3b7a2e] hover:bg-[#226117] disabled:opacity-50 text-white font-bold rounded-xl transition-colors"
              >
                {loading ? (
                  <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>Crear cuenta <CheckCircle size={16} /></>
                )}
              </button>
            )}
          </div>
        </form>

        <p className="text-center text-sm text-[#717a6b] mt-5">
          ¿Ya tienes cuenta?{' '}
          <Link to="/auth/login" className="text-[#226117] font-semibold hover:underline">
            Ingresar
          </Link>
        </p>
      </div>
    </div>
  );
}
