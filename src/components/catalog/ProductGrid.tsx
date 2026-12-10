import React from 'react';
import { Product } from '../../types/product';
import { ProductCard } from './ProductCard';
import { ChevronLeft, ChevronRight, PackageSearch } from 'lucide-react';

interface ProductGridProps {
  products: Product[];
  cartItemsIds: Set<string>;
  cartExpiresByProductId?: Map<string, number>;
  activeSacolinhaHandles?: Set<string>;
  favoritesIds?: Set<string>;
  onAddToCart: (product: Product) => void;
  onToggleFavorite?: (product: Product) => void;
  onOpenFitting: (product: Product) => void;
  onViewDetails: (product: Product) => void;
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  onResetFilters: () => void;
}

export const ProductGrid: React.FC<ProductGridProps> = ({
  products,
  cartItemsIds,
  cartExpiresByProductId,
  activeSacolinhaHandles,
  favoritesIds,
  onAddToCart,
  onToggleFavorite,
  onOpenFitting,
  onViewDetails,
  currentPage,
  totalPages,
  onPageChange,
  onResetFilters,
}) => {
  if (products.length === 0) {
    return (
      <div className="bg-white border border-[#E8DFD6] rounded-3xl p-12 text-center my-6 shadow-xs">
        <div className="w-16 h-16 rounded-full bg-[#FDF0F2] flex items-center justify-center mx-auto mb-4 text-[#421927] border border-[#F8C3CD]">
          <PackageSearch className="w-8 h-8" />
        </div>
        <h4 className="font-serif text-2xl font-bold text-[#421927] mb-2">
          Nenhum garimpo encontrado
        </h4>
        <p className="text-sm text-[#6B555C] max-w-md mx-auto mb-6 font-medium">
          Tente ajustar os filtros de categoria, faixa de preço, tamanho, conservação ou estilo para encontrar outras peças únicas do brechó.
        </p>
        <button
          onClick={onResetFilters}
          className="bg-[#F8C3CD] hover:bg-[#F4A6B5] text-[#33101C] px-6 py-2.5 rounded-full text-sm font-bold transition-colors shadow-xs border border-[#F4A6B5]"
        >
          Limpar Filtros
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-10">
      
      {/* Grid Uniforme de 5 Colunas */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5 w-full">
        {products.map((product) => {
          const sellerHandle =
            product.seller.handle ||
            `@${product.seller.name.toLowerCase().replace(/[^a-z0-9]/g, '_')}`;
          const isSameSacolinha = activeSacolinhaHandles
            ? activeSacolinhaHandles.has(sellerHandle)
            : false;
          return (
            <ProductCard
              key={product.id}
              product={product}
              isInCart={cartItemsIds.has(product.id)}
              cartExpiresAt={cartExpiresByProductId?.get(product.id)}
              isSameSacolinha={isSameSacolinha}
              isFavorite={favoritesIds ? favoritesIds.has(product.id) : false}
              onAddToCart={onAddToCart}
              onToggleFavorite={onToggleFavorite}
              onOpenFitting={onOpenFitting}
              onViewDetails={onViewDetails}
            />
          );
        })}
      </div>

      {/* Paginação Estilizada (< 01 [02] 03 >) */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 pt-6">
          <button
            onClick={() => onPageChange(Math.max(1, currentPage - 1))}
            disabled={currentPage === 1}
            aria-label="Página anterior"
            className="w-10 h-10 rounded-full flex items-center justify-center border border-[#E8DFD6] bg-white text-[#261118] disabled:opacity-40 hover:bg-[#FDF0F2] transition-colors shadow-xs"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => {
            const isActive = pageNum === currentPage;
            return (
              <button
                key={pageNum}
                onClick={() => onPageChange(pageNum)}
                className={`w-10 h-10 rounded-full font-bold text-xs transition-all duration-150 ${
                  isActive
                    ? 'bg-[#421927] text-[#FAF6F0] shadow-sm scale-105 border border-[#2D101A]'
                    : 'bg-white text-[#261118] border border-[#E8DFD6] hover:border-[#421927]/50'
                }`}
              >
                {pageNum < 10 ? `0${pageNum}` : pageNum}
              </button>
            );
          })}

          <button
            onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
            disabled={currentPage === totalPages}
            aria-label="Próxima página"
            className="w-10 h-10 rounded-full flex items-center justify-center border border-[#E8DFD6] bg-white text-[#261118] disabled:opacity-40 hover:bg-[#FDF0F2] transition-colors shadow-xs"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}

    </div>
  );
};
