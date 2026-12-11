import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Product } from '../../types/product';
import { ProductCard } from '../catalog/ProductCard';

interface FeaturedShowcaseProps {
  products: Product[];
  totalCatalogCount?: number;
  cartItemsIds: Set<string>;
  favoritesIds: Set<string>;
  onAddToCart: (product: Product) => void;
  onToggleFavorite: (product: Product) => void;
  onOpenFitting: (product: Product) => void;
  onViewDetails: (product: Product) => void;
  onViewFullCatalog: () => void;
}

export const FeaturedShowcase: React.FC<FeaturedShowcaseProps> = ({
  products,
  totalCatalogCount = 247,
  cartItemsIds,
  favoritesIds,
  onAddToCart,
  onToggleFavorite,
  onOpenFitting,
  onViewDetails,
  onViewFullCatalog,
}) => {
  const showcaseProducts = products.slice(0, 4);

  return (
    <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
      
      {/* Cabeçalho com título à esquerda e botão à direita */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-[#33101C] bg-[#FDF0F2] border border-[#F8C3CD] px-3 py-1 rounded-full mb-3">
            <Sparkles className="w-3 h-3 text-[#421927]" />
            Curadoria Exclusiva • 1 de 1
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#421927] tracking-tight">
            Achados Recém-Chegados
          </h2>
        </div>

        <button
          type="button"
          onClick={onViewFullCatalog}
          className="inline-flex items-center justify-center gap-2 bg-[#421927] hover:bg-[#2D101A] text-[#FAF6F0] px-6 py-3 rounded-full font-bold text-xs sm:text-sm transition-all duration-200 shadow-sm hover:shadow-md active:scale-95 self-start sm:self-auto group"
        >
          <span>Ver todo o catálogo ({totalCatalogCount} peças)</span>
          <ArrowRight className="w-4 h-4 text-[#F8C3CD] group-hover:translate-x-0.5 transition-transform" />
        </button>
      </div>

      {/* Grid simples de 4 colunas (1 linha apenas no desktop, sem filtros) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {showcaseProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            isInCart={cartItemsIds.has(product.id)}
            isFavorite={favoritesIds.has(product.id)}
            onAddToCart={onAddToCart}
            onToggleFavorite={onToggleFavorite}
            onOpenFitting={onOpenFitting}
            onViewDetails={onViewDetails}
          />
        ))}
      </div>

    </section>
  );
};
