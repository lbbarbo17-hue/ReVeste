import { useState, useMemo } from 'react';
import { X, SlidersHorizontal, Sparkles } from 'lucide-react';
import { Header, LandingNavTarget } from './components/layout/Header';
import { SystemHeader, SystemModule } from './components/layout/SystemHeader';
import { HeroBanner } from './components/layout/HeroBanner';
import { ImpactometerBand } from './components/home/ImpactometerBand';
import { SmartThriftFeatures } from './components/home/SmartThriftFeatures';
import { SystemModulesPreview } from './components/home/SystemModulesPreview';
import { LoginPage, AuthUser } from './components/pages/LoginPage';
import { VirtualFittingPage, UserMeasurements } from './components/pages/VirtualFittingPage';
import { BagPage } from './components/pages/BagPage';
import { SellPage } from './components/pages/SellPage';
import { Footer } from './components/layout/Footer';
import { FilterSidebar } from './components/catalog/FilterSidebar';
import { CatalogToolbar } from './components/catalog/CatalogToolbar';
import { ProductGrid } from './components/catalog/ProductGrid';
import { CartDrawer } from './components/modals/CartDrawer';
import { FavoritesDrawer } from './components/modals/FavoritesDrawer';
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

type AppStage = 'landing' | 'login' | 'system';

