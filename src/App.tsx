import { useState, useMemo, useEffect } from 'react';
import { X, SlidersHorizontal, ArrowRight } from 'lucide-react';
import { Header, PageRoute } from './components/layout/Header';
import { HeroBanner } from './components/layout/HeroBanner';
import { ImpactometerBand } from './components/home/ImpactometerBand';
import { SmartThriftFeatures } from './components/home/SmartThriftFeatures';
import { FeaturedShowcase } from './components/home/FeaturedShowcase';
import { VirtualFittingAndEcoSection } from './components/home/VirtualFittingAndEcoSection';
import { ConversionBanner } from './components/home/ConversionBanner';
import { VirtualFittingPage, UserMeasurements } from './components/pages/VirtualFittingPage';
import { SellPage } from './components/pages/SellPage';
import { Footer } from './components/layout/Footer';
import { FilterSidebar } from './components/catalog/FilterSidebar';
import { CatalogToolbar } from './components/catalog/CatalogToolbar';
import { ProductGrid } from './components/catalog/ProductGrid';
import { CartDrawer } from './components/modals/CartDrawer';
import { FavoritesDrawer } from './components/modals/FavoritesDrawer';
import { AuthModal } from './components/modals/AuthModal';
import { VirtualFittingModal } from './components/modals/VirtualFittingModal';
import { ProductDetailModal } from './components/modals/ProductDetailModal';
import {
  MOCK_PRODUCTS,
  CATEGORIES_DATA,
  DEFAULT_SACOLINHA_SELLERS,
  SACOLINHA_DAYS_REMAINING,
} from './data/mockProducts';
import { Product, CartItem, FilterState } from './types/product';

const ITEMS_PER_PAGE = 15;

const HASH_BY_PAGE: Record<PageRoute, string> = {
  home: '#inicio',
  catalog: '#catalogo',
  fitting: '#provador-virtual',
  sell: '#quero-desapegar',
};

function getPageFromHash(): PageRoute {
  if (typeof window !== 'undefined') {
    const hash = window.location.hash.toLowerCase();
    if (hash === '#catalogo') return 'catalog';
    if (hash === '#provador-virtual') return 'fitting';
    if (hash === '#quero-desapegar') return 'sell';
  }
  return 'home';
}

