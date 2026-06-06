import { CheckCircle, XCircle, Info, X } from 'lucide-react';
import { useUIStore } from '../../store/uiStore';

export function ToastContainer() {
  const { toasts, removeToast } = useUIStore();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-24 md:bottom-6 right-4 z-[100] flex flex-col gap-2 max-w-[320px]">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`flex items-start gap-3 px-4 py-3 rounded-2xl shadow-lg text-white text-sm font-medium animate-[fadeSlideIn_0.25s_ease-out] ${
            toast.type === 'success'
              ? 'bg-[#1D9E75]'
              : toast.type === 'error'
              ? 'bg-[#ba1a1a]'
              : 'bg-[#3b7a2e]'
          }`}
        >
          <span className="mt-0.5 shrink-0">
            {toast.type === 'success' ? (
              <CheckCircle size={16} />
            ) : toast.type === 'error' ? (
              <XCircle size={16} />
            ) : (
              <Info size={16} />
            )}
          </span>
          <span className="flex-1">{toast.message}</span>
          <button onClick={() => removeToast(toast.id)} className="shrink-0 opacity-70 hover:opacity-100">
            <X size={14} />
          </button>
        </div>
      ))}
    </div>
  );
}
