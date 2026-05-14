import React from 'react';
import { CheckCircle, AlertCircle, Bell, X } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { removeToast } from '../store/toastSlice';

export const ToastContainer: React.FC = () => {
  const dispatch = useAppDispatch();
  const toasts = useAppSelector(s => s.toasts.items);

  return (
    <div className="fixed bottom-6 right-6 z-[9999] flex flex-col gap-3 pointer-events-none">
      {toasts.map(toast => {
        const icons = {
          success: <CheckCircle className="h-5 w-5 text-green-500" />,
          error: <AlertCircle className="h-5 w-5 text-red-500" />,
          info: <Bell className="h-5 w-5 text-[#1F6FA9]" />,
        } as const;
        const bgs = {
          success: 'bg-white/95 border-green-100',
          error: 'bg-white/95 border-red-100',
          info: 'bg-white/95 border-blue-100',
        } as const;

        return (
          <div
            key={toast.id}
            className={`pointer-events-auto flex items-start p-4 rounded-2xl shadow-[0_10px_40px_rgba(0,0,0,0.12)] border backdrop-blur-md min-w-[320px] max-w-[400px] animate-in slide-in-from-right-full fade-in duration-300 ${bgs[toast.type]}`}
          >
            <div className="flex-shrink-0 mt-0.5">{icons[toast.type]}</div>
            <div className="flex-1 ml-3 mr-2">
              <p className="text-sm font-bold text-[#58595B]">
                {toast.type === 'info'
                  ? 'Update'
                  : toast.type.charAt(0).toUpperCase() + toast.type.slice(1)}
              </p>
              <p className="text-[13px] leading-relaxed text-[#58595B]/80 mt-0.5 font-medium">
                {toast.message}
              </p>
            </div>
            <button
              onClick={() => dispatch(removeToast(toast.id))}
              className="flex-shrink-0 text-[#58595B]/40 hover:text-[#58595B] p-1 rounded-lg hover:bg-gray-100 transition-all"
            >
              <X size={14} strokeWidth={3} />
            </button>
          </div>
        );
      })}
    </div>
  );
};

