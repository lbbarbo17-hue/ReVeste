import { useState, useMemo, useEffect } from 'react';
import { X, SlidersHorizontal, ChevronRight, ArrowLeft, Sparkles } from 'lucide-react';
import { Header, NavSection } from './components/layout/Header';
import { HeroBanner } from './components/layout/HeroBanner';
import { SmartThriftFeatures } from './components/home/SmartThriftFeatures';
import { FeaturedShowcase } from './components/home/FeaturedShowcase';
import { Footer } from './components/layout/Footer';
import { FilterSidebar } from './components/catalog/FilterSidebar';
import { CatalogToolbar } from './components/catalog/CatalogToolbar';
import { ProductGrid } from './components/catalog/ProductGrid';
import { CartDrawer } from './components/modals/CartDrawer';
import { FavoritesDrawer } from './components/modals/FavoritesDrawer';
import { AuthModal } from './components/modals/AuthModal';
import { VirtualFittingModal } from './components/modals/VirtualFittingModal';
import { ProductDetailModal } from './components/modals/ProductDetailModal';
import { MOCK_PRODUCTS, CATEGORIES_DATA } from './data/mockProducts';
import { Product, CartItem, FilterState } from './types/product';

const ITEMS_PER_PAGE = 6;

type ActiveView = 'home' | 'catalog';

function getInitialViewFromHash(): ActiveView {
  if (typeof window !== 'undefined') {
    const hash = window.location.hash.toLowerCase();
    if (hash === '#catalogo' || hash === '#categorias' || hash === '#achados') {
      return 'catalog';
    }
  }
  return 'home';
}

