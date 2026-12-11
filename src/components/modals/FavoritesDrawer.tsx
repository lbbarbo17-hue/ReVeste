import React from 'react';
import { Product } from '../../types/product';
import { X, Heart, ShoppingBag, ArrowRight, Trash2 } from 'lucide-react';

interface FavoritesDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  favoriteProducts: Product[];
  onRemoveFavorite: (productId: string) => void;
  onAddToCart: (product: Product) => void;
  cartItemsIds: Set<string>;
}

export const FavoritesDrawer: React.FC<FavoritesDrawerProps> = ({
  isOpen,
  onClose,
  favoriteProducts,
  onRemoveFavorite,
  onAddToCart,
  cartItemsIds,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-[#261118]/50 backdrop-blur-sm transition-opacity"
      />

      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white border-l border-[#E8DFD6] shadow-modal flex flex-col justify-between">
          
          {/* Header */}
          <div className="p-6 bg-[#421927] text-[#FAF6F0] border-b border-[#2D101A]">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-[#F8C3CD] flex items-center justify-center text-[#33101C] shadow-xs">
                  <Heart className="w-4 h-4 fill-[#33101C] text-[#33101C]" />
                </div>
                <h3 className="font-serif text-xl font-bold text-[#FAF6F0]">Meus Garimpos Salvos</h3>
              </div>
              <button
                onClick={onClose}
                className="w-8 h-8 rounded-full bg-[#FAF6F0]/15 hover:bg-[#FAF6F0]/25 text-[#FAF6F0] flex items-center justify-center transition-colors"
                title="Fechar"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs text-[#FAF6F0]/80 font-medium">
              Peças únicas salvas. Lembre-se: outras pessoas podem reservar a qualquer momento!
            </p>
          </div>

          {/* Lista de Favoritos */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-[#FAF6F0]/50">
            {favoriteProducts.length === 0 ? (
              <div className="text-center py-16">
                <div className="w-16 h-16 rounded-full bg-[#FDF0F2] flex items-center justify-center mx-auto mb-4 text-[#421927] border border-[#F8C3CD]">
                  <Heart className="w-8 h-8 text-[#421927]" />
                </div>
                <h4 className="font-serif text-xl font-bold text-[#421927] mb-2">
                  Sua lista de desejos está vazia
                </h4>
                <p className="text-xs text-[#6B555C] max-w-xs mx-auto mb-6">
                  Navegue pelo catálogo e clique no coração dos cards para guardar suas peças preferidas.
                </p>
                <button
                  onClick={onClose}
                  className="bg-[#F8C3CD] hover:bg-[#F4A6B5] text-[#33101C] px-6 py-2.5 rounded-full text-xs font-bold transition-colors shadow-xs border border-[#F4A6B5]"
                >
                  Explorar Garimpos
                </button>
              </div>
            ) : (
              favoriteProducts.map((product) => {
                const isInCart = cartItemsIds.has(product.id);
                return (
                  <div
                    key={product.id}
                    className="flex gap-4 p-3.5 bg-white border border-[#E8DFD6] rounded-2xl relative group shadow-xs"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-20 h-24 object-cover rounded-xl bg-[#FAF6F0] flex-shrink-0 border border-[#E8DFD6]"
                    />
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between text-[11px] text-[#6B555C] font-semibold mb-0.5">
                          <span>{product.brand}</span>
                          <span className="bg-[#FDF0F2] text-[#33101C] px-2 py-0.5 rounded text-[10px] border border-[#F8C3CD]">
                            Tam: {product.size}
                          </span>
                        </div>
                        <h4 className="font-serif font-bold text-sm text-[#421927] line-clamp-1">
                          {product.name}
                        </h4>
                        <span className="text-[10px] text-[#2D4A3E] font-semibold block mt-0.5">
                          💧 Poupa {product.ecoImpact.waterSavedLiters}L de água
                        </span>
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-[#E8DFD6]">
                        <span className="font-bold text-sm text-[#261118]">
                          R$ {product.price.toFixed(2).replace('.', ',')}
                        </span>

                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => onRemoveFavorite(product.id)}
                            title="Remover dos favoritos"
                            className="p-1.5 text-[#6B555C] hover:text-[#8A3B53] transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>

                          <button
                            onClick={() => onAddToCart(product)}
                            disabled={isInCart}
                            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
                              isInCart
                                ? 'bg-[#EAF0EC] text-[#2D4A3E] border border-[#2D4A3E]/20'
                                : 'bg-[#F8C3CD] hover:bg-[#F4A6B5] text-[#33101C] shadow-xs border border-[#F4A6B5]'
                            }`}
                          >
                            <ShoppingBag className="w-3.5 h-3.5" />
                            <span>{isInCart ? 'Reservado' : 'Reservar 15m'}</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Footer da Gaveta */}
          {favoriteProducts.length > 0 && (
            <div className="p-6 bg-white border-t border-[#E8DFD6]">
              <button
                onClick={onClose}
                className="w-full flex items-center justify-center gap-2 bg-[#421927] hover:bg-[#2D101A] text-[#FAF6F0] py-3 rounded-full font-bold text-sm transition-all shadow-xs"
              >
                <span>Continuar Garimpando</span>
                <ArrowRight className="w-4 h-4 text-[#F8C3CD]" />
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