export default function App() {
  // Roteamento estrito entre as 4 páginas independentes
  const [activePage, setActivePage] = useState<PageRoute>(getPageFromHash);

  // Perfil de medidas corporais do usuário (compartilhado entre Provador Virtual e Modal)
  const [userMeasurements, setUserMeasurements] = useState<UserMeasurements>({
    bust: 90,
    waist: 72,
    hips: 98,
  });

  // Estado dos Filtros (exclusivo da página de Catálogo)
  const [filters, setFilters] = useState<FilterState>({
    category: 'all',
    minPrice: 30,
    maxPrice: 350,
    size: '',
    condition: '',
    styleVibe: '',
    color: '',
    brand: 'Todas',
    searchQuery: '',
    sortBy: 'newest',
    onlyMySacolinha: false,
    quickTags: [],
  });

  // Estado da Sacolinha Turbinada (Reserva de 15 minutos)
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Estado de Favoritos
  const [favorites, setFavorites] = useState<Set<string>>(new Set(['rev-02', 'rev-05']));
  const [isFavoritesOpen, setIsFavoritesOpen] = useState(false);

  // Estado de Autenticação / Perfil
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [authInitialTab, setAuthInitialTab] = useState<'login' | 'register'>('login');

  // Modais de Peça e Provador Virtual
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [fittingProduct, setFittingProduct] = useState<Product | null>(null);

  // Paginação (exclusivo do Catálogo)
  const [currentPage, setCurrentPage] = useState(1);

  // Mobile Filter Drawer (exclusivo do Catálogo)
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  // Sincronização com hash do navegador (voltar/avançar)
  useEffect(() => {
    const handleHashChange = () => {
      setActivePage(getPageFromHash());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Navegação unificada entre as 4 páginas
  const navigateTo = (page: PageRoute) => {
    setActivePage(page);
    setIsMobileFilterOpen(false);
    const targetHash = HASH_BY_PAGE[page];
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Conjunto de IDs no carrinho para busca rápida O(1)
  const cartItemsIds = useMemo(() => {
    return new Set(cartItems.map((item) => item.product.id));
  }, [cartItems]);

  // Mapa de expiração da reserva por produto
  const cartExpiresByProductId = useMemo(() => {
    const map = new Map<string, number>();
    cartItems.forEach((item) => map.set(item.product.id, item.expiresAt));
    return map;
  }, [cartItems]);

  // Lojas presentes na Sacolinha ativa do usuário (para frete consolidado)
  const activeSacolinhaHandles = useMemo(() => {
    const set = new Set<string>(DEFAULT_SACOLINHA_SELLERS);
    cartItems.forEach((item) => {
      const handle =
        item.product.seller.handle ||
        `@${item.product.seller.name.toLowerCase().replace(/[^a-z0-9]/g, '_')}`;
      set.add(handle);
    });
    return set;
  }, [cartItems]);

  // Lista de produtos favoritados
  const favoriteProducts = useMemo(() => {
    return MOCK_PRODUCTS.filter((product) => favorites.has(product.id));
  }, [favorites]);

  // 4 peças recém-chegadas para a vitrine curta da Home
  const recentProducts = useMemo(() => {
    return MOCK_PRODUCTS.slice(0, 4);
  }, []);

  const totalCatalogCount = CATEGORIES_DATA[0]?.count ?? MOCK_PRODUCTS.length;

  // Alternador de Favoritos
  const handleToggleFavorite = (product: Product) => {
    setFavorites((prev) => {
      const next = new Set(prev);
      if (next.has(product.id)) {
        next.delete(product.id);
      } else {
        next.add(product.id);
      }
      return next;
    });
  };

  const handleRemoveFavorite = (productId: string) => {
    setFavorites((prev) => {
      const next = new Set(prev);
      next.delete(productId);
      return next;
    });
  };

  // Atualizador parcial de filtros
  const handleFilterChange = (newFilters: Partial<FilterState>) => {
    setFilters((prev) => ({ ...prev, ...newFilters }));
    setCurrentPage(1);
  };

  const handleResetFilters = () => {
    setFilters({
      category: 'all',
      minPrice: 30,
      maxPrice: 350,
      size: '',
      condition: '',
      styleVibe: '',
      color: '',
      brand: 'Todas',
      searchQuery: '',
      sortBy: 'newest',
      onlyMySacolinha: false,
      quickTags: [],
      minBust: undefined,
      maxBust: undefined,
      minWaist: undefined,
      maxWaist: undefined,
      minLength: undefined,
      maxLength: undefined,
    });
    setCurrentPage(1);
  };

  const handleToggleQuickTag = (tag: string) => {
    if (tag === 'Todos') {
      setFilters((prev) => ({
        ...prev,
        quickTags: [],
        onlyMySacolinha: false,
      }));
      setCurrentPage(1);
      return;
    }

    setFilters((prev) => {
      const isActive = prev.quickTags.includes(tag);
      const nextTags = isActive
        ? prev.quickTags.filter((t) => t !== tag)
        : [...prev.quickTags, tag];

      return {
        ...prev,
        quickTags: nextTags,
        onlyMySacolinha:
          tag === 'Mesma Sacolinha' ? !isActive : prev.onlyMySacolinha,
      };
    });
    setCurrentPage(1);
  };

  // Adicionar à Sacolinha com Timer de Reserva (Anti-Overselling)
  const handleAddToCart = (product: Product) => {
    if (cartItemsIds.has(product.id)) return;
    const now = Date.now();
    const newItem: CartItem = {
      product,
      reservedAt: now,
      expiresAt: now + 15 * 60 * 1000, // 15 minutos
    };
    setCartItems((prev) => [newItem, ...prev]);
    setIsCartOpen(true);
  };

  const handleRemoveFromCart = (productId: string) => {
    setCartItems((prev) => prev.filter((item) => item.product.id !== productId));
  };

  // Filtragem dos Produtos (Catálogo)
  const filteredProducts = useMemo(() => {
    return MOCK_PRODUCTS.filter((product) => {
      const sellerHandle =
        product.seller.handle ||
        `@${product.seller.name.toLowerCase().replace(/[^a-z0-9]/g, '_')}`;

      if (filters.onlyMySacolinha && !activeSacolinhaHandles.has(sellerHandle)) {
        return false;
      }
      if (filters.category !== 'all' && product.categoryKey !== filters.category) {
        return false;
      }
      if (product.price < filters.minPrice || product.price > filters.maxPrice) {
        return false;
      }
      if (filters.size && product.size !== filters.size) {
        return false;
      }
      if (
        filters.condition &&
        product.condition.toLowerCase() !== filters.condition.toLowerCase()
      ) {
        return false;
      }
      if (filters.styleVibe && product.styleVibe !== filters.styleVibe) {
        return false;
      }
      if (filters.color && product.colorName !== filters.color) {
        return false;
      }
      if (filters.brand !== 'Todas' && product.brand !== filters.brand) {
        return false;
      }

      // Filtro de Medidas Reais (cm)
      if (filters.minBust !== undefined) {
        if (!product.measurements.bust || product.measurements.bust < filters.minBust) {
          return false;
        }
      }
      if (filters.maxBust !== undefined) {
        if (!product.measurements.bust || product.measurements.bust > filters.maxBust) {
          return false;
        }
      }
      if (filters.minWaist !== undefined) {
        if (!product.measurements.waist || product.measurements.waist < filters.minWaist) {
          return false;
        }
      }
      if (filters.maxWaist !== undefined) {
        if (!product.measurements.waist || product.measurements.waist > filters.maxWaist) {
          return false;
        }
      }
      if (filters.minLength !== undefined) {
        if (!product.measurements.length || product.measurements.length < filters.minLength) {
          return false;
        }
      }
      if (filters.maxLength !== undefined) {
        if (!product.measurements.length || product.measurements.length > filters.maxLength) {
          return false;
        }
      }

      // Pílulas de Filtro Rápido
      for (const tag of filters.quickTags) {
        if (tag === 'Linho & Naturais') {
          const text = `${product.name} ${product.composition} ${product.styleVibe ?? ''}`.toLowerCase();
          if (
            !text.includes('linho') &&
            !text.includes('algodão') &&
            !text.includes('lã') &&
            !text.includes('palha') &&
            !text.includes('natural')
          ) {
            return false;
          }
        } else if (tag === 'Alfaiataria') {
          const text = `${product.name} ${product.description} ${product.styleVibe ?? ''}`.toLowerCase();
          if (
            !text.includes('alfaiataria') &&
            !text.includes('blazer') &&
            !text.includes('trench') &&
            !text.includes('colete')
          ) {
            return false;
          }
        } else if (tag === 'Peças até R$ 90') {
          if (product.price > 90) {
            return false;
          }
        } else if (tag === 'Mesma Sacolinha') {
          if (!activeSacolinhaHandles.has(sellerHandle)) {
            return false;
          }
        }
      }

      if (filters.searchQuery.trim() !== '') {
        const query = filters.searchQuery.toLowerCase();
        const matchesName = product.name.toLowerCase().includes(query);
        const matchesDesc = product.description.toLowerCase().includes(query);
        const matchesBrand = product.brand.toLowerCase().includes(query);
        const matchesComp = product.composition.toLowerCase().includes(query);
        const matchesVibe = product.styleVibe ? product.styleVibe.toLowerCase().includes(query) : false;
        const matchesCond = product.condition.toLowerCase().includes(query);
        const matchesSeller =
          product.seller.name.toLowerCase().includes(query) ||
          sellerHandle.toLowerCase().includes(query);
        const measurementsStr = Object.values(product.measurements)
          .filter((v): v is number => typeof v === 'number')
          .map((v) => `${v}cm`)
          .join(' ');
        const matchesMeasurements = measurementsStr.includes(query);

        if (
          !matchesName &&
          !matchesDesc &&
          !matchesBrand &&
          !matchesComp &&
          !matchesVibe &&
          !matchesCond &&
          !matchesSeller &&
          !matchesMeasurements
        ) {
          return false;
        }
      }
      return true;
    }).sort((a, b) => {
      if (filters.sortBy === 'price-asc') return a.price - b.price;
      if (filters.sortBy === 'price-desc') return b.price - a.price;
      if (filters.sortBy === 'eco-water') return b.ecoImpact.waterSavedLiters - a.ecoImpact.waterSavedLiters;
      if (filters.sortBy === 'newest') return b.id.localeCompare(a.id);
      return 0;
    });
  }, [filters, activeSacolinhaHandles]);

  // Paginação dos Produtos (Catálogo)
  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);
  const paginatedProducts = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredProducts.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredProducts, currentPage]);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF6F0] text-[#261118]">
      
      {/* Navbar Padronizada com 4 Páginas Independentes */}
      <Header
        cartCount={cartItems.length}
        onOpenCart={() => setIsCartOpen(true)}
        favoritesCount={favorites.size}
        onOpenFavorites={() => setIsFavoritesOpen(true)}
        onOpenAuth={() => {
          setAuthInitialTab('login');
          setIsAuthOpen(true);
        }}
        activePage={activePage}
        onNavigate={navigateTo}
        sacolinhaDaysRemaining={SACOLINHA_DAYS_REMAINING}
      />

      {/* Renderização Condicional Estrita por Página */}
      {activePage === 'home' && (
        <main id="inicio" className="flex-1">
          {/* 1. Hero Banner */}
          <HeroBanner
            onExploreClick={() => navigateTo('catalog')}
            onDesapegarClick={() => navigateTo('sell')}
          />

          {/* 2. Impactômetro Global ReVeste */}
          <ImpactometerBand />

          {/* 3. Como o ReVeste Transforma o Garimpo */}
          <SmartThriftFeatures onExploreCatalog={() => navigateTo('catalog')} />

          {/* 4. Vitrine Curta: 4 Achados Recém-Chegados */}
          <FeaturedShowcase
            products={recentProducts}
            totalCatalogCount={totalCatalogCount}
            cartItemsIds={cartItemsIds}
            favoritesIds={favorites}
            onAddToCart={handleAddToCart}
            onToggleFavorite={handleToggleFavorite}
            onOpenFitting={(prod) => setFittingProduct(prod)}
            onViewDetails={(prod) => setSelectedProduct(prod)}
            onViewFullCatalog={() => navigateTo('catalog')}
          />

          {/* 5. Preview do Provador Virtual & Certificado Verde */}
          <VirtualFittingAndEcoSection
            onConfigureMeasurements={() => navigateTo('fitting')}
          />

          {/* 6. CTA Final */}
          <ConversionBanner
            onStartShopping={() => navigateTo('catalog')}
            onRegisterThrift={() => navigateTo('sell')}
          />
        </main>
      )}

      {activePage === 'catalog' && (
        <div id="catalogo" className="flex-1 flex flex-col bg-[#FAF7F5]">
          {/* Banner Bordô (Idêntico em estrutura ao Provador Virtual) */}
          <section className="bg-[#4A1525] text-white w-full py-8">
            <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              {/* Bloco de Texto à Esquerda */}
              <div>
                <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-white/70 font-medium">
                  <button
                    type="button"
                    onClick={() => navigateTo('home')}
                    className="hover:text-white transition-colors"
                  >
                    Início
                  </button>
                  <span>/</span>
                  <span className="text-white">CATÁLOGO</span>
                </div>

                <h1 className="font-serif text-3xl text-white font-semibold mt-1">
                  Catálogo de Garimpos
                </h1>
                <p className="text-sm text-white/80 mt-1.5 max-w-xl">
                  Filtre por categoria, faixa de preço, tamanho, conservação e estilo. Todas as peças têm SKU único e medidas aferidas em cm.
                </p>
              </div>

              {/* Botão à Direita */}
              <div className="flex-shrink-0">
                <button
                  type="button"
                  onClick={() => navigateTo('fitting')}
                  className="inline-flex items-center gap-2 bg-[#F3D8DC] hover:bg-[#E8B4BC] text-[#4A1525] font-medium text-sm px-5 py-2.5 rounded-full transition-colors"
                >
                  <span>Provador Virtual</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </section>

          <main className="flex-1 w-full max-w-none px-6 lg:px-10 py-8">
            <div className="flex flex-col lg:flex-row gap-6 w-full items-start">
              
              {/* Sidebar Desktop (w-[240px] shrink-0) */}
              <div className="hidden lg:block w-[240px] shrink-0">
                <FilterSidebar
                  filters={filters}
                  categories={CATEGORIES_DATA}
                  onFilterChange={handleFilterChange}
                  onResetFilters={handleResetFilters}
                  totalProductsCount={filteredProducts.length}
                  sacolinhaSellerCount={activeSacolinhaHandles.size}
                />
              </div>

              {/* Drawer Mobile Deslizante de Filtros */}
              {isMobileFilterOpen && (
                <div className="fixed inset-0 z-50 flex lg:hidden">
                  <div
                    className="fixed inset-0 bg-[#261118]/50 backdrop-blur-sm transition-opacity"
                    onClick={() => setIsMobileFilterOpen(false)}
                  />
                  <div className="relative ml-auto w-full max-w-xs sm:max-w-sm bg-white h-full shadow-2xl flex flex-col justify-between z-10 animate-in slide-in-from-right duration-300">
                    <div className="p-4 border-b border-[#2D101A] bg-[#4A1525] text-[#FAF7F5] flex justify-between items-center">
                      <div className="flex items-center gap-2">
                        <SlidersHorizontal className="w-5 h-5 text-[#E8B4BC]" />
                        <span className="font-serif text-xl font-bold text-[#FAF7F5]">Filtros do Brechó</span>
                      </div>
                      <button
                        onClick={() => setIsMobileFilterOpen(false)}
                        className="w-8 h-8 rounded-full bg-[#FAF7F5]/15 hover:bg-[#FAF7F5]/25 text-[#FAF7F5] flex items-center justify-center transition-colors shadow-xs"
                        aria-label="Fechar filtros"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex-1 overflow-y-auto p-5 bg-[#FAF7F5]/60">
                      <FilterSidebar
                        filters={filters}
                        categories={CATEGORIES_DATA}
                        onFilterChange={handleFilterChange}
                        onResetFilters={handleResetFilters}
                        totalProductsCount={filteredProducts.length}
                        sacolinhaSellerCount={activeSacolinhaHandles.size}
                      />
                    </div>

                    <div className="p-4 border-t border-[#E8DFD6] bg-white sticky bottom-0">
                      <button
                        onClick={() => setIsMobileFilterOpen(false)}
                        className="w-full bg-[#E8B4BC] hover:bg-[#dfa0aa] text-[#33101C] font-bold py-3 rounded-full text-sm transition-colors shadow-xs border border-[#dfa0aa]"
                      >
                        Ver {filteredProducts.length} peças encontradas
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Área de Produtos Fluida: Toolbar + Grid 4 Colunas */}
              <div className="flex-1 min-w-0 w-full">
                <CatalogToolbar
                  totalCount={filteredProducts.length}
                  searchQuery={filters.searchQuery}
                  onSearchChange={(query) => handleFilterChange({ searchQuery: query })}
                  sortBy={filters.sortBy}
                  onSortChange={(sort) => handleFilterChange({ sortBy: sort })}
                  quickTags={filters.quickTags}
                  onToggleQuickTag={handleToggleQuickTag}
                  onToggleMobileFilter={() => setIsMobileFilterOpen(true)}
                />

                <ProductGrid
                  products={paginatedProducts}
                  cartItemsIds={cartItemsIds}
                  cartExpiresByProductId={cartExpiresByProductId}
                  activeSacolinhaHandles={activeSacolinhaHandles}
                  favoritesIds={favorites}
                  onAddToCart={handleAddToCart}
                  onToggleFavorite={handleToggleFavorite}
                  onOpenFitting={(prod) => setFittingProduct(prod)}
                  onViewDetails={(prod) => setSelectedProduct(prod)}
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={(page) => setCurrentPage(page)}
                  onResetFilters={handleResetFilters}
                />
              </div>

            </div>
          </main>
        </div>
      )}

      {activePage === 'fitting' && (
        <VirtualFittingPage
          products={MOCK_PRODUCTS}
          userMeasurements={userMeasurements}
          onUpdateMeasurements={setUserMeasurements}
          cartItemsIds={cartItemsIds}
          onAddToCart={handleAddToCart}
          onViewDetails={(prod) => setSelectedProduct(prod)}
          onExploreCatalog={() => navigateTo('catalog')}
          onBackHome={() => navigateTo('home')}
        />
      )}

      {activePage === 'sell' && (
        <SellPage
          onBackHome={() => navigateTo('home')}
          onExploreCatalog={() => navigateTo('catalog')}
        />
      )}

      {/* Footer Bordô Profundo (#421927) */}
      <div id="impacto">
        <Footer onNavigate={navigateTo} />
      </div>

      {/* Modais Interativos e Gavetas */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onRemoveItem={handleRemoveFromCart}
        onCheckout={() => {
          alert('Redirecionando para o Checkout Seguro (Custódia Escrow ReVeste / Pagamento PIX com Frete Consolidado)!');
        }}
      />

      <FavoritesDrawer
        isOpen={isFavoritesOpen}
        onClose={() => setIsFavoritesOpen(false)}
        favoriteProducts={favoriteProducts}
        onRemoveFavorite={handleRemoveFavorite}
        onAddToCart={handleAddToCart}
        cartItemsIds={cartItemsIds}
      />

      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        initialTab={authInitialTab}
      />

      <VirtualFittingModal
        product={fittingProduct}
        onClose={() => setFittingProduct(null)}
        onAddToCart={handleAddToCart}
        isInCart={fittingProduct ? cartItemsIds.has(fittingProduct.id) : false}
        initialMeasurements={userMeasurements}
      />

      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
        onOpenFitting={(prod) => {
          setSelectedProduct(null);
          setFittingProduct(prod);
        }}
        isInCart={selectedProduct ? cartItemsIds.has(selectedProduct.id) : false}
        cartExpiresAt={selectedProduct ? cartExpiresByProductId.get(selectedProduct.id) : undefined}
        isFavorite={selectedProduct ? favorites.has(selectedProduct.id) : false}
        onToggleFavorite={handleToggleFavorite}
        isSameSacolinha={
          selectedProduct
            ? activeSacolinhaHandles.has(
                selectedProduct.seller.handle ||
                  `@${selectedProduct.seller.name.toLowerCase().replace(/[^a-z0-9]/g, '_')}`
              )
            : false
        }
        userMeasurements={userMeasurements}
        onUpdateMeasurements={setUserMeasurements}
      />

    </div>
  );
}
