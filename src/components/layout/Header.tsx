import React from 'react';
import { ShoppingBag, User, Sparkles, Heart } from 'lucide-react';

export type NavSection = 'home' | 'about' | 'categories' | 'finds' | 'impact';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
  favoritesCount?: number;
  onOpenFavorites?: () => void;
  onOpenAuth?: () => void;
  activeSection?: NavSection;
  onNavigate?: (section: NavSection) => void;
}

export const Header: React.FC<HeaderProps> = ({
  cartCount,
  onOpenCart,
  favoritesCount = 0,
  onOpenFavorites,
  onOpenAuth,
  activeSection = 'home',
  onNavigate,
}) => {
  const handleNavClick = (e: React.MouseEvent, section: NavSection) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate(section);
    }
  };

  const navLinkClass = (isActive: boolean) =>
    `px-4 py-2 text-sm rounded-full transition-all duration-200 flex items-center gap-1.5 ${
      isActive
        ? 'bg-[#F8C3CD]/20 text-[#F8C3CD] font-bold border border-[#F8C3CD]/40 shadow-xs'
        : 'text-[#FAF6F0] font-semibold hover:bg-[#FAF6F0]/10 hover:text-[#F8C3CD] border border-transparent'
    }`;

  return (
    <header className="w-full bg-[#421927] text-[#FAF6F0] border-b border-[#2D101A] sticky top-0 z-40 backdrop-blur-md bg-opacity-95 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        
        {/* Logo ReVeste à esquerda */}
        <a
          href="#inicio"
          onClick={(e) => handleNavClick(e, 'home')}
          className="flex items-center gap-3 group"
        >
          <div className="w-10 h-10 rounded-full bg-[#F8C3CD] flex items-center justify-center text-[#33101C] shadow-sm group-hover:bg-[#F4A6B5] transition-colors">
            <Sparkles className="w-5 h-5 text-[#33101C]" />
          </div>
          <div>
            <span className="font-serif text-2xl font-bold tracking-tight text-[#FAF6F0] block group-hover:text-[#F8C3CD] transition-colors">
              ReVeste
            </span>
            <span className="block text-[10px] uppercase tracking-widest text-[#F8C3CD] -mt-1 font-bold">
              Brechó Digital Curado
            </span>
          </div>
        </a>

        {/* Menu central em pílula translúcida */}
        <nav
          aria-label="Navegação principal"
          className="hidden lg:flex items-center gap-1 bg-[#2D101A]/60 p-1.5 rounded-full border border-[#FAF6F0]/15 backdrop-blur-sm"
        >
          <a
            href="#inicio"
            onClick={(e) => handleNavClick(e, 'home')}
            className={navLinkClass(activeSection === 'home')}
          >
            Início
          </a>
          <a
            href="#como-funciona"
            onClick={(e) => handleNavClick(e, 'about')}
            className={navLinkClass(activeSection === 'about')}
          >
            Sobre
          </a>
          <a
            href="#catalogo"
            onClick={(e) => handleNavClick(e, 'categories')}
            className={navLinkClass(activeSection === 'categories')}
          >
            <span className="w-2 h-2 rounded-full bg-[#F8C3CD]" />
            Categorias
          </a>
          <a
            href="#catalogo"
            onClick={(e) => handleNavClick(e, 'finds')}
            className={navLinkClass(activeSection === 'finds')}
          >
            Achados
          </a>
          <a
            href="#impacto"
            onClick={(e) => handleNavClick(e, 'impact')}
            className={navLinkClass(activeSection === 'impact')}
          >
            Economia Circular
          </a>
        </nav>

        {/* Ações à direita: Favoritos, Perfil/Entrar e botão Sacolinha em Rosinha Claro */}
        <div className="flex items-center gap-2 sm:gap-3">
          
          {/* Favoritos com contador */}
          <button
            type="button"
            onClick={onOpenFavorites}
            title="Meus Favoritos"
            aria-label="Abrir favoritos"
            className="relative w-10 h-10 rounded-full flex items-center justify-center text-[#FAF6F0] bg-[#FAF6F0]/10 hover:bg-[#FAF6F0]/20 border border-[#FAF6F0]/20 transition-colors shadow-xs"
          >
            <Heart
              className={`w-5 h-5 transition-colors ${
                favoritesCount > 0 ? 'text-[#F8C3CD] fill-[#F8C3CD]' : 'text-[#FAF6F0]'
              }`}
            />
            {favoritesCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[#F8C3CD] text-[#33101C] text-[10px] font-extrabold flex items-center justify-center shadow-xs border border-[#421927]">
                {favoritesCount}
              </span>
            )}
          </button>

          {/* Perfil / Entrar */}
          <button
            type="button"
            onClick={onOpenAuth}
            title="Perfil do Garimpador / Entrar"
            className="flex items-center gap-1.5 h-10 px-3 sm:px-4 rounded-full text-[#FAF6F0] bg-[#FAF6F0]/10 hover:bg-[#FAF6F0]/20 border border-[#FAF6F0]/20 text-xs sm:text-sm font-bold transition-all shadow-xs"
          >
            <User className="w-4 h-4 text-[#F8C3CD]" />
            <span className="hidden sm:inline">Perfil / Entrar</span>
          </button>

          {/* Botão Rosinha Claro da Sacolinha */}
          <button
            onClick={onOpenCart}
            type="button"
            className="relative flex items-center gap-2 bg-[#F8C3CD] hover:bg-[#F4A6B5] text-[#33101C] px-3.5 sm:px-4 py-2.5 rounded-full font-bold text-xs sm:text-sm transition-all duration-200 shadow-sm hover:shadow-md active:scale-95 border border-[#F4A6B5]"
          >
            <ShoppingBag className="w-4 h-4 text-[#33101C]" />
            <span className="hidden sm:inline">Sacolinha ({cartCount})</span>
            <span className="sm:hidden font-extrabold">({cartCount})</span>
          </button>

        </div>

      </div>

      {/* Navegação mobile compacta */}
      <div className="lg:hidden border-t border-[#FAF6F0]/10 bg-[#2D101A]/70 px-4 py-2 flex items-center justify-center gap-2 overflow-x-auto">
        <button
          type="button"
          onClick={(e) => handleNavClick(e, 'home')}
          className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-colors ${
            activeSection === 'home' || activeSection === 'about'
              ? 'bg-[#F8C3CD]/20 text-[#F8C3CD] border border-[#F8C3CD]/40'
              : 'text-[#FAF6F0]/85 hover:text-[#F8C3CD]'
          }`}
        >
          Início
        </button>
        <button
          type="button"
          onClick={(e) => handleNavClick(e, 'categories')}
          className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-colors ${
            activeSection === 'categories' || activeSection === 'finds'
              ? 'bg-[#F8C3CD]/20 text-[#F8C3CD] border border-[#F8C3CD]/40'
              : 'text-[#FAF6F0]/85 hover:text-[#F8C3CD]'
          }`}
        >
          Catálogo
        </button>
        <button
          type="button"
          onClick={(e) => handleNavClick(e, 'about')}
          className="px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap text-[#FAF6F0]/85 hover:text-[#F8C3CD] transition-colors"
        >
          Como Funciona
        </button>
        <button
          type="button"
          onClick={(e) => handleNavClick(e, 'impact')}
          className="px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap text-[#FAF6F0]/85 hover:text-[#F8C3CD] transition-colors"
        >
          Impacto
        </button>
      </div>
    </header>
  );
};
