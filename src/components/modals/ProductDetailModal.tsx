import React from 'react';
import { Product } from '../../types/product';
import { X, Check, Ruler, Sparkles, MapPin, Star, ShieldCheck } from 'lucide-react';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product) => void;
  onOpenFitting: (product: Product) => void;
  isInCart: boolean;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  onAddToCart,
  onOpenFitting,
  isInCart,
}) => {
  if (!product) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-[#261118]/50 backdrop-blur-sm transition-opacity"
      />

      <div className="relative bg-white border border-[#E8DFD6] rounded-3xl max-w-3xl w-full p-6 sm:p-8 shadow-modal z-10 max-h-[90vh] overflow-y-auto">
        
        {/* Botão Fechar */}
        <button
          onClick={onClose}
          aria-label="Fechar detalhes da peça"
          className="absolute top-5 right-5 w-9 h-9 rounded-full bg-[#FAF6F0] flex items-center justify-center text-[#261118] hover:bg-[#E8DFD6] transition-colors z-20"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Foto Principal e SKU */}
          <div className="space-y-3">
            <div className="w-full aspect-[4/5] rounded-2xl overflow-hidden bg-[#FAF6F0] shadow-xs border border-[#E8DFD6] relative">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              <span className="absolute bottom-3 left-3 bg-[#421927] text-[#FAF6F0] font-bold text-[10px] font-mono px-3 py-1 rounded-full shadow-xs">
                SKU: {product.sku}
              </span>
            </div>

            {/* Badges de Curadoria */}
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="bg-[#EAF0EC] text-[#2D4A3E] font-bold px-3 py-1 rounded-full border border-[#2D4A3E]/20">
                🌱 {product.ecoImpact.waterSavedLiters}L Água Poupada
              </span>
              <span className="bg-[#FAF6F0] text-[#261118] font-semibold px-3 py-1 rounded-full border border-[#E8DFD6]">
                {product.condition}
              </span>
            </div>
          </div>

          {/* Dados e História da Peça */}
          <div className="flex flex-col justify-between">
            <div className="space-y-4">
              
              <div>
                <span className="text-xs uppercase font-bold text-[#8A3B53] tracking-wider block">
                  {product.brand} • {product.category}
                </span>
                <h3 className="font-serif text-3xl font-bold text-[#421927] mt-1">
                  {product.name}
                </h3>
                <div className="flex flex-wrap items-baseline gap-3 mt-2">
                  <span className="text-2xl font-bold text-[#261118]">
                    R$ {product.price.toFixed(2).replace('.', ',')}
                  </span>
                  {product.originalPrice && (
                    <span className="text-sm text-[#6B555C] line-through font-medium">
                      R$ {product.originalPrice.toFixed(2).replace('.', ',')}
                    </span>
                  )}
                  <span className="text-xs font-bold text-[#33101C] bg-[#F8C3CD] px-2.5 py-0.5 rounded-full shadow-xs">
                    Economia Circular
                  </span>
                </div>
              </div>

              {/* História & Curadoria */}
              <div>
                <h5 className="font-serif text-sm font-bold text-[#421927] mb-1">
                  História &amp; Detalhes do Garimpo:
                </h5>
                <p className="text-xs text-[#6B555C] leading-relaxed font-medium">
                  {product.description}
                </p>
              </div>

              {/* Composição */}
              <div className="text-xs bg-[#FAF6F0] p-3 rounded-xl border border-[#E8DFD6]">
                <strong className="text-[#261118] block mb-0.5">Composição do Tecido:</strong>
                <span className="text-[#6B555C] font-medium">{product.composition}</span>
              </div>

              {/* Perfil do Vendedor / Brechó */}
              <div className="bg-[#FAF6F0] p-3 rounded-xl border border-[#E8DFD6] flex items-center justify-between text-xs">
                <div>
                  <span className="text-[10px] text-[#6B555C] uppercase block font-semibold">Desapegado por:</span>
                  <strong className="text-[#261118] font-bold">{product.seller.name}</strong>
                  <div className="flex items-center gap-1 text-[11px] text-[#6B555C] mt-0.5 font-medium">
                    <MapPin className="w-3 h-3 text-[#8A3B53]" />
                    <span>{product.seller.city}, {product.seller.state}</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-1 text-[#8A3B53] font-bold justify-end">
                    <Star className="w-3.5 h-3.5 fill-current" />
                    <span>{product.seller.rating.toFixed(1)}</span>
                  </div>
                  <span className="text-[10px] text-[#6B555C] font-semibold">{product.seller.salesCount} vendas no brechó</span>
                </div>
              </div>

            </div>

            {/* Ações */}
            <div className="space-y-3 pt-6 border-t border-[#E8DFD6]">
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => {
                    onClose();
                    onOpenFitting(product);
                  }}
                  className="w-full bg-[#FAF6F0] hover:bg-[#FDF0F2] border border-[#421927]/30 text-[#421927] py-3 rounded-full font-bold text-xs flex items-center justify-center gap-2 transition-colors shadow-xs"
                >
                  <Ruler className="w-4 h-4 text-[#421927]" />
                  <span>Provador Virtual</span>
                </button>

                <button
                  onClick={() => {
                    onAddToCart(product);
                    onClose();
                  }}
                  disabled={isInCart}
                  className="w-full bg-[#F8C3CD] hover:bg-[#F4A6B5] text-[#33101C] py-3 rounded-full font-bold text-xs flex items-center justify-center gap-2 shadow-xs transition-all disabled:opacity-70 border border-[#F4A6B5]"
                >
                  {isInCart ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Na Sacolinha</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4" />
                      <span>Adicionar à Sacolinha</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center justify-center gap-2 text-[10px] text-[#6B555C] font-semibold">
                <ShieldCheck className="w-3.5 h-3.5 text-[#2D4A3E]" />
                <span>Reserva garantida por 15 minutos ao adicionar à sacolinha</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
