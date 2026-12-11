import React from 'react';
import {
  ShoppingBag,
  Heart,
  LogOut,
  UserCheck,
} from 'lucide-react';
import { AuthUser } from '../pages/LoginPage';
import { BrandLogo } from './BrandLogo';

export type SystemModule = 'catalog' | 'fitting' | 'bag' | 'sell';

interface SystemHeaderProps {
  activeModule: SystemModule;
  onSelectModule: (module: SystemModule) => void;
  user: AuthUser;
  cartCount: number;
  onOpenCart?: () => void;
  favoritesCount: number;
  onOpenFavorites: () => void;
  onBackToLanding: () => void;
  onLogout: () => void;
}

export const SystemHeader: React.FC<SystemHeaderProps> = ({
  activeModule,
  onSelectModule,
  user,
  cartCount,
  onOpenCart,
  favoritesCount,
  onOpenFavorites,
  onBackToLanding,
  onLogout,
}) => {
  const navItems: {
    key: 'landing' | 'catalog' | 'fitting' | 'sell';
    label: string;
    isActive: boolean;
    onClick: () => void;
  }[] = [
    {
      key: 'landing',
      label: 'Início',
      isActive: false,
      onClick: onBackToLanding,
    },
    {
      key: 'catalog',
      label: 'Catálogo',
      isActive: activeModule === 'catalog',
      onClick: () => onSelectModule('catalog'),
    },
    {
      key: 'fitting',
      label: 'Provador Virtual',
      isActive: activeModule === 'fitting',
      onClick: () => onSelectModule('fitting'),
    },
    {
      key: 'sell',
      label: 'Quero Desapegar',
      isActive: activeModule === 'sell',
      onClick: () => onSelectModule('sell'),
    },
  ];

  return (
    <header className="w-full bg-[#421927] text-[#FAF6F0] border-b border-[#2D101A] sticky top-0 z-40 shadow-sm">
      {/* Barra superior discreta de conta */}
      <div className="bg-[#2D101A] border-b border-[#FAF6F0]/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 h-9 flex items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 min-w-0">
            <UserCheck className="w-3.5 h-3.5 text-[#F8C3CD] flex-shrink-0" />
            <span className="text-[#FAF6F0]/80 truncate">
              Olá, <strong className="text-[#FAF6F0] font-semibold">{user.name}</strong>
            </span>
            <span className="bg-[#F8C3CD]/20 text-[#F8C3CD] border border-[#F8C3CD]/35 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider flex-shrink-0">
              {user.role === 'brecho' ? 'Brechó' : 'Garimpeiro'}
            </span>
          </div>

          <button
            type="button"
            onClick={onLogout}
            className="inline-flex items-center gap-1.5 text-[#F8C3CD] hover:text-[#F4A6B5] font-bold transition-colors flex-shrink-0"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sair</span>
          </button>
        </div>
      </div>

      {/* Navbar Principal */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 h-20 flex items-center justify-between gap-6">
        {/* Logo ReVeste */}
        <button
          type="button"
          onClick={() => onSelectModule('catalog')}
          className="group flex-shrink-0 text-left"
        >
          <div className="w-10 h-10 rounded-full bg-[#F8C3CD] flex items-center justify-center text-[#33101C] shadow-sm group-hover:bg-[#F4A6B5] transition-colors">
            <Sparkles className="w-5 h-5 text-[#33101C]" />
          </div>
          <div>
            <span className="font-serif text-2xl font-bold tracking-tight text-[#FAF6F0] block leading-none">
              ReVeste
            </span>
            <span className="block text-[11px] uppercase font-bold tracking-wider text-[#F8C3CD] mt-1">
              MODA CIRCULAR &amp; DESAPEGO
            </span>
          </div>
        </button>

        {/* Menu Central Limpo (mesma fonte e peso do Provador Virtual) */}
        <nav
          aria-label="Navegação Principal"
          className="hidden lg:flex items-center gap-7"
        >
          {navItems.map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={item.onClick}
              aria-current={item.isActive ? 'page' : undefined}
              className={`relative py-2 text-xs sm:text-sm transition-colors whitespace-nowrap ${
                item.isActive
                  ? 'text-[#FAF6F0] font-bold'
                  : 'text-[#FAF6F0]/80 hover:text-[#F8C3CD] font-semibold'
              }`}
            >
              <span>{item.label}</span>
              {item.isActive && (
                <span className="absolute left-0 right-0 -bottom-0.5 mx-auto w-6 h-[2.5px] rounded-full bg-[#F8C3CD]" />
              )}
            </button>
          ))}
        </nav>

        {/* Direita: Favoritos e Sacolinha */}
        <div className="flex items-center gap-3 flex-shrink-0">
          <button
            type="button"
            onClick={onOpenFavorites}
            title="Meus Favoritos"
            aria-label="Abrir favoritos"
            className="relative w-10 h-10 rounded-full flex items-center justify-center text-[#FAF6F0] bg-[#FAF6F0]/10 hover:bg-[#FAF6F0]/20 border border-[#FAF6F0]/20 transition-colors"
          >
            <Heart
              className={`w-5 h-5 ${
                favoritesCount > 0 ? 'text-[#F8C3CD] fill-[#F8C3CD]' : 'text-[#FAF6F0]'
              }`}
            />
            {favoritesCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[#F8C3CD] text-[#33101C] text-[10px] font-extrabold flex items-center justify-center border border-[#421927]">
                {favoritesCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => (onOpenCart ? onOpenCart() : onSelectModule('bag'))}
            className="relative flex items-center gap-2 bg-[#F8C3CD] hover:bg-[#F4A6B5] text-[#33101C] px-4 py-2.5 rounded-full font-bold text-xs sm:text-sm transition-all shadow-sm active:scale-95 border border-[#F4A6B5]"
          >
            <ShoppingBag className="w-4 h-4 text-[#33101C]" />
            <span className="hidden sm:inline">Sacolinha ({cartCount})</span>
            <span className="sm:hidden">({cartCount})</span>
          </button>
        </div>
      </div>

      {/* Navegação mobile compacta */}
      <div className="lg:hidden border-t border-[#FAF6F0]/10 bg-[#2D101A]/80 px-4 py-2 flex items-center justify-center gap-4 overflow-x-auto">
        {navItems.map((item) => (
          <button
            key={item.key}
            type="button"
            onClick={item.onClick}
            className={`relative py-1 text-xs whitespace-nowrap transition-colors ${
              item.isActive
                ? 'text-[#FAF6F0] font-bold'
                : 'text-[#FAF6F0]/75 hover:text-[#F8C3CD] font-semibold'
            }`}
          >
            {item.label}
            {item.isActive && (
              <span className="block mx-auto mt-0.5 w-5 h-[2px] rounded-full bg-[#F8C3CD]" />
            )}
          </button>
        ))}
      </div>
    </header>
  );
};
