import React, { useState } from 'react';
import {
  Ruler,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  ShoppingBag,
  Eye,
  ArrowRight,
  Check,
  Clock,
} from 'lucide-react';
import { Product } from '../../types/product';

export interface UserMeasurements {
  bust: number;
  waist: number;
  hips: number;
}

interface VirtualFittingPageProps {
  products: Product[];
  userMeasurements: UserMeasurements;
  onUpdateMeasurements: (next: UserMeasurements) => void;
  cartItemsIds: Set<string>;
  onAddToCart: (product: Product) => void;
  onViewDetails: (product: Product) => void;
  onExploreCatalog: () => void;
  onBackHome: () => void;
}

export const VirtualFittingPage: React.FC<VirtualFittingPageProps> = ({
  products,
  userMeasurements,
  onUpdateMeasurements,
  cartItemsIds,
  onAddToCart,
  onViewDetails,
  onExploreCatalog,
  onBackHome,
}) => {
  const [savedNotice, setSavedNotice] = useState(false);

  const measurableProducts = products.filter(
    (p) => p.measurements.bust || p.measurements.waist || p.measurements.hips
  );

  const [selectedId, setSelectedId] = useState<string>(
    measurableProducts[0]?.id || products[0]?.id || ''
  );

  const selectedProduct =
    measurableProducts.find((p) => p.id === selectedId) || measurableProducts[0];

  const evaluateFit = (product: Product) => {
    const m = product.measurements;
    let diff = 0;
    let count = 0;
    if (m.bust) {
      diff += m.bust - userMeasurements.bust;
      count++;
    }
    if (m.waist) {
      diff += m.waist - userMeasurements.waist;
      count++;
    }
    if (m.hips) {
      diff += m.hips - userMeasurements.hips;
      count++;
    }
    const avgDiff = count > 0 ? diff / count : 0;

    if (avgDiff >= -2 && avgDiff <= 4) {
      return {
        label: 'Caimento Perfeito',
        badgeClass: 'bg-[#EAF0EC] text-[#2D4A3E] border-[#2D4A3E]/25',
        dot: '🟢',
        icon: CheckCircle2,
        note: 'As medidas da peça acompanham suas proporções com conforto.',
      };
    }
    if (avgDiff > 4) {
      return {
        label: 'Levemente Solto / Oversized',
        badgeClass: 'bg-[#FDF0F2] text-[#33101C] border-[#F8C3CD]',
        dot: '✨',
        icon: Sparkles,
        note: 'Modelagem com folga confortável em relação às suas medidas.',
      };
    }
    return {
      label: 'Ajustado / Pode Apertar',
      badgeClass: 'bg-[#F8E8EC] text-[#8A3B53] border-[#8A3B53]/30',
      dot: '⚠️',
      icon: AlertTriangle,
      note: 'Esta peça possui medidas menores do que o seu perfil atual.',
    };
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2500);
  };

  return (
    <div id="provador-virtual" className="flex-1 flex flex-col">
      {/* Cabeçalho Dedicado da Página */}
      <section className="bg-[#421927] text-[#FAF6F0] py-8 sm:py-10 px-4 sm:px-6 lg:px-8 border-b border-[#2D101A]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-[#F8C3CD] mb-3 font-bold">
              <button type="button" onClick={onBackHome} className="hover:underline">
                Início
              </button>
              <span>/</span>
              <span className="text-[#FAF6F0]">Provador Virtual</span>
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#FAF6F0] tracking-tight">
              Provador Virtual por Medidas (cm)
            </h1>
            <p className="text-xs sm:text-sm text-[#FAF6F0]/80 font-medium mt-1.5 max-w-2xl">
              Cadastre suas medidas corporais uma única vez e descubra instantaneamente quais achados únicos têm o caimento ideal para você.
            </p>
          </div>

          <button
            type="button"
            onClick={onExploreCatalog}
            className="inline-flex items-center gap-2 bg-[#F8C3CD] hover:bg-[#F4A6B5] text-[#33101C] px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all shadow-xs self-start md:self-auto"
          >
            <span>Ver Catálogo Completo</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* Conteúdo Principal */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Coluna Esquerda: Cadastro de Medidas Corporais */}
          <div className="lg:col-span-5 space-y-6">
            <form
              onSubmit={handleSaveProfile}
              className="bg-white rounded-3xl border border-[#E8DFD6] p-6 sm:p-7 shadow-soft space-y-5"
            >
              <div className="flex items-center gap-3 pb-4 border-b border-[#E8DFD6]">
                <div className="w-11 h-11 rounded-2xl bg-[#FDF0F2] border border-[#F8C3CD] flex items-center justify-center text-[#421927]">
                  <Ruler className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="font-serif text-xl font-bold text-[#421927]">
                    Minhas Medidas Corporais
                  </h2>
                  <p className="text-xs text-[#6B555C] font-medium">
                    Valores em centímetros (cm) para o Fit Finder
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-xs font-bold mb-1.5">
                    <label htmlFor="fit-bust" className="text-[#261118]">Busto / Tórax</label>
                    <span className="text-[#421927]">{userMeasurements.bust} cm</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <input
                      id="fit-bust"
                      type="range"
                      min={70}
                      max={140}
                      value={userMeasurements.bust}
                      onChange={(e) =>
                        onUpdateMeasurements({ ...userMeasurements, bust: Number(e.target.value) })
                      }
                      className="flex-1 accent-[#421927] cursor-pointer"
                    />
                    <input
                      type="number"
                      min={60}
                      max={160}
                      value={userMeasurements.bust}
                      onChange={(e) =>
                        onUpdateMeasurements({ ...userMeasurements, bust: Number(e.target.value) })
                      }
                      className="w-20 bg-[#FAF6F0] border border-[#E8DFD6] focus:border-[#421927] rounded-xl px-2.5 py-1.5 text-xs font-bold text-[#261118] text-center outline-none"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-bold mb-1.5">
                    <label htmlFor="fit-waist" className="text-[#261118]">Cintura</label>
                    <span className="text-[#421927]">{userMeasurements.waist} cm</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <input
                      id="fit-waist"
                      type="range"
                      min={55}
                      max={130}
                      value={userMeasurements.waist}
                      onChange={(e) =>
                        onUpdateMeasurements({ ...userMeasurements, waist: Number(e.target.value) })
                      }
                      className="flex-1 accent-[#421927] cursor-pointer"
                    />
                    <input
                      type="number"
                      min={50}
                      max={150}
                      value={userMeasurements.waist}
                      onChange={(e) =>
                        onUpdateMeasurements({ ...userMeasurements, waist: Number(e.target.value) })
                      }
                      className="w-20 bg-[#FAF6F0] border border-[#E8DFD6] focus:border-[#421927] rounded-xl px-2.5 py-1.5 text-xs font-bold text-[#261118] text-center outline-none"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-bold mb-1.5">
                    <label htmlFor="fit-hips" className="text-[#261118]">Quadril</label>
                    <span className="text-[#421927]">{userMeasurements.hips} cm</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <input
                      id="fit-hips"
                      type="range"
                      min={75}
                      max={150}
                      value={userMeasurements.hips}
                      onChange={(e) =>
                        onUpdateMeasurements({ ...userMeasurements, hips: Number(e.target.value) })
                      }
                      className="flex-1 accent-[#421927] cursor-pointer"
                    />
                    <input
                      type="number"
                      min={70}
                      max={170}
                      value={userMeasurements.hips}
                      onChange={(e) =>
                        onUpdateMeasurements({ ...userMeasurements, hips: Number(e.target.value) })
                      }
                      className="w-20 bg-[#FAF6F0] border border-[#E8DFD6] focus:border-[#421927] rounded-xl px-2.5 py-1.5 text-xs font-bold text-[#261118] text-center outline-none"
                    />
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-[#421927] hover:bg-[#2D101A] text-[#FAF6F0] font-bold py-3 rounded-full text-xs sm:text-sm transition-all flex items-center justify-center gap-2 shadow-xs"
              >
                {savedNotice ? (
                  <>
                    <Check className="w-4 h-4 text-[#F8C3CD]" />
                    <span>Medidas Salvas no Perfil!</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 text-[#F8C3CD]" />
                    <span>Salvar Minhas Medidas</span>
                  </>
                )}
              </button>
            </form>

            {/* Guia Rápido de Como Medir */}
            <div className="bg-[#FDF0F2] border border-[#F8C3CD] rounded-3xl p-6 space-y-3">
              <h3 className="font-serif text-lg font-bold text-[#421927]">
                Como tirar suas medidas com fita métrica
              </h3>
              <ul className="space-y-2 text-xs text-[#261118] font-medium">
                <li><strong>Busto:</strong> contorne a parte mais larga do tórax mantendo a fita reta nas costas.</li>
                <li><strong>Cintura:</strong> meça a parte mais estreita do tronco, cerca de dois dedos acima do umbigo.</li>
                <li><strong>Quadril:</strong> contorne a região mais saliente dos glúteos com os pés juntos.</li>
              </ul>
            </div>
          </div>

          {/* Coluna Direita: Simulador em Tempo Real + Lista de Peças Compatíveis */}
          <div className="lg:col-span-7 space-y-6">
            {selectedProduct && (() => {
              const fit = evaluateFit(selectedProduct);
              const isInCart = cartItemsIds.has(selectedProduct.id);
              const m = selectedProduct.measurements;

              return (
                <div className="bg-white rounded-3xl border border-[#E8DFD6] p-6 sm:p-7 shadow-soft space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#E8DFD6]">
                    <div>
                      <span className="text-[11px] uppercase tracking-wider font-bold text-[#8A3B53] block">
                        Peça em Teste no Provador
                      </span>
                      <h2 className="font-serif text-2xl font-bold text-[#421927]">
                        {selectedProduct.name}
                      </h2>
                    </div>
                    <span className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-extrabold border ${fit.badgeClass}`}>
                      <span>{fit.dot}</span>
                      <span>{fit.label}</span>
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 items-center">
                    <div className="aspect-[3/4] rounded-2xl overflow-hidden bg-[#FAF6F0] border border-[#E8DFD6]">
                      <img
                        src={selectedProduct.image}
                        alt={selectedProduct.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="sm:col-span-2 space-y-4">
                      <p className="text-xs text-[#6B555C] font-medium leading-relaxed">
                        {fit.note}
                      </p>

                      {/* Comparativo Lado a Lado */}
                      <div className="bg-[#FAF6F0] rounded-2xl p-4 border border-[#E8DFD6] space-y-2.5 text-xs">
                        {m.bust && (
                          <div className="flex items-center justify-between py-1 border-b border-[#E8DFD6]">
                            <span className="font-semibold text-[#6B555C]">Busto (Você vs Peça):</span>
                            <strong className="text-[#261118]">{userMeasurements.bust} cm vs {m.bust} cm</strong>
                          </div>
                        )}
                        {m.waist && (
                          <div className="flex items-center justify-between py-1 border-b border-[#E8DFD6]">
                            <span className="font-semibold text-[#6B555C]">Cintura (Você vs Peça):</span>
                            <strong className="text-[#261118]">{userMeasurements.waist} cm vs {m.waist} cm</strong>
                          </div>
                        )}
                        {m.hips && (
                          <div className="flex items-center justify-between py-1 border-b border-[#E8DFD6]">
                            <span className="font-semibold text-[#6B555C]">Quadril (Você vs Peça):</span>
                            <strong className="text-[#261118]">{userMeasurements.hips} cm vs {m.hips} cm</strong>
                          </div>
                        )}
                        {m.length && (
                          <div className="flex items-center justify-between py-1">
                            <span className="font-semibold text-[#6B555C]">Comprimento da Peça:</span>
                            <strong className="text-[#261118]">{m.length} cm</strong>
                          </div>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-3">
                        {isInCart ? (
                          <div className="inline-flex items-center gap-1.5 bg-[#F8E8EC] text-[#8A3B53] px-4 py-2.5 rounded-full text-xs font-bold border border-[#8A3B53]/30">
                            <Clock className="w-3.5 h-3.5" />
                            <span>Reservado • 14:59</span>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => onAddToCart(selectedProduct)}
                            className="inline-flex items-center gap-2 bg-[#F8C3CD] hover:bg-[#F4A6B5] text-[#33101C] px-5 py-2.5 rounded-full text-xs font-bold transition-all shadow-xs border border-[#F4A6B5]"
                          >
                            <ShoppingBag className="w-4 h-4" />
                            <span>Reservar na Sacolinha</span>
                          </button>
                        )}

                        <button
                          type="button"
                          onClick={() => onViewDetails(selectedProduct)}
                          className="inline-flex items-center gap-1.5 bg-[#FAF6F0] hover:bg-[#FDF0F2] text-[#421927] border border-[#E8DFD6] px-4 py-2.5 rounded-full text-xs font-bold transition-colors"
                        >
                          <Eye className="w-4 h-4" />
                          <span>Ver Detalhes</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })()}

            {/* Seletor de Peças para Testar */}
            <div className="bg-white rounded-3xl border border-[#E8DFD6] p-6 shadow-soft space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-serif text-xl font-bold text-[#421927]">
                  Testar em Outras Peças do Brechó
                </h3>
                <span className="text-xs font-semibold text-[#6B555C]">
                  Clique para simular caimento
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {measurableProducts.map((product) => {
                  const fit = evaluateFit(product);
                  const isSelected = selectedProduct?.id === product.id;

                  return (
                    <button
                      key={product.id}
                      type="button"
                      onClick={() => setSelectedId(product.id)}
                      className={`text-left p-3 rounded-2xl border transition-all flex items-center gap-3 ${
                        isSelected
                          ? 'bg-[#FDF0F2] border-[#421927] shadow-xs'
                          : 'bg-[#FAF6F0]/60 border-[#E8DFD6] hover:border-[#421927]/40'
                      }`}
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-14 h-16 object-cover rounded-xl flex-shrink-0 border border-[#E8DFD6]"
                      />
                      <div className="min-w-0 flex-1">
                        <span className="font-serif text-sm font-bold text-[#421927] block truncate">
                          {product.name}
                        </span>
                        <span className="text-[11px] text-[#6B555C] font-semibold block">
                          Tam: {product.size} • R$ {product.price.toFixed(2).replace('.', ',')}
                        </span>
                        <span className={`inline-flex items-center gap-1 mt-1 px-2 py-0.5 rounded-full text-[10px] font-bold border ${fit.badgeClass}`}>
                          {fit.dot} {fit.label}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
};
