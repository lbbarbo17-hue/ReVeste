import React, { useEffect, useState, useMemo } from 'react';
import { CartItem } from '../../types/product';
import {
  X,
  Trash2,
  Clock,
  ShoppingBag,
  Truck,
  Package,
  CheckCircle2,
  Ruler,
  ArrowRight,
} from 'lucide-react';
import { SACOLINHA_DAYS_REMAINING } from '../../data/mockProducts';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onRemoveItem: (productId: string) => void;
  onCheckout: () => void;
}

function formatCountdown(totalSeconds: number): string {
  const clamped = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function formatShortMeasurements(item: CartItem): string {
  const { measurements, size, categoryKey } = item.product;
  const parts = [`Tam ${size}`];
  if (categoryKey === 'shoes' && measurements.length) {
    parts.push(`Palmilha ${measurements.length}cm`);
  } else {
    if (measurements.bust) parts.push(`Busto ${measurements.bust}cm`);
    else if (measurements.waist) parts.push(`Larg. ${measurements.waist}cm`);
    if (measurements.length) parts.push(`Comp. ${measurements.length}cm`);
  }
  return parts.join(' • ');
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onRemoveItem,
  onCheckout,
}) => {
  const [now, setNow] = useState<number>(() => Date.now());
  const [shippingOption, setShippingOption] = useState<'sacolinha30' | 'immediate'>('sacolinha30');
  const [isConfirmed, setIsConfirmed] = useState(false);

  // Atualiza o relógio a cada segundo enquanto a gaveta estiver aberta com itens
  useEffect(() => {
    if (!isOpen || items.length === 0) return;
    setNow(Date.now());
    const interval = setInterval(() => {
      setNow(Date.now());
    }, 1000);
    return () => clearInterval(interval);
  }, [isOpen, items.length]);

  // Resetar estado de confirmação ao abrir/fechar ou mudar itens
  useEffect(() => {
    if (!isOpen) {
      setIsConfirmed(false);
    }
  }, [isOpen]);

  // Fechar com tecla ESC
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Contagem de itens por vendedor para exibir a tag "Mesma Sacolinha"
  const sellerCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const item of items) {
      const sellerName = item.product.seller.name;
      counts.set(sellerName, (counts.get(sellerName) ?? 0) + 1);
    }
    return counts;
  }, [items]);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.product.price, 0);
  const shippingCost = shippingOption === 'immediate' ? 14.9 : 0;
  const total = subtotal + shippingCost;

  const handleConfirm = () => {
    setIsConfirmed(true);
    onCheckout();
  };

  return (
    <div
      className="fixed inset-0 z-50 overflow-hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Minha Sacolinha ReVeste"
    >
      {/* Fundo escuro translúcido */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/50 backdrop-blur-xs transition-opacity"
      />

      {/* Painel Lateral Direito */}
      <aside className="fixed inset-y-0 right-0 z-50 w-full max-w-md bg-white shadow-2xl flex flex-col">
        {/* 1. Cabeçalho em Vinho/Bordô */}
        <div className="bg-[#4A1525] text-white p-5 flex items-center justify-between gap-3 flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-[#F3D8DC] text-[#4A1525] flex items-center justify-center flex-shrink-0">
              <ShoppingBag className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-serif text-lg font-bold text-white leading-tight">
                Minha Sacolinha ReVeste
              </h2>
              <p className="text-xs text-[#E8B4BC] font-medium">
                {items.length}{' '}
                {items.length === 1 ? 'peça reservada' : 'peças reservadas'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar sacolinha"
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* 2. Banner Interno do Diferencial (Frete Consolidado em 30 dias) */}
        <div className="bg-[#FAF7F5] border-b border-[#E8B4BC]/40 px-5 py-3 flex items-start gap-3 flex-shrink-0">
          <div className="w-8 h-8 rounded-xl bg-white border border-[#E8B4BC]/50 flex items-center justify-center text-[#4A1525] flex-shrink-0 mt-0.5">
            <Package className="w-4 h-4" />
          </div>
          <div className="text-xs leading-relaxed">
            <p className="font-bold text-[#4A1525]">
              Sacolinha Aberta • {SACOLINHA_DAYS_REMAINING} dias restantes
            </p>
            <p className="text-stone-600 mt-0.5">
              Pague pelas peças hoje para garantir a reserva e consolide tudo em um único frete em até 30 dias.
            </p>
          </div>
        </div>

        {/* 3. Lista de Peças Reservadas (Área com rolagem) */}
        <div className="flex-1 overflow-y-auto p-5 space-y-3 bg-white">
          {isConfirmed ? (
            <div className="h-full flex flex-col items-center justify-center text-center px-4 py-10 space-y-4">
              <div className="w-14 h-14 rounded-full bg-[#EAF0EC] text-[#2D4A3E] flex items-center justify-center border border-[#2D4A3E]/20">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <div className="space-y-1.5">
                <h3 className="font-serif text-xl font-bold text-[#4A1525]">
                  Garimpos Garantidos!
                </h3>
                <p className="text-xs text-stone-600 max-w-xs mx-auto leading-relaxed">
                  {shippingOption === 'sacolinha30'
                    ? 'Suas peças agora estão seguras na sua Sacolinha de 30 dias. Você pode continuar garimpando e consolidar tudo em um único frete.'
                    : 'Seu pedido de envio imediato foi confirmado! As peças estão garantidas e já estão sendo preparadas para despacho.'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setIsConfirmed(false);
                  onClose();
                }}
                className="bg-[#4A1525] hover:bg-[#360E1A] text-white font-semibold text-xs px-5 py-2.5 rounded-xl transition-colors"
              >
                Continuar Garimpando
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center px-4 py-12 space-y-4">
              <div className="w-16 h-16 rounded-full bg-[#FAF7F5] border border-[#E8B4BC]/60 flex items-center justify-center text-[#4A1525]">
                <ShoppingBag className="w-7 h-7" />
              </div>
              <div className="space-y-1">
                <h3 className="font-serif text-lg font-bold text-[#4A1525]">
                  Sua sacolinha ainda está vazia
                </h3>
                <p className="text-xs text-stone-500 max-w-xs mx-auto">
                  Reserve peças únicas por 15 minutos e junte vários brechós no mesmo frete.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-1.5 bg-[#4A1525] hover:bg-[#360E1A] text-white font-semibold text-xs px-5 py-2.5 rounded-full transition-colors"
              >
                <span>Explorar Garimpos</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            items.map((item) => {
              const secondsLeft = Math.max(
                0,
                Math.floor((item.expiresAt - now) / 1000)
              );
              const sellerItemCount =
                sellerCounts.get(item.product.seller.name) ?? 1;

              return (
                <div
                  key={item.product.id}
                  className="p-3.5 border border-stone-200 rounded-2xl bg-white flex gap-3.5 items-start hover:border-[#E8B4BC] transition-colors"
                >
                  {/* Foto miniatura */}
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="w-16 h-20 object-cover rounded-xl shrink-0 bg-[#FAF7F5] border border-stone-200/60"
                  />

                  {/* Conteúdo compacto */}
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="font-serif text-sm font-bold text-[#4A1525] line-clamp-1">
                          {item.product.name}
                        </h4>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.product.id)}
                          aria-label={`Remover ${item.product.name} da sacolinha`}
                          title="Remover e liberar peça no catálogo"
                          className="text-stone-400 hover:text-red-600 p-1 rounded-lg hover:bg-white transition-colors flex-shrink-0"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      {/* Tamanho + medidas principais (cm) */}
                      <div className="flex items-center gap-1 text-[11px] text-stone-600 font-medium mt-0.5">
                        <Ruler className="w-3 h-3 text-[#4A1525] flex-shrink-0" />
                        <span className="truncate">{formatShortMeasurements(item)}</span>
                      </div>

                      {/* Nome do brechó + tag Mesma Sacolinha */}
                      <div className="flex flex-wrap items-center gap-1.5 mt-1">
                        <span className="text-[11px] text-stone-500 font-medium truncate">
                          {item.product.seller.name}
                        </span>
                        {sellerItemCount > 1 && (
                          <span className="text-[9px] font-bold text-[#4A1525] bg-[#FDF0F2] border border-[#E8B4BC] px-1.5 py-0.5 rounded-full whitespace-nowrap">
                            Mesma Sacolinha
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Rodapé do item: Timer âmbar + Preço */}
                    <div className="flex items-center justify-between gap-2 mt-2 pt-1.5 border-t border-stone-100">
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-800 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-full">
                        <Clock className="w-3 h-3 text-amber-700" />
                        <span>Expira em</span>
                        <span className="font-mono">{formatCountdown(secondsLeft)}</span>
                      </span>

                      <span className="text-sm font-bold text-[#4A1525]">
                        R$ {item.product.price.toFixed(2).replace('.', ',')}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* 4. Resumo e Escolha de Envio no Rodapé da Gaveta */}
        {items.length > 0 && !isConfirmed && (
          <div className="p-5 border-t border-stone-200/80 bg-[#FAF7F5] space-y-4 flex-shrink-0">
            {/* Seletor rápido de modalidade de frete */}
            <div className="space-y-2">
              <span className="text-[11px] uppercase tracking-wider font-bold text-stone-500 block">
                Modalidade de Envio
              </span>

              <label
                onClick={() => setShippingOption('sacolinha30')}
                className={`flex items-center justify-between gap-3 p-3 rounded-xl border cursor-pointer transition-all ${
                  shippingOption === 'sacolinha30'
                    ? 'bg-white border-[#4A1525] shadow-xs'
                    : 'bg-white/60 border-stone-200 hover:border-stone-300'
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <input
                    type="radio"
                    name="shippingOption"
                    checked={shippingOption === 'sacolinha30'}
                    onChange={() => setShippingOption('sacolinha30')}
                    className="accent-[#4A1525]"
                  />
                  <div className="min-w-0">
                    <span className="text-xs font-bold text-[#4A1525] block leading-snug">
                      Guardar na Sacolinha (Frete Único em até 30 dias)
                    </span>
                    <span className="text-[10px] text-stone-500 block">
                      Pague o envio só quando fechar o pacote
                    </span>
                  </div>
                </div>
                <span className="text-xs font-bold text-[#2D4A3E] bg-[#EAF0EC] px-2 py-0.5 rounded-full whitespace-nowrap">
                  R$ 0,00 agora
                </span>
              </label>

              <label
                onClick={() => setShippingOption('immediate')}
                className={`flex items-center justify-between gap-3 p-3 rounded-xl border cursor-pointer transition-all ${
                  shippingOption === 'immediate'
                    ? 'bg-white border-[#4A1525] shadow-xs'
                    : 'bg-white/60 border-stone-200 hover:border-stone-300'
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <input
                    type="radio"
                    name="shippingOption"
                    checked={shippingOption === 'immediate'}
                    onChange={() => setShippingOption('immediate')}
                    className="accent-[#4A1525]"
                  />
                  <div className="flex items-center gap-1.5 min-w-0">
                    <Truck className="w-3.5 h-3.5 text-stone-500 flex-shrink-0" />
                    <span className="text-xs font-semibold text-stone-800">
                      Receber Agora (Envio Imediato)
                    </span>
                  </div>
                </div>
                <span className="text-xs font-bold text-stone-700 whitespace-nowrap">
                  R$ 14,90
                </span>
              </label>
            </div>

            {/* Subtotal e Total Final */}
            <div className="space-y-1.5 pt-2 border-t border-stone-200/80 text-xs">
              <div className="flex justify-between text-stone-600 font-medium">
                <span>Subtotal dos garimpos ({items.length})</span>
                <span>R$ {subtotal.toFixed(2).replace('.', ',')}</span>
              </div>
              <div className="flex justify-between text-stone-600 font-medium">
                <span>Frete</span>
                <span>
                  {shippingCost === 0
                    ? 'R$ 0,00 (Sacolinha 30d)'
                    : `R$ ${shippingCost.toFixed(2).replace('.', ',')}`}
                </span>
              </div>
              <div className="flex justify-between items-baseline pt-1.5">
                <span className="font-serif text-base font-bold text-stone-900">
                  Total
                </span>
                <span className="text-xl font-bold text-[#4A1525]">
                  R$ {total.toFixed(2).replace('.', ',')}
                </span>
              </div>
            </div>

            {/* Botão Principal Largo */}
            <button
              type="button"
              onClick={handleConfirm}
              className="w-full bg-[#4A1525] hover:bg-[#360E1A] text-white font-semibold py-3.5 px-5 rounded-xl text-sm transition-colors shadow-sm active:scale-[0.99]"
            >
              Garantir Peças e Finalizar →
            </button>
          </div>
        )}
      </aside>
    </div>
  );
};