export default function App() {
  // Fluxo em 3 Etapas: 1. Landing Page ('landing') -> 2. Login ('login') -> 3. Funcionalidades ('system')
  const [stage, setStage] = useState<AppStage>('landing');
  const [landingNav, setLandingNav] = useState<LandingNavTarget>('landing');
  const [currentUser, setCurrentUser] = useState<AuthUser | null>(null);
  const [activeModule, setActiveModule] = useState<SystemModule>('catalog');

  // Peças publicadas na sessão (Desapegar / Gestão)
  const [userProducts, setUserProducts] = useState<Product[]>([]);
  const allProducts = useMemo(
    () => [...userProducts, ...MOCK_PRODUCTS],
    [userProducts]
  );

  // Perfil de medidas corporais do usuário
  const [userMeasurements, setUserMeasurements] = useState<UserMeasurements>({
    bust: 90,
    waist: 72,
    hips: 98,
  });

  // Estado dos Filtros do Catálogo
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

  // Estado da Sacolinha (Reserva de 15 minutos + 30 dias)
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Estado de Favoritos
  const [favorites, setFavorites] = useState<Set<string>>(new Set(['rev-02', 'rev-05']));
  const [isFavoritesOpen, setIsFavoritesOpen] = useState(false);

  // Modais de Peça e Provador Virtual
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [fittingProduct, setFittingProduct] = useState<Product | null>(null);

  // Paginação e Drawer Mobile de Filtros
  const [currentPage, setCurrentPage] = useState(1);
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  const isAuthenticated = Boolean(currentUser);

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
    return allProducts.filter((product) => favorites.has(product.id));
  }, [allProducts, favorites]);

  // Navegação da Etapa 1 e Etapa 2
  const goToLanding = (scrollToFeatures = false) => {
    setStage('landing');
    setLandingNav(scrollToFeatures ? 'features' : 'landing');
    if (scrollToFeatures) {
      setTimeout(() => {
        const el = document.getElementById('funcionalidades');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const goToLogin = () => {
    setStage('login');
    setLandingNav('login');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goToSystem = (module: SystemModule = 'catalog') => {
    if (!currentUser) {
      goToLogin();
      return;
    }
    setActiveModule(module);
    setStage('system');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLandingNavigate = (target: LandingNavTarget) => {
    if (target === 'landing') {
      goToLanding(false);
    } else if (target === 'features') {
      goToLanding(true);
    } else if (target === 'login') {
      goToLogin();
    } else if (target === 'system') {
      goToSystem(activeModule);
    }
  };

  const handleLoginSuccess = (user: AuthUser) => {
    setCurrentUser(user);
    setActiveModule(user.role === 'brecho' ? 'sell' : 'catalog');
    setStage('system');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setIsCartOpen(false);
    setIsFavoritesOpen(false);
    goToLanding(false);
  };

  // Favoritos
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

  // Filtros do Catálogo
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

  // Sacolinha (Reserva 15 min)
  const handleAddToCart = (product: Product) => {
    if (cartItemsIds.has(product.id)) return;
    const now = Date.now();
    const newItem: CartItem = {
      product,
      reservedAt: now,
      expiresAt: now + 15 * 60 * 1000,
    };
    setCartItems((prev) => [newItem, ...prev]);
    setIsCartOpen(true);
  };

  const handleRemoveFromCart = (productId: string) => {
    setCartItems((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handlePublishProduct = (newProduct: Product) => {
    setUserProducts((prev) => [newProduct, ...prev]);
  };

  const handleRemoveUserProduct = (productId: string) => {
    setUserProducts((prev) => prev.filter((p) => p.id !== productId));
  };

  // Filtragem do Catálogo
  const filteredProducts = useMemo(() => {
    return allProducts
      .filter((product) => {
        if (filters.category !== 'all' && product.categoryKey !== filters.category) {
          return false;
        }
        if (product.price < filters.minPrice || product.price > filters.maxPrice) {
          return false;
        }
        if (filters.size && product.size !== filters.size) {
          return false;
        }
        if (filters.condition && product.condition !== filters.condition) {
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
        if (filters.searchQuery.trim() !== '') {
          const query = filters.searchQuery.toLowerCase();
          const matchesName = product.name.toLowerCase().includes(query);
          const matchesDesc = product.description.toLowerCase().includes(query);
          const matchesBrand = product.brand.toLowerCase().includes(query);
          const matchesComp = product.composition.toLowerCase().includes(query);
          const matchesVibe = product.styleVibe ? product.styleVibe.toLowerCase().includes(query) : false;
          const matchesCond = product.condition.toLowerCase().includes(query);
          if (!matchesName && !matchesDesc && !matchesBrand && !matchesComp && !matchesVibe && !matchesCond) {
            return false;
          }
        }
        return true;
      })
      .sort((a, b) => {
        if (filters.sortBy === 'price-asc') return a.price - b.price;
        if (filters.sortBy === 'price-desc') return b.price - a.price;
        if (filters.sortBy === 'eco-water') return b.ecoImpact.waterSavedLiters - a.ecoImpact.waterSavedLiters;
        if (filters.sortBy === 'newest') return b.id.localeCompare(a.id);
        return 0;
      });
  }, [allProducts, filters]);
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

  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);
  const paginatedProducts = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredProducts.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredProducts, currentPage]);

  const currentCategoryLabel = useMemo(() => {
    const found = CATEGORIES_DATA.find((c) => c.key === filters.category);
    return found ? found.label : 'Todas as Peças';
  }, [filters.category]);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF6F0] text-[#261118]">
      
      {/* ETAPA 1 & ETAPA 2: Navbar Pública vs. ETAPA 3: Navbar Interna do Sistema */}
      {stage === 'system' && currentUser ? (
        <SystemHeader
          activeModule={activeModule}
          onSelectModule={(mod) => {
            setActiveModule(mod);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          user={currentUser}
          cartCount={cartItems.length}
          favoritesCount={favorites.size}
          onOpenFavorites={() => setIsFavoritesOpen(true)}
          onBackToLanding={() => goToLanding(false)}
          onLogout={handleLogout}
        />
      ) : (
        <Header
          activeTarget={landingNav}
          isAuthenticated={isAuthenticated}
          onNavigate={handleLandingNavigate}
        />
      )}

      {/* ETAPA 1: LANDING PAGE (APRESENTAÇÃO DO SISTEMA) */}
      {stage === 'landing' && (
        <main id="inicio" className="flex-1">
          <HeroBanner
            isAuthenticated={isAuthenticated}
            onEnterSystemClick={() => (isAuthenticated ? goToSystem() : goToLogin())}
            onExploreFeaturesClick={() => goToLanding(true)}
          />

          <ImpactometerBand />

          <SmartThriftFeatures />

          <SystemModulesPreview
            isAuthenticated={isAuthenticated}
            onGoToLogin={() => (isAuthenticated ? goToSystem() : goToLogin())}
          />
        </main>
      )}

      {/* ETAPA 2: PÁGINA DE LOGIN (ENTRAR) */}
      {stage === 'login' && (
        <LoginPage
          onLoginSuccess={handleLoginSuccess}
          onBackToLanding={() => goToLanding(false)}
        />
      )}

      {/* ETAPA 3: FUNCIONALIDADES DO SISTEMA (APÓS LOGIN) */}
      {stage === 'system' && currentUser && (
        <>
          {activeModule === 'catalog' && (
            <div id="catalogo" className="flex-1 flex flex-col">
              {/* Cabeçalho do Módulo Catálogo */}
              <section className="bg-[#421927] text-[#FAF6F0] py-8 px-4 sm:px-6 lg:px-8 border-b border-[#2D101A]">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-4">
                  <div>
                    <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-[#F8C3CD] font-bold mb-2">
                      <Sparkles className="w-3.5 h-3.5" />
                      Catálogo de Peças Únicas • {currentCategoryLabel}
                    </span>
                    <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#FAF6F0]">
                      Garimpo Curado ReVeste
                    </h1>
                    <p className="text-xs sm:text-sm text-[#FAF6F0]/80 font-medium mt-1 max-w-xl">
                      Filtre por categoria, preço, tamanho e conservação. Clique em + para reservar na Sacolinha por 15 minutos.
                    </p>
                  </div>

                  <div className="inline-flex items-center gap-2 bg-[#2D101A]/80 border border-[#F8C3CD]/30 px-4 py-2 rounded-full text-xs font-bold text-[#F8C3CD] self-start md:self-auto">
                    <span>{filteredProducts.length} peças únicas disponíveis</span>
                  </div>
                </div>
              </section>

              <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-16">
                <div className="flex flex-col lg:flex-row gap-8 lg:gap-10 items-start">
                  {/* Sidebar Desktop */}
                  <div className="hidden lg:block">
                    <FilterSidebar
                      filters={filters}
                      onFilterChange={handleFilterChange}
                      onResetFilters={handleResetFilters}
                      totalProductsCount={filteredProducts.length}
                    />
                  </div>

                  {/* Drawer Mobile de Filtros */}
                  {isMobileFilterOpen && (
                    <div className="fixed inset-0 z-50 flex lg:hidden">
                      <div
                        className="fixed inset-0 bg-[#261118]/50 backdrop-blur-sm transition-opacity"
                        onClick={() => setIsMobileFilterOpen(false)}
                      />
                      <div className="relative ml-auto w-full max-w-xs sm:max-w-sm bg-white h-full shadow-2xl flex flex-col justify-between z-10">
                        <div className="p-5 border-b border-[#2D101A] bg-[#421927] text-[#FAF6F0] flex justify-between items-center">
                          <div className="flex items-center gap-2">
                            <SlidersHorizontal className="w-5 h-5 text-[#F8C3CD]" />
                            <span className="font-serif text-xl font-bold text-[#FAF6F0]">Filtros do Brechó</span>
                          </div>
                          <button
                            onClick={() => setIsMobileFilterOpen(false)}
                            className="w-8 h-8 rounded-full bg-[#FAF6F0]/15 hover:bg-[#FAF6F0]/25 text-[#FAF6F0] flex items-center justify-center"
                            aria-label="Fechar filtros"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>

                        <div className="flex-1 overflow-y-auto p-5 bg-[#FAF6F0]/40">
                          <FilterSidebar
                            filters={filters}
                            onFilterChange={handleFilterChange}
                            onResetFilters={handleResetFilters}
                            totalProductsCount={filteredProducts.length}
                          />
                        </div>

                        <div className="p-4 border-t border-[#E8DFD6] bg-white sticky bottom-0">
                          <button
                            onClick={() => setIsMobileFilterOpen(false)}
                            className="w-full bg-[#F8C3CD] hover:bg-[#F4A6B5] text-[#33101C] font-bold py-3 rounded-full text-sm border border-[#F4A6B5]"
                          >
                            Ver {filteredProducts.length} peças encontradas
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Toolbar + Grid Paginado */}
                  <div className="flex-1 w-full">
                    <CatalogToolbar
                      totalCount={filteredProducts.length}
                      searchQuery={filters.searchQuery}
                      onSearchChange={(query) => handleFilterChange({ searchQuery: query })}
                      sortBy={filters.sortBy}
                      onSortChange={(sort) => handleFilterChange({ sortBy: sort })}
                      onToggleMobileFilter={() => setIsMobileFilterOpen(true)}
                    />

                    <ProductGrid
                      products={paginatedProducts}
                      cartItemsIds={cartItemsIds}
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

          {activeModule === 'fitting' && (
            <VirtualFittingPage
              products={allProducts}
              userMeasurements={userMeasurements}
              onUpdateMeasurements={setUserMeasurements}
              cartItemsIds={cartItemsIds}
              onAddToCart={handleAddToCart}
              onViewDetails={(prod) => setSelectedProduct(prod)}
              onExploreCatalog={() => setActiveModule('catalog')}
              onBackHome={() => goToLanding(false)}
            />
          )}

          {activeModule === 'bag' && (
            <BagPage
              items={cartItems}
              onRemoveItem={handleRemoveFromCart}
              onExploreCatalog={() => setActiveModule('catalog')}
              onCheckout={() => {
                alert(
                  'Checkout Seguro ReVeste (Custódia Escrow / PIX com Frete Consolidado) confirmado em modo demonstração!'
                );
              }}
            />
          )}

          {activeModule === 'sell' && (
            <SellPage
              onBackHome={() => goToLanding(false)}
              onExploreCatalog={() => setActiveModule('catalog')}
              userProducts={userProducts}
              onPublishProduct={handlePublishProduct}
              onRemoveUserProduct={handleRemoveUserProduct}
            />
          )}
        </>
      )}

      {/* Footer Bordô Profundo (#421927) */}
      <Footer
        isAuthenticated={isAuthenticated}
        onGoToLanding={() => goToLanding(false)}
        onGoToFeatures={() => goToLanding(true)}
        onGoToLoginOrSystem={() => (isAuthenticated ? goToSystem() : goToLogin())}
      />

      {/* Modais e Gavetas Auxiliares na Área de Funcionalidades */}
      {stage === 'system' && (
        <>
          <CartDrawer
            isOpen={isCartOpen}
            onClose={() => setIsCartOpen(false)}
            items={cartItems}
            onRemoveItem={handleRemoveFromCart}
            onCheckout={() => {
              setIsCartOpen(false);
              setActiveModule('bag');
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
