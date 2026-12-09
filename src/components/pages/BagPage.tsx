import React, { useEffect, useState, useMemo } from 'react';
import {
  Clock,
  Sparkles,
  Trash2,
  CheckCircle2,
  Truck,
  Droplets,
  Wind,
  Lock,
  ArrowRight,
  ShieldCheck,
  Package,
} from 'lucide-react';
import { CartItem, ProductSeller } from '../../types/product';

interface BagPageProps {
  items: CartItem[];
  onRemoveItem: (productId: string) => void;
  onExploreCatalog: () => void;
  onCheckout: () => void;
}

export const BagPage: React.FC<BagPageProps> = ({
  items,
  onRemoveItem,
  onExploreCatalog,
  onCheckout,
}) => {
  const [timeLeft, setTimeLeft] = useState<number>(14 * 60 + 59);
  const [shippingModes, setShippingModes] = useState<Record<string, 'immediate' | 'sacolinha30'>>({});
  const [cep, setCep] = useState('01310-100');

  useEffect(() => {
    if (items.length === 0) return;
    const interval = setInterval(() => {
      setTimeLeft((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => clearInterval(interval);
  }, [items.length]);

  const itemsBySeller = useMemo(() => {
    const map = new Map<string, { seller: ProductSeller; items: CartItem[] }>();
    for (const item of items) {
      const key = item.product.seller.name;
      if (!map.has(key)) {
        map.set(key, { seller: item.product.seller, items: [] });
      }
      map.get(key)!.items.push(item);
    }
    return Array.from(map.values());
  }, [items]);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const formattedTime = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

  const subtotal = items.reduce((sum, item) => sum + item.product.price, 0);
  const totalShipping = itemsBySeller.reduce((sum, { seller }) => {
    const mode = shippingModes[seller.name] || 'sacolinha30';
    return sum + (mode === 'immediate' ? 18.9 : 0);
  }, 0);
  const total = subtotal + totalShipping;

  const totalWaterSaved = items.reduce((sum, item) => sum + item.product.ecoImpact.waterSavedLiters, 0);
  const totalCo2Saved = items.reduce((sum, item) => sum + item.product.ecoImpact.co2SavedKg, 0);

  const handleSetShippingMode = (sellerName: string, mode: 'immediate' | 'sacolinha30') => {
    setShippingModes((prev) => ({ ...prev, [sellerName]: mode }));
  };

  return (
    <div id="sacolinha" className="flex-1 flex flex-col">
      {/* Cabeçalho do Módulo Sacolinha (30 Dias) */}
      <section className="bg-[#421927] text-[#FAF6F0] py-8 px-4 sm:px-6 lg:px-8 border-b border-[#2D101A]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-[#F8C3CD] font-bold mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              Módulo de Reserva &amp; Consolidação
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#FAF6F0]">
              Sacolinha (30 Dias)
            </h1>
            <p className="text-xs sm:text-sm text-[#FAF6F0]/80 font-medium mt-1 max-w-xl">
              Gerencie suas peças únicas reservadas por 15 minutos e consolide vários garimpos do mesmo brechó em um único frete.
            </p>
          </div>

          {items.length > 0 && (
            <div className="bg-[#F8E8EC] text-[#8A3B53] border border-[#8A3B53]/30 rounded-2xl px-4 py-2.5 flex items-center gap-3 self-start md:self-auto">
              <Clock className="w-5 h-5 text-[#8A3B53] animate-pulse" />
              <div>
                <span className="text-[10px] uppercase font-bold block leading-none">
                  Reserva Ativa
                </span>
                <span className="font-mono text-lg font-extrabold tracking-wider">
                  {formattedTime}
                </span>
              </div>
            </div>
          )}
        </div>
      </section>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {items.length === 0 ? (
          <div className="bg-white rounded-3xl border border-[#E8DFD6] p-10 sm:p-14 text-center max-w-2xl mx-auto shadow-soft">
            <div className="w-16 h-16 rounded-full bg-[#FDF0F2] border border-[#F8C3CD] flex items-center justify-center mx-auto mb-4 text-[#421927]">
              <Package className="w-8 h-8" />
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#421927] mb-2">
              Sua Sacolinha de 30 Dias está vazia
            </h2>
            <p className="text-xs sm:text-sm text-[#6B555C] max-w-md mx-auto mb-6 font-medium leading-relaxed">
              Adicione peças únicas do Catálogo para iniciar sua reserva exclusiva de 15 minutos e acumular garimpos com frete consolidado.
            </p>
            <button
              type="button"
              onClick={onExploreCatalog}
              className="inline-flex items-center gap-2 bg-[#F8C3CD] hover:bg-[#F4A6B5] text-[#33101C] px-7 py-3.5 rounded-full text-xs sm:text-sm font-bold transition-all shadow-xs border border-[#F4A6B5]"
            >
              <span>Explorar Catálogo de Peças Únicas</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Lista Agrupada por Brechó */}
            <div className="lg:col-span-8 space-y-6">
              {itemsBySeller.map(({ seller, items: sellerItems }) => {
                const currentMode = shippingModes[seller.name] || 'sacolinha30';
                const sellerHandle =
                  seller.handle || `@${seller.name.toLowerCase().replace(/[^a-z0-9]/g, '_')}`;

                return (
                  <div
                    key={seller.name}
                    className="bg-white rounded-3xl border border-[#E8DFD6] p-5 sm:p-6 shadow-soft space-y-4"
                  >
                    {/* Cabeçalho do Brechó */}
                    <div className="flex items-center justify-between pb-3 border-b border-[#E8DFD6]">
                      <div className="flex items-center gap-2.5">
                        <div className="w-9 h-9 rounded-full bg-[#FDF0F2] border border-[#F8C3CD] flex items-center justify-center text-xs font-bold text-[#421927]">
                          {seller.name.slice(0, 2).toUpperCase()}
                        </div>
                        <div>
                          <div className="flex items-center gap-1.5">
                            <span className="font-serif font-bold text-base text-[#421927]">
                              {seller.name}
                            </span>
                            {seller.verified !== false && (
                              <CheckCircle2 className="w-3.5 h-3.5 text-[#FAF6F0] fill-[#2D4A3E]" />
                            )}
                          </div>
                          <span className="text-xs text-[#6B555C] font-semibold">
                            {sellerHandle} • {seller.city}, {seller.state}
                          </span>
                        </div>
                      </div>

                      <span className="text-xs font-bold bg-[#FAF6F0] text-[#261118] px-3 py-1 rounded-full border border-[#E8DFD6]">
                        {sellerItems.length} {sellerItems.length === 1 ? 'peça' : 'peças'}
                      </span>
                    </div>

                    {/* Peças deste Brechó */}
                    <div className="space-y-3">
                      {sellerItems.map(({ product }) => (
                        <div
                          key={product.id}
                          className="flex gap-4 p-3.5 rounded-2xl bg-[#FAF6F0] border border-[#E8DFD6] items-center justify-between"
                        >
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-16 h-20 object-cover rounded-xl bg-white border border-[#E8DFD6] flex-shrink-0"
                          />
                          <div className="flex-1 min-w-0">
                            <span className="text-[10px] uppercase font-bold text-[#6B555C] block">
                              {product.brand} • SKU: {product.sku}
                            </span>
                            <h3 className="font-serif text-sm sm:text-base font-bold text-[#421927] truncate">
                              {product.name}
                            </h3>
                            <div className="flex flex-wrap items-center gap-2 mt-1">
                              <span className="bg-white px-2 py-0.5 rounded text-[11px] font-bold border border-[#E8DFD6]">
                                Tam: {product.size}
                              </span>
                              <span className="text-[11px] font-bold text-[#2D4A3E] bg-[#EAF0EC] px-2 py-0.5 rounded-full">
                                💧 Poupa {product.ecoImpact.waterSavedLiters}L
                              </span>
                            </div>
                          </div>

                          <div className="flex items-center gap-3 flex-shrink-0">
                            <span className="text-sm sm:text-base font-extrabold text-[#261118]">
                              R$ {product.price.toFixed(2).replace('.', ',')}
                            </span>
                            <button
                              type="button"
                              onClick={() => onRemoveItem(product.id)}
                              title="Remover peça"
                              className="p-2 text-[#6B555C] hover:text-[#8A3B53] transition-colors"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Opções de Frete Consolidado */}
                    <div className="pt-2 border-t border-[#E8DFD6] grid grid-cols-1 md:grid-cols-2 gap-3">
                      <label
                        onClick={() => handleSetShippingMode(seller.name, 'sacolinha30')}
                        className={`p-3.5 rounded-2xl border cursor-pointer flex items-start gap-2.5 transition-all ${
                          currentMode === 'sacolinha30'
                            ? 'bg-[#FDF0F2] border-[#421927]'
                            : 'bg-white border-[#E8DFD6]'
                        }`}
                      >
                        <input
                          type="radio"
                          name={`bag-shipping-${seller.name}`}
                          checked={currentMode === 'sacolinha30'}
                          onChange={() => handleSetShippingMode(seller.name, 'sacolinha30')}
                          className="mt-1 accent-[#421927]"
                        />
                        <div className="flex-1 text-xs">
                          <div className="flex items-center justify-between gap-2 font-bold text-[#261118]">
                            <span>Sacolinha 30 Dias</span>
                            <span className="bg-[#F8C3CD] text-[#33101C] text-[10px] px-2 py-0.5 rounded-full">
                              Frete R$ 0,00 Agora
                            </span>
                          </div>
                          <p className="text-[11px] text-[#6B555C] mt-1">
                            Acumule mais achados deste brechó por 30 dias e despache tudo junto.
                          </p>
                        </div>
                      </label>

                      <label
                        onClick={() => handleSetShippingMode(seller.name, 'immediate')}
                        className={`p-3.5 rounded-2xl border cursor-pointer flex items-start gap-2.5 transition-all ${
                          currentMode === 'immediate'
                            ? 'bg-[#FDF0F2] border-[#421927]'
                            : 'bg-white border-[#E8DFD6]'
                        }`}
                      >
                        <input
                          type="radio"
                          name={`bag-shipping-${seller.name}`}
                          checked={currentMode === 'immediate'}
                          onChange={() => handleSetShippingMode(seller.name, 'immediate')}
                          className="mt-1 accent-[#421927]"
                        />
                        <div className="flex-1 text-xs">
                          <div className="flex items-center justify-between gap-2 font-bold text-[#261118]">
                            <span className="flex items-center gap-1">
                              <Truck className="w-3.5 h-3.5 text-[#421927]" />
                              Envio Imediato
                            </span>
                            <span>+ R$ 18,90</span>
                          </div>
                          <p className="text-[11px] text-[#6B555C] mt-1">
                            Despacho em até 2 dias úteis com rastreamento completo.
                          </p>
                          {currentMode === 'immediate' && (
                            <div className="mt-2 flex items-center gap-2">
                              <input
                                type="text"
                                value={cep}
                                onChange={(e) => setCep(e.target.value)}
                                className="bg-white border border-[#E8DFD6] rounded-lg px-2 py-1 text-[11px] font-mono w-24 outline-none"
                              />
                              <span className="text-[10px] text-[#2D4A3E] font-bold">2-3 dias úteis</span>
                            </div>
                          )}
                        </div>
                      </label>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Resumo Financeiro + Eco-Impacto */}
            <aside className="lg:col-span-4 space-y-5">
              <div className="bg-white rounded-3xl border border-[#E8DFD6] p-6 shadow-soft space-y-4">
                <h2 className="font-serif text-xl font-bold text-[#421927]">
                  Resumo da Sacolinha
                </h2>

                <div className="space-y-2 text-xs font-semibold text-[#261118]">
                  <div className="flex justify-between">
                    <span>Peças reservadas ({items.length})</span>
                    <span>R$ {subtotal.toFixed(2).replace('.', ',')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Frete consolidado</span>
                    {totalShipping === 0 ? (
                      <span className="text-[#2D4A3E] font-bold">R$ 0,00 (Sacolinha 30d)</span>
                    ) : (
                      <span>R$ {totalShipping.toFixed(2).replace('.', ',')}</span>
                    )}
                  </div>
                  <div className="flex justify-between items-baseline pt-3 border-t border-[#E8DFD6] text-base font-bold">
                    <span className="font-serif text-[#421927]">Total</span>
                    <span className="font-serif text-xl text-[#261118]">
                      R$ {total.toFixed(2).replace('.', ',')}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={onCheckout}
                  className="w-full bg-[#F8C3CD] hover:bg-[#F4A6B5] text-[#33101C] font-extrabold py-3.5 rounded-full text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-xs border border-[#F4A6B5] transition-all"
                >
                  <Lock className="w-4 h-4" />
                  <span>Ir para Pagamento Seguro</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <div className="bg-[#FAF6F0] p-3 rounded-xl border border-[#E8DFD6] flex items-start gap-2 text-[11px] text-[#6B555C]">
                  <ShieldCheck className="w-4 h-4 text-[#2D4A3E] flex-shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-[#261118]">Custódia Escrow:</strong> valor retido até a entrega e conferência das medidas em cm.
                  </span>
                </div>
              </div>

              <div className="bg-white rounded-3xl border border-[#E8DFD6] p-5 shadow-soft space-y-3">
                <h3 className="font-serif text-base font-bold text-[#421927]">
                  Eco-Impacto Acumulado
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-[#EAF0EC] p-3 rounded-2xl text-center border border-[#2D4A3E]/20">
                    <Droplets className="w-4 h-4 text-[#2D4A3E] mx-auto mb-1" />
                    <span className="font-serif font-bold text-base text-[#261118] block">
                      {totalWaterSaved.toLocaleString('pt-BR')} L
                    </span>
                    <span className="text-[10px] font-bold uppercase text-[#2D4A3E]">
                      Água Poupada
                    </span>
                  </div>
                  <div className="bg-[#EAF0EC] p-3 rounded-2xl text-center border border-[#2D4A3E]/20">
                    <Wind className="w-4 h-4 text-[#2D4A3E] mx-auto mb-1" />
                    <span className="font-serif font-bold text-base text-[#261118] block">
                      {totalCo2Saved.toFixed(1).replace('.', ',')} kg
                    </span>
                    <span className="text-[10px] font-bold uppercase text-[#2D4A3E]">
                      CO₂ Evitado
                    </span>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        )}
      </main>
    </div>
  );
};
