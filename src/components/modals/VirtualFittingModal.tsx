import React, { useState, useEffect } from 'react';
import { Product } from '../../types/product';
import { X, Ruler, Sparkles, CheckCircle2, AlertTriangle } from 'lucide-react';

interface VirtualFittingModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product) => void;
  isInCart: boolean;
  initialMeasurements?: { bust: number; waist: number; hips: number };
}

export const VirtualFittingModal: React.FC<VirtualFittingModalProps> = ({
  product,
  onClose,
  onAddToCart,
  isInCart,
  initialMeasurements,
}) => {
  const [userBust, setUserBust] = useState<number>(initialMeasurements?.bust ?? 90);
  const [userWaist, setUserWaist] = useState<number>(initialMeasurements?.waist ?? 74);
  const [userHips, setUserHips] = useState<number>(initialMeasurements?.hips ?? 98);

  useEffect(() => {
    if (initialMeasurements) {
      setUserBust(initialMeasurements.bust);
      setUserWaist(initialMeasurements.waist);
      setUserHips(initialMeasurements.hips);
    }
  }, [initialMeasurements, product]);

  if (!product) return null;

  const m = product.measurements;

  const calculateFit = () => {
    let diff = 0;
    let count = 0;
    if (m.bust) { diff += (m.bust - userBust); count++; }
    if (m.waist) { diff += (m.waist - userWaist); count++; }
    if (m.hips) { diff += (m.hips - userHips); count++; }

    const avgDiff = count > 0 ? diff / count : 0;
    if (avgDiff >= -2 && avgDiff <= 4) {
      return {
        status: 'Perfeito no Corpo',
        color: 'text-[#2D4A3E] bg-[#EAF0EC] border-[#2D4A3E]/30',
        icon: CheckCircle2,
        note: 'Essa peça ficará com caimento ideal nas suas medidas.',
      };
    } else if (avgDiff > 4) {
      return {
        status: 'Caimento Levemente Solto / Oversized',
        color: 'text-[#33101C] bg-[#FDF0F2] border-[#F8C3CD]',
        icon: Sparkles,
        note: 'A modelagem terá uma folga confortável.',
      };
    } else {
      return {
        status: 'Ajustado / Pode Apertar',
        color: 'text-[#8A3B53] bg-[#F8E8EC] border-[#8A3B53]/30',
        icon: AlertTriangle,
        note: 'As medidas da peça são ligeiramente menores que as suas.',
      };
    }
  };

  const fitResult = calculateFit();
  const IconComp = fitResult.icon;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-[#261118]/50 backdrop-blur-sm transition-opacity"
      />

      <div className="relative bg-white border border-[#E8DFD6] rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-modal z-10">
        
        {/* Cabeçalho */}
        <div className="flex items-center justify-between pb-4 border-b border-[#E8DFD6]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#421927] text-[#F8C3CD] flex items-center justify-center shadow-xs">
              <Ruler className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif text-2xl font-bold text-[#421927]">
                Provador Virtual &amp; Medidas
              </h3>
              <p className="text-xs text-[#6B555C] font-medium">
                Conferência em centímetros reais para compras sem surpresas
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Fechar provador virtual"
            className="w-9 h-9 rounded-full bg-[#FAF6F0] flex items-center justify-center text-[#261118] hover:bg-[#E8DFD6] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Informações da Peça */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 my-6 items-center">
          <div className="w-full aspect-[3/4] rounded-2xl overflow-hidden bg-[#FAF6F0] shadow-xs border border-[#E8DFD6]">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="sm:col-span-2 space-y-4">
            <div>
              <span className="text-xs font-bold text-[#8A3B53] uppercase tracking-wider">
                {product.brand} • {product.size}
              </span>
              <h4 className="font-serif text-xl font-bold text-[#421927]">
                {product.name}
              </h4>
              <p className="text-xs text-[#6B555C] mt-1 font-medium">{product.composition}</p>
            </div>

            {/* Medidas Reais Tiradas da Peça */}
            <div className="bg-[#FAF6F0] rounded-2xl p-4 border border-[#E8DFD6]">
              <h5 className="font-serif text-sm font-bold text-[#421927] mb-2 flex items-center gap-2">
                <span>📏 Fita Métrica (Medidas da Peça):</span>
              </h5>
              <div className="grid grid-cols-2 gap-2 text-xs">
                {m.bust && <div className="flex justify-between py-1 border-b border-[#E8DFD6]"><span>Busto:</span> <strong className="text-[#261118]">{m.bust} cm</strong></div>}
                {m.waist && <div className="flex justify-between py-1 border-b border-[#E8DFD6]"><span>Cintura:</span> <strong className="text-[#261118]">{m.waist} cm</strong></div>}
                {m.hips && <div className="flex justify-between py-1 border-b border-[#E8DFD6]"><span>Quadril:</span> <strong className="text-[#261118]">{m.hips} cm</strong></div>}
                {m.length && <div className="flex justify-between py-1 border-b border-[#E8DFD6]"><span>Comprimento:</span> <strong className="text-[#261118]">{m.length} cm</strong></div>}
                {m.shoulder && <div className="flex justify-between py-1 border-b border-[#E8DFD6]"><span>Ombro a Ombro:</span> <strong className="text-[#261118]">{m.shoulder} cm</strong></div>}
                {m.sleeve && <div className="flex justify-between py-1 border-b border-[#E8DFD6]"><span>Manga:</span> <strong className="text-[#261118]">{m.sleeve} cm</strong></div>}
              </div>
            </div>

            {/* Diagnóstico do Provador */}
            <div className={`p-3 rounded-xl border flex items-start gap-2.5 ${fitResult.color}`}>
              <IconComp className="w-5 h-5 flex-shrink-0 mt-0.5" />
              <div>
                <strong className="text-xs font-bold block">{fitResult.status}</strong>
                <p className="text-[11px] leading-snug">{fitResult.note}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Simulador Interativo de Medidas do Usuário */}
        <div className="bg-[#FAF6F0] rounded-2xl p-4 border border-[#E8DFD6] mb-6">
          <span className="text-xs font-bold text-[#261118] block mb-3">
            Ajuste suas medidas corporais para simular:
          </span>
          <div className="grid grid-cols-3 gap-3 text-xs">
            <div>
              <label className="block text-[#6B555C] mb-1 font-semibold">Seu Busto (cm)</label>
              <input
                type="number"
                value={userBust}
                onChange={(e) => setUserBust(Number(e.target.value))}
                className="w-full bg-white border border-[#E8DFD6] focus:border-[#421927] rounded-xl px-3 py-1.5 text-[#261118] font-bold outline-none"
              />
            </div>
            <div>
              <label className="block text-[#6B555C] mb-1 font-semibold">Sua Cintura (cm)</label>
              <input
                type="number"
                value={userWaist}
                onChange={(e) => setUserWaist(Number(e.target.value))}
                className="w-full bg-white border border-[#E8DFD6] focus:border-[#421927] rounded-xl px-3 py-1.5 text-[#261118] font-bold outline-none"
              />
            </div>
            <div>
              <label className="block text-[#6B555C] mb-1 font-semibold">Seu Quadril (cm)</label>
              <input
                type="number"
                value={userHips}
                onChange={(e) => setUserHips(Number(e.target.value))}
                className="w-full bg-white border border-[#E8DFD6] focus:border-[#421927] rounded-xl px-3 py-1.5 text-[#261118] font-bold outline-none"
              />
            </div>
          </div>
        </div>

        {/* Ações */}
        <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#E8DFD6]">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-full text-xs font-bold text-[#6B555C] hover:bg-[#FAF6F0] transition-colors"
          >
            Fechar
          </button>
          <button
            onClick={() => {
              onAddToCart(product);
              onClose();
            }}
            disabled={isInCart}
            className="bg-[#F8C3CD] hover:bg-[#F4A6B5] text-[#33101C] px-6 py-2.5 rounded-full text-xs font-bold shadow-xs transition-all border border-[#F4A6B5] disabled:opacity-70"
          >
            {isInCart ? 'Já está na Sacolinha' : 'Gostei do Caimento! Adicionar à Sacolinha'}
          </button>
        </div>

      </div>
    </div>
  );
};
