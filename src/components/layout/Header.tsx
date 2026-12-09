import React from 'react';
import { ShoppingBag, User, Sparkles, Heart } from 'lucide-react';

export type PageRoute = 'home' | 'catalog' | 'fitting' | 'sell';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
  favoritesCount?: number;
  onOpenFavorites?: () => void;
  onOpenAuth?: () => void;
  activePage?: PageRoute;
  onNavigate?: (page: PageRoute) => void;
  sacolinhaDaysRemaining?: number;
}

const NAV_ITEMS: { key: PageRoute; label: string; href: string }[] = [
  { key: 'home', label: 'Início', href: '#inicio' },
  { key: 'catalog', label: 'Catálogo', href: '#catalogo' },
  { key: 'fitting', label: 'Provador Virtual', href: '#provador-virtual' },
  { key: 'sell', label: 'Quero Desapegar', href: '#quero-desapegar' },
];

export const Header: React.FC<HeaderProps> = ({
  cartCount,
  onOpenCart,
  favoritesCount = 0,
  onOpenFavorites,
  onOpenAuth,
  activePage = 'home',
  onNavigate,
  sacolinhaDaysRemaining = 22,
}) => {
  const handleNavClick = (e: React.MouseEvent, page: PageRoute) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate(page);
    }
  };

  return (
    <header className="w-full bg-[#4A1525] text-[#FAF7F5] border-b border-white/10 sticky top-0 z-40">
      <div className="w-full max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
        {/* Esquerda: Logo circular rosé + ReVeste + BRECHÓ CURADO */}
        <a
          href="#inicio"
          onClick={(e) => handleNavClick(e, 'home')}
          className="flex items-center gap-2.5 group flex-shrink-0"
        >
          <div className="w-8 h-8 rounded-full bg-[#F3D8DC] flex items-center justify-center text-[#4A1525] transition-transform group-hover:scale-105">
            <Sparkles className="w-4 h-4" />
          </div>
          <div className="leading-none">
            <span className="font-serif text-xl font-bold tracking-tight text-white block group-hover:text-[#F3D8DC] transition-colors">
              ReVeste
            </span>
            <span className="block text-[9px] uppercase tracking-[0.2em] text-[#E8B4BC]/90 mt-0.5 font-semibold">
              BRECHÓ CURADO
            </span>
          </div>
        </a>

        {/* Centro: Links limpos sem caixas/pílulas de fundo */}
        <nav
          aria-label="Navegação principal"
          className="hidden lg:flex items-center gap-7"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.key;
            return (
              <a
                key={item.key}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.key)}
                aria-current={isActive ? 'page' : undefined}
                className={`text-sm transition-colors duration-150 whitespace-nowrap ${
                  isActive
                    ? 'text-white font-medium'
                    : 'text-white/70 hover:text-white font-normal'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Direita: Favoritos, Entrar, Sacolinha e Badge de Frete Único */}
        <div className="flex items-center gap-3 flex-shrink-0">
          <button
            type="button"
            onClick={onOpenFavorites}
            title="Meus Favoritos"
            aria-label="Abrir favoritos"
            className="relative w-9 h-9 rounded-full flex items-center justify-center text-white/80 hover:text-white hover:bg-white/10 transition-colors"
          >
            <Heart
              className={`w-4 h-4 transition-colors ${
                favoritesCount > 0 ? 'text-[#F3D8DC] fill-[#F3D8DC]' : ''
              }`}
            />
            {favoritesCount > 0 && (
              <span className="absolute top-0.5 right-0.5 w-4 h-4 rounded-full bg-[#F3D8DC] text-[#4A1525] text-[9px] font-bold flex items-center justify-center border border-[#4A1525]">
                {favoritesCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenAuth}
            title="Entrar ou acessar perfil"
            className="flex items-center gap-1.5 px-2 py-1.5 text-xs sm:text-sm font-medium text-white/85 hover:text-white transition-colors"
          >
            <User className="w-4 h-4 text-[#F3D8DC]" />
            <span className="hidden sm:inline">Entrar</span>
          </button>

          <button
            onClick={onOpenCart}
            type="button"
            className="inline-flex items-center gap-2 bg-[#F3D8DC] hover:bg-[#E8B4BC] text-[#4A1525] px-4 py-1.5 rounded-full font-medium text-xs sm:text-sm transition-colors active:scale-95"
          >
            <ShoppingBag className="w-3.5 h-3.5 text-[#4A1525]" />
            <span className="hidden sm:inline">Sacolinha ({cartCount})</span>
            <span className="sm:hidden">({cartCount})</span>
          </button>

          {sacolinhaDaysRemaining > 0 && (
            <span
              title={`Sacolinha ativa: ${sacolinhaDaysRemaining} dias restantes de frete consolidado`}
              className="hidden xl:inline-flex items-center gap-1.5 bg-white/10 text-white/90 text-xs px-3 py-1 rounded-full whitespace-nowrap"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <span>{sacolinhaDaysRemaining}d frete único</span>
            </span>
          )}
        </div>
      </div>

      {/* Navegação mobile compacta */}
      <div className="lg:hidden border-t border-white/10 bg-[#360E1A]/80 px-3 py-1.5 flex items-center justify-center gap-3 overflow-x-auto">
        {NAV_ITEMS.map((item) => {
          const isActive = activePage === item.key;
          return (
            <button
              key={item.key}
              type="button"
              onClick={(e) => handleNavClick(e, item.key)}
              aria-current={isActive ? 'page' : undefined}
              className={`px-2 py-1 text-xs whitespace-nowrap transition-colors ${
                isActive ? 'text-white font-medium' : 'text-white/70 hover:text-white'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>
    </header>
  );
};
