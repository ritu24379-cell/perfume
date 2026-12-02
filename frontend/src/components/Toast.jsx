import React from 'react';
import { useCart } from '../context/CartContext';

const Toast = () => {
  const { toast } = useCart();

  if (!toast.show) return null;

  return (
    <div className="fixed bottom-24 md:bottom-10 left-1/2 -translate-x-1/2 z-50 bg-primary-container text-surface px-5 py-3 rounded-full shadow-[0_20px_40px_-15px_rgba(42,24,16,0.25)] border border-secondary-gold/30 flex items-center gap-3 transition-all duration-300 animate-bounce-short">
      <span className="material-symbols-outlined text-[20px] text-secondary-fixed fill-1">
        check_circle
      </span>
      <span className="font-body text-xs md:text-sm font-medium tracking-wide">
        {toast.message}
      </span>
    </div>
  );
};

export default Toast;

