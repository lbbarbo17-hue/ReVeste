import React, { useEffect, useState } from 'react';
import { Clock } from 'lucide-react';
import { CartItem } from '../../types/product';

interface ActiveReservationBarProps {
  items: CartItem[];
  onOpenCart: () => void;
}

function formatCountdown(totalSeconds: number): string {
  const clamped = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export const ActiveReservationBar: React.FC<ActiveReservationBarProps> = ({
  items,
  onOpenCart,
}) => {
  const [minSecondsLeft, setMinSecondsLeft] = useState<number>(0);

  useEffect(() => {
    if (items.length === 0) {
      setMinSecondsLeft(0);
      return;
    }

    const computeMinRemaining = () => {
      const now = Date.now();
      const minExpiresAt = Math.min(...items.map((item) => item.expiresAt));
      return Math.max(0, Math.floor((minExpiresAt - now) / 1000));
    };

    setMinSecondsLeft(computeMinRemaining());

    const timer = setInterval(() => {
      setMinSecondsLeft(computeMinRemaining());
    }, 1000);

    return () => clearInterval(timer);
  }, [items]);

  if (items.length === 0 || minSecondsLeft <= 0) {
    return null;
  }

  const count = items.length;
  const label = count === 1 ? '1 peça reservada' : `${count} peças reservadas`;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 left-1/2 -translate-x-1/2 z-40 w-[92%] max-w-2xl"
    >
      <div className="bg-[#4A1525] text-white border border-[#E8B4BC]/40 rounded-2xl shadow-2xl px-5 py-3.5 flex items-center justify-between gap-4">
        {/* Esquerda: Ícone pulsante + texto + cronômetro ao vivo */}
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0">
            <Clock className="w-4 h-4 text-[#E8B4BC] animate-pulse" />
          </div>
          <p className="text-xs sm:text-sm font-medium text-white/95 truncate">
            <strong className="font-semibold text-white">{label}</strong> na sacolinha{' '}
            <span className="text-white/60">•</span> expira em{' '}
            <span className="font-mono font-bold text-[#F3D8DC]">
              {formatCountdown(minSecondsLeft)}
            </span>
          </p>
        </div>

        {/* Direita: Botão Ver Sacolinha → */}
        <button
          type="button"
          onClick={onOpenCart}
          className="bg-[#F3D8DC] hover:bg-[#E8B4BC] text-[#4A1525] font-semibold text-xs px-4 py-2 rounded-xl transition-colors flex-shrink-0 whitespace-nowrap"
        >
          Ver Sacolinha →
        </button>
      </div>
    </div>
  );
};
