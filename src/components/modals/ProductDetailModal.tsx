import React, { useEffect, useState } from 'react';
import { Product } from '../../types/product';
import {
  X,
  Check,
  Ruler,
  Sparkles,
  Heart,
  CheckCircle2,
  ShoppingBag,
  Clock,
  ZoomIn,
} from 'lucide-react';
import { UserMeasurements } from '../pages/VirtualFittingPage';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product) => void;
  onOpenFitting: (product: Product) => void;
  isInCart: boolean;
  cartExpiresAt?: number;
  isFavorite?: boolean;
  onToggleFavorite?: (product: Product) => void;
  isSameSacolinha?: boolean;
  userMeasurements?: UserMeasurements;
  onUpdateMeasurements?: (next: UserMeasurements) => void;
}

function formatCountdown(totalSeconds: number): string {
  const clamped = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function getDetailedCondition(condition: Product['condition']): string {
  const normalized = condition.toLowerCase();
  if (normalized.includes('novo')) {
    return 'Novo com etiqueta — nunca usado, higienizado';
  }
  if (normalized.includes('perfeito')) {
    return 'Perfeito estado — sem marcas de uso, higienizado';
  }
  if (normalized.includes('gentilmente')) {
    return 'Gentilmente usado — ótimo estado, higienizado';
  }
  return `${condition} — curadoria verificada`;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  onAddToCart,
  isInCart,
  cartExpiresAt,
  isFavorite = false,
  onToggleFavorite,
  isSameSacolinha = false,
  userMeasurements = { bust: 90, waist: 72, hips: 98 },
  onUpdateMeasurements,
}) => {
  const [activeThumbIndex, setActiveThumbIndex] = useState(0);
  const [zoomOrigin, setZoomOrigin] = useState('50% 50%');
  const [isEditingMeasures, setIsEditingMeasures] = useState(false);

  const isReservedByOther = Boolean(product?.reservedByOther) && !isInCart;

  const [secondsLeft, setSecondsLeft] = useState<number>(() => {
    if (isInCart && cartExpiresAt) {
      return Math.max(0, Math.floor((cartExpiresAt - Date.now()) / 1000));
    }
    if (isReservedByOther && product) {
      return product.otherReservationSeconds ?? 899;
    }
    return 899;
  });

  // Reset thumbnail when product changes
  useEffect(() => {
    setActiveThumbIndex(0);
    setIsEditingMeasures(false);
  }, [product?.id]);

  // Fechar com tecla ESC
  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  // Timer regressivo sincronizado
  useEffect(() => {
    if (!product) return;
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
  }, [product, isInCart, cartExpiresAt, isReservedByOther]);

  if (!product) return null;

  const secondaryImage = product.additionalImages?.[0] || product.image;
  const thumbnails = [
    { label: 'Frente', src: product.image, imgClass: 'object-center' },
    { label: 'Costas / Caimento', src: secondaryImage, imgClass: 'object-top' },
    { label: 'Detalhe do Tecido', src: product.image, imgClass: 'object-bottom scale-125' },
  ];

  const activeThumb = thumbnails[activeThumbIndex] || thumbnails[0];

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomOrigin(`${x.toFixed(1)}% ${y.toFixed(1)}%`);
  };

  // Cálculo comparativo "Suas Medidas vs. Peça (cm)"
  const comparisons: {
    label: string;
    userVal: number;
    pieceVal: number;
    diff: number;
  }[] = [];

  if (product.measurements.bust) {
    comparisons.push({
      label: 'Busto',
      userVal: userMeasurements.bust,
      pieceVal: product.measurements.bust,
      diff: product.measurements.bust - userMeasurements.bust,
    });
  }
  if (product.measurements.waist && product.categoryKey !== 'bags') {
    comparisons.push({
      label: 'Cintura',
      userVal: userMeasurements.waist,
      pieceVal: product.measurements.waist,
      diff: product.measurements.waist - userMeasurements.waist,
    });
  }
  if (product.measurements.hips) {
    comparisons.push({
      label: 'Quadril',
      userVal: userMeasurements.hips,
      pieceVal: product.measurements.hips,
      diff: product.measurements.hips - userMeasurements.hips,
    });
  }

  let fitBadgeText = '✨ Caimento Perfeito';
  let fitBadgeStyle = 'bg-[#EAF0EC] text-[#2D4A3E] border-[#2D4A3E]/25';

  if (comparisons.length > 0) {
    const minDiff = Math.min(...comparisons.map((c) => c.diff));
    const maxDiff = Math.max(...comparisons.map((c) => c.diff));
    if (minDiff < -2) {
      fitBadgeText = 'Modelagem Mais Ajustada';
      fitBadgeStyle = 'bg-amber-50 text-amber-800 border-amber-200';
    } else if (maxDiff > 10) {
      fitBadgeText = 'Levemente Solto / Confortável';
      fitBadgeStyle = 'bg-[#FDF0F2] text-[#4A1525] border-[#E8B4BC]';
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-3 sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-label={`Espiar peça: ${product.name}`}
    >
      {/* Backdrop escuro translúcido */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
      />

      {/* Container Modal 2 Colunas */}
      <div className="relative max-w-4xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl z-10 max-h-[92vh] flex flex-col">
        {/* Botão Fechar */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar preview rápido"
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#FAF7F5] hover:bg-[#E8B4BC]/40 flex items-center justify-center text-[#4A1525] transition-colors z-30 shadow-xs border border-stone-200/70"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 overflow-y-auto">
          {/* Coluna Esquerda: Galeria com Zoom + 3 Miniaturas */}
          <div className="bg-[#FAF7F5] p-4 sm:p-6 flex flex-col gap-3 border-b md:border-b-0 md:border-r border-stone-200/70">
            <div
              onMouseMove={handleMouseMove}
              onMouseLeave={() => setZoomOrigin('50% 50%')}
              className="relative w-full h-[380px] sm:h-[460px] rounded-2xl overflow-hidden bg-white border border-stone-200/70 group cursor-zoom-in"
            >
              <img
                src={activeThumb.src}
                alt={`${product.name} — ${activeThumb.label}`}
                style={{ transformOrigin: zoomOrigin }}
                className={`w-full h-full object-cover transition-transform duration-300 group-hover:scale-125 ${activeThumb.imgClass}`}
              />

              <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 bg-white/90 backdrop-blur-xs text-[#4A1525] text-[11px] font-semibold px-2.5 py-1 rounded-full shadow-xs pointer-events-none">
                <ZoomIn className="w-3 h-3" />
                Passe o mouse para zoom
              </span>

              <span className="absolute bottom-3 left-3 bg-[#4A1525]/90 text-[#FAF7F5] text-[10px] font-mono font-semibold px-2.5 py-1 rounded-full pointer-events-none">
                {activeThumb.label} • SKU {product.sku}
              </span>
            </div>

            {/* 3 Miniaturas Clicáveis */}
            <div className="grid grid-cols-3 gap-2.5">
              {thumbnails.map((thumb, idx) => {
                const isActive = idx === activeThumbIndex;
                return (
                  <button
                    key={thumb.label}
                    type="button"
                    onClick={() => setActiveThumbIndex(idx)}
                    className={`group/thumb relative rounded-xl overflow-hidden border-2 transition-all text-left bg-white ${
                      isActive
                        ? 'border-[#4A1525] shadow-xs'
                        : 'border-stone-200/80 opacity-75 hover:opacity-100'
                    }`}
                  >
                    <div className="h-16 w-full overflow-hidden">
                      <img
                        src={thumb.src}
                        alt={thumb.label}
                        className={`w-full h-full object-cover ${thumb.imgClass}`}
                      />
                    </div>
                    <span
                      className={`block text-[10px] font-semibold px-2 py-1 truncate ${
                        isActive ? 'text-[#4A1525] bg-[#FDF0F2]' : 'text-stone-600'
                      }`}
                    >
                      {thumb.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Coluna Direita: Detalhes, Comparativo de Medidas e Reserva */}
          <div className="p-5 sm:p-6 flex flex-col justify-between gap-4">
            <div className="space-y-4">
              {/* Cabeçalho: Brechó Verificado + Mesma Sacolinha + Conservação */}
              <div className="pr-8 space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <div className="inline-flex items-center gap-1 text-xs font-semibold text-stone-700">
                    <span>{product.seller.name}</span>
                    {product.seller.verified !== false && (
                      <CheckCircle2 className="w-3.5 h-3.5 text-white fill-[#2D4A3E]" />
                    )}
                    <span className="text-stone-400 font-normal">
                      • {product.seller.city}/{product.seller.state}
                    </span>
                  </div>

                  {isSameSacolinha && (
                    <span className="inline-flex items-center text-[10px] font-bold text-[#4A1525] bg-[#FDF0F2] border border-[#E8B4BC] px-2.5 py-0.5 rounded-full">
                      Mesma Sacolinha (Frete Único)
                    </span>
                  )}
                </div>

                <div className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#2D4A3E] bg-[#EAF0EC] px-2.5 py-1 rounded-lg border border-[#2D4A3E]/15">
                  <Sparkles className="w-3 h-3" />
                  <span>{getDetailedCondition(product.condition)}</span>
                </div>
              </div>

              {/* Título, Preço e História */}
              <div>
                <span className="text-[11px] uppercase tracking-wider font-bold text-[#8A3B53] block">
                  {product.brand} • {product.composition}
                </span>
                <h2 className="font-serif text-2xl sm:text-[26px] font-bold text-[#4A1525] leading-snug mt-1">
                  {product.name}
                </h2>

                <div className="flex items-baseline gap-2.5 mt-2">
                  <span className="text-2xl font-bold text-[#4A1525] tracking-tight">
                    R$ {product.price.toFixed(2).replace('.', ',')}
                  </span>
                  {product.originalPrice && (
                    <span className="text-sm text-stone-400 line-through font-medium">
                      R$ {product.originalPrice.toFixed(2).replace('.', ',')}
                    </span>
                  )}
                  <span className="text-[11px] font-semibold text-[#4A1525] bg-[#FDF0F2] px-2 py-0.5 rounded-full">
                    Tam {product.size}
                  </span>
                </div>

                <p className="text-xs text-stone-600 leading-relaxed mt-2.5">
                  {product.description}
                </p>
              </div>

              {/* Bloco Diferencial: Comparativo Visual "Suas Medidas vs. Peça (cm)" */}
              <div className="bg-[#FAF7F5] border border-[#E8B4BC]/50 rounded-2xl p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#4A1525]">
                    <Ruler className="w-4 h-4" />
                    <span>Suas Medidas vs. Peça (cm)</span>
                  </div>

                  <span
                    className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${fitBadgeStyle}`}
                  >
                    {fitBadgeText}
                  </span>
                </div>

                {comparisons.length > 0 ? (
                  <div className="space-y-2">
                    {comparisons.map((row) => {
                      const ratio = Math.min(100, Math.round((row.userVal / row.pieceVal) * 100));
                      return (
                        <div key={row.label} className="space-y-1">
                          <div className="flex items-center justify-between text-[11px]">
                            <span className="font-semibold text-stone-700">{row.label}</span>
                            <span className="text-stone-600">
                              Você: <strong className="text-stone-900">{row.userVal}cm</strong> • Peça:{' '}
                              <strong className="text-[#4A1525]">{row.pieceVal}cm</strong>{' '}
                              <span className="text-[10px] text-stone-500">
                                ({row.diff >= 0 ? `+${row.diff}cm` : `${row.diff}cm`})
                              </span>
                            </span>
                          </div>
                          <div className="h-1.5 w-full bg-white rounded-full overflow-hidden border border-stone-200/70">
                            <div
                              className="h-full bg-[#4A1525] rounded-full transition-all duration-300"
                              style={{ width: `${ratio}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="text-xs text-stone-700 font-medium">
                    {product.measurements.length && (
                      <span>
                        Dimensão principal aferida: <strong>{product.measurements.length}cm</strong>
                      </span>
                    )}
                    {product.measurements.waist && (
                      <span>
                        {' '}
                        • Largura: <strong>{product.measurements.waist}cm</strong>
                      </span>
                    )}
                  </div>
                )}

                {/* Edição rápida das medidas do usuário */}
                {onUpdateMeasurements && (
                  <div className="pt-2 border-t border-stone-200/60">
                    <button
                      type="button"
                      onClick={() => setIsEditingMeasures((v) => !v)}
                      className="text-[11px] font-semibold text-[#4A1525] hover:underline"
                    >
                      {isEditingMeasures ? 'Fechar edição de medidas' : 'Ajustar minhas medidas (cm)'}
                    </button>

                    {isEditingMeasures && (
                      <div className="grid grid-cols-3 gap-2 mt-2">
                        {(['bust', 'waist', 'hips'] as const).map((field) => (
                          <div key={field}>
                            <label className="text-[10px] font-semibold text-stone-500 block mb-0.5">
                              {field === 'bust' ? 'Busto' : field === 'waist' ? 'Cintura' : 'Quadril'}
                            </label>
                            <input
                              type="number"
                              min={50}
                              max={160}
                              value={userMeasurements[field]}
                              onChange={(e) => {
                                const val = Number(e.target.value);
                                if (!Number.isNaN(val)) {
                                  onUpdateMeasurements({ ...userMeasurements, [field]: val });
                                }
                              }}
                              className="w-full bg-white border border-stone-200 focus:border-[#4A1525] rounded-lg px-2 py-1 text-xs font-semibold text-stone-900 outline-none"
                            />
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Ações no Rodapé do Modal */}
            <div className="pt-3 border-t border-stone-200/70 flex items-center gap-2.5">
              {isInCart ? (
                <div className="flex-1 inline-flex items-center justify-center gap-2 bg-[#EAF0EC] text-[#2D4A3E] py-3 px-4 rounded-xl font-bold text-sm border border-[#2D4A3E]/25">
                  <Check className="w-4 h-4 stroke-[2.5]" />
                  <span>Reservado ({formatCountdown(secondsLeft)}) ✓</span>
                </div>
              ) : isReservedByOther ? (
                <button
                  type="button"
                  disabled
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-stone-100 text-stone-500 py-3 px-4 rounded-xl font-bold text-sm border border-stone-200 cursor-not-allowed"
                >
                  <Clock className="w-4 h-4" />
                  <span>Em reserva ({formatCountdown(secondsLeft)})</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => onAddToCart(product)}
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-[#4A1525] hover:bg-[#360E1A] text-white py-3 px-5 rounded-xl font-bold text-sm transition-all shadow-sm active:scale-[0.99]"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Reservar por 15 min</span>
                </button>
              )}

              {onToggleFavorite && (
                <button
                  type="button"
                  onClick={() => onToggleFavorite(product)}
                  aria-label={isFavorite ? 'Remover dos favoritos' : 'Favoritar peça'}
                  className={`w-12 h-12 rounded-xl border flex items-center justify-center transition-all flex-shrink-0 ${
                    isFavorite
                      ? 'bg-[#FDF0F2] border-[#E8B4BC] text-[#4A1525]'
                      : 'bg-white border-stone-200 text-stone-600 hover:border-[#4A1525] hover:text-[#4A1525]'
                  }`}
                >
                  <Heart
                    className={`w-5 h-5 ${isFavorite ? 'fill-[#E8B4BC] text-[#4A1525]' : ''}`}
                  />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
