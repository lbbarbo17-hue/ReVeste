import React, { useEffect, useState } from 'react';
import { Product } from '../../types/product';
import { Ruler, Eye, Heart, CheckCircle2, ShoppingBag, Check, Clock } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  isInCart: boolean;
  cartExpiresAt?: number;
  isSameSacolinha?: boolean;
  isFavorite?: boolean;
  onAddToCart: (product: Product) => void;
  onToggleFavorite?: (product: Product) => void;
  onOpenFitting: (product: Product) => void;
  onViewDetails: (product: Product) => void;
}

function formatCountdown(totalSeconds: number): string {
  const clamped = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function formatFullMeasurements(product: Product): string {
  const parts: string[] = [];
  const { bust, waist, hips, length, shoulder } = product.measurements;

  if (product.categoryKey === 'shoes' && length) {
    return `Palmilha ${length}cm • Tam ${product.size}`;
  }
  if (product.categoryKey === 'sunglasses' && length) {
    return `Larg. Frontal ${length}cm • Haste 14cm`;
  }

  if (bust) parts.push(`Busto ${bust}cm`);
  if (waist) parts.push(`${product.categoryKey === 'bags' ? 'Larg.' : 'Cintura'} ${waist}cm`);
  if (!bust && !waist && hips) parts.push(`Quadril ${hips}cm`);
  if (length) parts.push(`${product.categoryKey === 'bags' ? 'Alt.' : 'Comp.'} ${length}cm`);
  if (!bust && !waist && shoulder) parts.push(`Ombro ${shoulder}cm`);

  return parts.length > 0 ? parts.join(' • ') : `Tam ${product.size}`;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  isInCart,
  cartExpiresAt,
  isSameSacolinha = false,
  isFavorite = false,
  onAddToCart,
  onToggleFavorite,
  onOpenFitting: _onOpenFitting,
  onViewDetails,
}) => {
  const isReservedByOther = Boolean(product.reservedByOther) && !isInCart;

  const [secondsLeft, setSecondsLeft] = useState<number>(() => {
    if (isInCart && cartExpiresAt) {
      return Math.max(0, Math.floor((cartExpiresAt - Date.now()) / 1000));
    }
    if (isReservedByOther) {
      return product.otherReservationSeconds ?? 899;
    }
    return 899;
  });

  useEffect(() => {
    if (isInCart) {
      const updateRemaining = () => {
        if (cartExpiresAt) {
          setSecondsLeft(Math.max(0, Math.floor((cartExpiresAt - Date.now()) / 1000)));
        }
      };
      updateRemaining();
      const timer = setInterval(updateRemaining, 1000);
      return () => clearInterval(timer);
    }

    if (isReservedByOther) {
      const timer = setInterval(() => {
        setSecondsLeft((prev) => (prev > 1 ? prev - 1 : 0));
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [isInCart, cartExpiresAt, isReservedByOther]);

  const measurementsLine = formatFullMeasurements(product);
  const styleSubtitle = [product.composition, product.styleVibe].filter(Boolean).join(' • ');

  return (
    <article className="group flex flex-col h-full w-full bg-white rounded-2xl overflow-hidden border border-stone-200/70 shadow-sm hover:shadow-md transition-all duration-300">
      {/* Parte 1 — Foto Altura Fixa Média (h-60 / 240px) */}
      <div className="h-60 w-full relative overflow-hidden bg-[#FAF7F5]">
        {/* Canto superior esquerdo: Apenas 1 badge minimalista de status */}
        <div className="absolute top-3 left-3 z-10 pointer-events-none">
          {isReservedByOther ? (
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-full bg-amber-100/95 text-amber-900 border border-amber-300/70 backdrop-blur-sm shadow-xs">
              <Clock className="w-3 h-3 text-amber-700" />
              Reservado ({formatCountdown(secondsLeft)})
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-1 rounded-full bg-white/90 text-stone-800 backdrop-blur-sm shadow-xs">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
              Disponível
            </span>
          )}
        </div>

        {/* Canto superior direito: Botão redondo branco para favoritar */}
        <div className="absolute top-3 right-3 z-20">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              if (onToggleFavorite) onToggleFavorite(product);
            }}
            aria-label={isFavorite ? 'Remover dos favoritos' : 'Favoritar peça'}
            className="w-8 h-8 rounded-full bg-white/95 hover:bg-white text-stone-700 flex items-center justify-center shadow-xs border border-stone-200/60 hover:scale-105 active:scale-95 transition-all"
          >
            <Heart
              className={`w-4 h-4 transition-colors ${
                isFavorite
                  ? 'fill-[#E8B4BC] text-[#4A1525]'
                  : 'text-stone-700 hover:text-[#4A1525]'
              }`}
            />
          </button>
        </div>

        {/* Botão discreto "Espiar Peça" no hover da foto */}
        <div
          onClick={() => onViewDetails(product)}
          className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center z-10 backdrop-blur-[1px] cursor-pointer"
        >
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onViewDetails(product);
            }}
            className="inline-flex items-center gap-1.5 bg-white/95 hover:bg-white text-[#4A1525] font-semibold text-xs px-3.5 py-2 rounded-full shadow-md hover:scale-105 active:scale-95 transition-all"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Espiar Peça</span>
          </button>
        </div>

        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
          loading="lazy"
        />
      </div>

      {/* Parte 2 — Corpo em Escala Média Confortável */}
      <div className="p-3.5 flex flex-col flex-1 justify-between">
        <div>
          {/* Topo: Nome do brechó + tag discreta "Mesma Sacolinha" */}
          <div className="flex items-center justify-between gap-1.5">
            <div className="flex items-center gap-1 text-xs text-stone-500 min-w-0">
              <span className="truncate font-medium">{product.seller.name}</span>
              {product.seller.verified !== false && (
                <span title="Brechó Verificado ReVeste" className="inline-flex flex-shrink-0">
                  <CheckCircle2 className="w-3.5 h-3.5 text-white fill-[#2D4A3E]" />
                </span>
              )}
            </div>

            {isSameSacolinha && (
              <span className="inline-flex items-center text-[10px] font-semibold text-[#4A1525] bg-[#FDF0F2] border border-[#E8B4BC]/70 px-2 py-0.5 rounded-full flex-shrink-0 whitespace-nowrap">
                Mesma Sacolinha
              </span>
            )}
          </div>

          {/* Título e Explicação */}
          <h4
            onClick={() => onViewDetails(product)}
            title={product.name}
            className="font-serif text-sm font-bold text-stone-900 mt-1 line-clamp-1 hover:text-[#4A1525] transition-colors cursor-pointer"
          >
            {product.name}
          </h4>

          <p className="text-[11px] font-medium text-[#4A1525] truncate mt-0.5" title={styleSubtitle}>
            {styleSubtitle}
          </p>

          <p className="text-xs text-stone-500 mt-1 leading-relaxed line-clamp-2">
            {product.description}
          </p>

          {/* Bloco de Medidas Reais */}
          <div className="bg-[#FAF7F5] rounded-lg p-2 text-xs mt-2.5 border border-stone-200/60 space-y-0.5">
            <div className="font-semibold text-stone-800 truncate">
              Tam {product.size} • {product.condition}
            </div>
            <div className="flex items-center gap-1.5 font-medium text-[#4A1525]">
              <Ruler className="w-3 h-3 flex-shrink-0 text-[#4A1525]" />
              <span className="truncate">{measurementsLine}</span>
            </div>
          </div>
        </div>

        {/* Rodapé Fixo na Base */}
        <div className="pt-2.5 mt-2.5 border-t border-stone-100 flex items-center justify-between gap-2">
          <div className="flex items-baseline gap-1.5 min-w-0">
            <span className="text-base font-bold text-[#4A1525] tracking-tight whitespace-nowrap">
              R$ {product.price.toFixed(2).replace('.', ',')}
            </span>
            {product.originalPrice && (
              <span className="text-[11px] text-stone-400 line-through font-medium whitespace-nowrap">
                R$ {product.originalPrice.toFixed(2).replace('.', ',')}
              </span>
            )}
          </div>

          {isInCart ? (
            <div
              className="inline-flex items-center gap-1 bg-[#EAF0EC] text-[#2D4A3E] px-2.5 py-1.5 rounded-xl font-medium text-[11px] border border-[#2D4A3E]/20 flex-shrink-0 whitespace-nowrap"
              title="Peça reservada na sua sacolinha"
            >
              <Check className="w-3 h-3 stroke-[2.5]" />
              <span>Reservado ✓</span>
              <span className="font-mono text-[10px] bg-white/80 px-1 rounded">
                {formatCountdown(secondsLeft)}
              </span>
            </div>
          ) : isReservedByOther ? (
            <button
              type="button"
              disabled
              className="inline-flex items-center gap-1 bg-stone-100 text-stone-500 px-2.5 py-1.5 rounded-xl font-medium text-[11px] border border-stone-200 cursor-not-allowed flex-shrink-0 whitespace-nowrap"
            >
              <Clock className="w-3 h-3" />
              <span>Em reserva</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onAddToCart(product)}
              title="Reservar peça na sacolinha por 15 minutos"
              className="inline-flex items-center gap-1 bg-[#4A1525] hover:bg-[#360E1A] text-white text-xs font-medium px-3 py-1.5 rounded-xl transition-all duration-150 shadow-xs active:scale-95 flex-shrink-0 whitespace-nowrap"
            >
              <ShoppingBag className="w-3 h-3" />
              <span>Reservar 15m</span>
            </button>
          )}
        </div>
      </div>
    </article>
  );
};