export default function App() {
  // Separação de Página Inicial (Home) vs. Catálogo
  const [activeView, setActiveView] = useState<ActiveView>(getInitialViewFromHash);
  const [activeNav, setActiveNav] = useState<NavSection>(() =>
    getInitialViewFromHash() === 'catalog' ? 'categories' : 'home'
  );

  // Estado dos Filtros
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

  // Paginação
  const [currentPage, setCurrentPage] = useState(1);

  // Mobile Filter Drawer
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  // Sincronização com hash do navegador (voltar/avançar)
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.toLowerCase();
      if (hash === '#catalogo' || hash === '#categorias' || hash === '#achados') {
        setActiveView('catalog');
        setActiveNav(hash === '#achados' ? 'finds' : 'categories');
      } else if (hash === '#inicio' || hash === '') {
        setActiveView('home');
        setActiveNav('home');
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Conjunto de IDs no carrinho para busca rápida O(1)
  const cartItemsIds = useMemo(() => {
    return new Set(cartItems.map((item) => item.product.id));
  }, [cartItems]);

  // Lista de produtos favoritados
  const favoriteProducts = useMemo(() => {
    return MOCK_PRODUCTS.filter((product) => favorites.has(product.id));
  }, [favorites]);

  // 4 Achados em Destaque para a Home Editorial
  const featuredProducts = useMemo(() => {
    const highlighted = MOCK_PRODUCTS.filter((p) => p.badge === 'Destaque');
    return (highlighted.length >= 4 ? highlighted : MOCK_PRODUCTS).slice(0, 4);
  }, []);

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

  // Navegação entre Início, Catálogo e Seções
  const goToCatalog = (nav: 'categories' | 'finds' = 'categories') => {
    setActiveView('catalog');
    setActiveNav(nav);
    if (window.location.hash !== '#catalogo') {
      window.history.pushState(null, '', '#catalogo');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goToHome = (scrollToId?: string, nav: NavSection = 'home') => {
    setActiveView('home');
    setActiveNav(nav);
    if (window.location.hash !== '#inicio') {
      window.history.pushState(null, '', '#inicio');
    }
    if (scrollToId) {
      setTimeout(() => {
        const el = document.getElementById(scrollToId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleHeaderNavigate = (section: NavSection) => {
    if (section === 'home') {
      goToHome(undefined, 'home');
    } else if (section === 'about') {
      goToHome('como-funciona', 'about');
    } else if (section === 'categories') {
      goToCatalog('categories');
    } else if (section === 'finds') {
      handleFilterChange({ sortBy: 'newest' });
      goToCatalog('finds');
    } else if (section === 'impact') {
      setActiveNav('impact');
      const impactEl = document.getElementById('impacto');
      if (impactEl) {
        impactEl.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  // Filtragem dos Produtos (Catálogo)
  const filteredProducts = useMemo(() => {
    return MOCK_PRODUCTS.filter((product) => {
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
    }).sort((a, b) => {
      if (filters.sortBy === 'price-asc') return a.price - b.price;
      if (filters.sortBy === 'price-desc') return b.price - a.price;
      if (filters.sortBy === 'eco-water') return b.ecoImpact.waterSavedLiters - a.ecoImpact.waterSavedLiters;
      if (filters.sortBy === 'newest') return b.id.localeCompare(a.id);
      return 0;
    });
  }, [filters]);

  // Paginação dos Produtos
  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);
  const paginatedProducts = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredProducts.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredProducts, currentPage]);

  // Nome da Categoria Atual
  const currentCategoryLabel = useMemo(() => {
    const found = CATEGORIES_DATA.find((c) => c.key === filters.category);
    return found ? found.label : 'Todas as Peças';
  }, [filters.category]);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF6F0] text-[#261118]">
      
      {/* 1. Navbar Fixa */}
      <Header
        cartCount={cartItems.length}
        onOpenCart={() => setIsCartOpen(true)}
        favoritesCount={favorites.size}
        onOpenFavorites={() => setIsFavoritesOpen(true)}
        onOpenAuth={() => {
          setAuthInitialTab('login');
          setIsAuthOpen(true);
        }}
        activeSection={activeNav}
        onNavigate={handleHeaderNavigate}
      />

      {activeView === 'home' ? (
        /* PÁGINA INICIAL (LANDING PAGE EDITORIAL) */
        <main id="inicio" className="flex-1">
          {/* Hero Banner + Impactômetro Global ReVeste */}
          <HeroBanner
            onExploreClick={() => goToCatalog('categories')}
            onDesapegarClick={() => {
              setAuthInitialTab('register');
              setIsAuthOpen(true);
            }}
          />

          {/* 3 cards "Como Funciona o ReVeste" */}
          <div id="como-funciona">
            <SmartThriftFeatures onExploreCatalog={() => goToCatalog('categories')} />
          </div>

          {/* Vitrine curta de apenas 4 "Achados em Destaque" */}
          <FeaturedShowcase
            products={featuredProducts}
            cartItemsIds={cartItemsIds}
            favoritesIds={favorites}
            onAddToCart={handleAddToCart}
            onToggleFavorite={handleToggleFavorite}
            onOpenFitting={(prod) => setFittingProduct(prod)}
            onViewDetails={(prod) => setSelectedProduct(prod)}
            onViewFullCatalog={() => goToCatalog('categories')}
          />
        </main>
      ) : (
        /* ABA / ROTA DE CATÁLOGO (SIDEBAR COMPLETA DE FILTROS + GRADE PAGINADA) */
        <div id="catalogo" className="flex-1 flex flex-col">
          {/* Cabeçalho Editorial Compacto do Catálogo */}
          <section className="bg-[#421927] text-[#FAF6F0] py-8 sm:py-10 px-4 sm:px-6 lg:px-8 border-b border-[#2D101A]">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-[#F8C3CD] mb-3 font-bold">
                  <button
                    type="button"
                    onClick={() => goToHome(undefined, 'home')}
                    className="hover:underline inline-flex items-center gap-1"
                  >
                    Início
                  </button>
                  <ChevronRight className="w-3.5 h-3.5" />
                  <span>Catálogo</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                  <span className="text-[#FAF6F0]">{currentCategoryLabel}</span>
                </div>

                <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#FAF6F0] tracking-tight">
                  Catálogo de Garimpos
                </h1>
                <p className="text-xs sm:text-sm text-[#FAF6F0]/80 font-medium mt-1.5 max-w-xl">
                  Filtre por categoria, faixa de preço, tamanho, conservação e estilo. Todas as peças têm SKU único e medidas aferidas em cm.
                </p>
              </div>

              <div className="flex items-center gap-3">
                <div className="hidden sm:inline-flex items-center gap-2 bg-[#2D101A]/80 border border-[#F8C3CD]/30 px-4 py-2 rounded-full text-xs font-bold text-[#F8C3CD]">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{filteredProducts.length} garimpos disponíveis</span>
                </div>
                <button
                  type="button"
                  onClick={() => goToHome(undefined, 'home')}
                  className="inline-flex items-center gap-1.5 bg-transparent hover:bg-[#FAF6F0]/10 text-[#FAF6F0] border border-[#FAF6F0]/40 px-4 py-2 rounded-full text-xs font-bold transition-colors"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Voltar ao Início</span>
                </button>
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

              {/* Drawer Mobile Deslizante de Filtros */}
              {isMobileFilterOpen && (
                <div className="fixed inset-0 z-50 flex lg:hidden">
                  {/* Backdrop escuro com blur */}
                  <div
                    className="fixed inset-0 bg-[#261118]/50 backdrop-blur-sm transition-opacity"
                    onClick={() => setIsMobileFilterOpen(false)}
                  />
                  {/* Painel lateral deslizante */}
                  <div className="relative ml-auto w-full max-w-xs sm:max-w-sm bg-white h-full shadow-2xl flex flex-col justify-between z-10 animate-in slide-in-from-right duration-300">
                    <div className="p-5 border-b border-[#2D101A] bg-[#421927] text-[#FAF6F0] flex justify-between items-center">
                      <div className="flex items-center gap-2">
                        <SlidersHorizontal className="w-5 h-5 text-[#F8C3CD]" />
                        <span className="font-serif text-xl font-bold text-[#FAF6F0]">Filtros do Brechó</span>
                      </div>
                      <button
                        onClick={() => setIsMobileFilterOpen(false)}
                        className="w-8 h-8 rounded-full bg-[#FAF6F0]/15 hover:bg-[#FAF6F0]/25 text-[#FAF6F0] flex items-center justify-center transition-colors shadow-xs"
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
                        className="w-full bg-[#F8C3CD] hover:bg-[#F4A6B5] text-[#33101C] font-bold py-3 rounded-full text-sm transition-colors shadow-xs border border-[#F4A6B5]"
                      >
                        Ver {filteredProducts.length} peças encontradas
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Área de Produtos: Toolbar com Autocomplete + Grid de Cards + Paginação */}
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

      {/* Footer Bordô Profundo */}
      <div id="impacto">
        <Footer
          onNavigateCatalog={() => goToCatalog('categories')}
          onNavigateAbout={() => goToHome('como-funciona', 'about')}
        />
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
      />

    </div>
  );
}
