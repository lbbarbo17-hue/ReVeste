import React from 'react';
import {
  Sparkles,
  ShoppingBag,
  Heart,
  LogOut,
  Home,
  UserCheck,
} from 'lucide-react';
import { AuthUser } from '../pages/LoginPage';

export type SystemModule = 'catalog' | 'fitting' | 'bag' | 'sell';

interface SystemHeaderProps {
  activeModule: SystemModule;
  onSelectModule: (module: SystemModule) => void;
  user: AuthUser;
  cartCount: number;
  favoritesCount: number;
  onOpenFavorites: () => void;
  onBackToLanding: () => void;
  onLogout: () => void;
}

const MODULES: { key: SystemModule; label: string }[] = [
  { key: 'catalog', label: 'Catálogo' },
  { key: 'fitting', label: 'Provador Virtual' },
  { key: 'bag', label: 'Sacolinha (30 Dias)' },
  { key: 'sell', label: 'Desapegar / Gestão' },
];

export const SystemHeader: React.FC<SystemHeaderProps> = ({
  activeModule,
  onSelectModule,
  user,
  cartCount,
  favoritesCount,
  onOpenFavorites,
  onBackToLanding,
  onLogout,
}) => {
  return (
    <header className="w-full bg-[#421927] text-[#FAF6F0] border-b border-[#2D101A] sticky top-0 z-40 shadow-sm">
      {/* Barra superior discreta: indicador de usuário logado + Voltar para Landing Page + Sair */}
      <div className="bg-[#2D101A] border-b border-[#FAF6F0]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-10 flex items-center justify-between gap-3 text-[11px]">
          <div className="flex items-center gap-2 min-w-0">
            <UserCheck className="w-3.5 h-3.5 text-[#F8C3CD] flex-shrink-0" />
            <span className="text-[#FAF6F0]/80 truncate">
              Logado como <strong className="text-[#FAF6F0]">{user.name}</strong>{' '}
              <span className="hidden sm:inline text-[#FAF6F0]/60">({user.email})</span>
            </span>
            <span className="bg-[#F8C3CD]/20 text-[#F8C3CD] border border-[#F8C3CD]/35 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider flex-shrink-0">
              {user.role === 'brecho' ? 'Brechó' : 'Garimpeiro'}
            </span>
          </div>

          <div className="flex items-center gap-3 flex-shrink-0">
            <button
              type="button"
              onClick={onBackToLanding}
              className="inline-flex items-center gap-1 text-[#FAF6F0]/85 hover:text-[#F8C3CD] font-semibold transition-colors"
            >
              <Home className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Voltar para Landing Page</span>
              <span className="sm:hidden">Início</span>
            </button>
            <span className="text-[#FAF6F0]/25">|</span>
            <button
              type="button"
              onClick={onLogout}
              className="inline-flex items-center gap-1 text-[#F8C3CD] hover:text-[#F4A6B5] font-bold transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sair</span>
            </button>
          </div>
        </div>
      </div>

      {/* Navbar Principal do Sistema */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 py-3.5 flex items-center justify-between gap-4">
        
        {/* Logo */}
        <button
          type="button"
          onClick={() => onSelectModule('catalog')}
          className="flex items-center gap-3 group flex-shrink-0 text-left"
        >
          <div className="w-9 h-9 rounded-full bg-[#F8C3CD] flex items-center justify-center text-[#33101C] shadow-sm group-hover:bg-[#F4A6B5] transition-colors">
            <Sparkles className="w-4 h-4 text-[#33101C]" />
          </div>
          <div>
            <span className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-[#FAF6F0] block leading-none">
              ReVeste
            </span>
            <span className="block text-[9px] uppercase tracking-widest text-[#F8C3CD] mt-0.5 font-bold">
              Área do Sistema
            </span>
          </div>
        </button>

        {/* Navegação Interna entre os 4 Módulos */}
        <nav
          aria-label="Módulos do Sistema"
          className="hidden lg:flex items-center gap-1 bg-[#2D101A]/60 p-1.5 rounded-full border border-[#FAF6F0]/15"
        >
          {MODULES.map((mod) => {
            const isActive = activeModule === mod.key;
            return (
              <button
                key={mod.key}
                type="button"
                onClick={() => onSelectModule(mod.key)}
                aria-current={isActive ? 'page' : undefined}
                className={`px-4 py-2 text-xs sm:text-sm rounded-full transition-all whitespace-nowrap flex items-center gap-1.5 ${
                  isActive
                    ? 'bg-[#F8C3CD]/20 text-[#F8C3CD] font-bold border border-[#F8C3CD]/40 shadow-xs'
                    : 'text-[#FAF6F0] font-semibold hover:bg-[#FAF6F0]/10 hover:text-[#F8C3CD] border border-transparent'
                }`}
              >
                <span>{mod.label}</span>
                {mod.key === 'bag' && cartCount > 0 && (
                  <span className="bg-[#F8C3CD] text-[#33101C] text-[10px] font-extrabold px-1.5 py-0.5 rounded-full leading-none">
                    {cartCount}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Ações Rápidas: Favoritos e Atalho Sacolinha */}
        <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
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
            onClick={() => onSelectModule('bag')}
            className="relative flex items-center gap-2 bg-[#F8C3CD] hover:bg-[#F4A6B5] text-[#33101C] px-3.5 sm:px-4 py-2.5 rounded-full font-bold text-xs sm:text-sm transition-all shadow-sm active:scale-95 border border-[#F4A6B5]"
          >
            <ShoppingBag className="w-4 h-4 text-[#33101C]" />
            <span className="hidden sm:inline">Sacolinha ({cartCount})</span>
            <span className="sm:hidden font-extrabold">({cartCount})</span>
          </button>
        </div>

      </div>

      {/* Navegação Mobile dos Módulos */}
      <div className="lg:hidden border-t border-[#FAF6F0]/10 bg-[#2D101A]/60 px-3 py-2 flex items-center justify-center gap-1.5 overflow-x-auto">
        {MODULES.map((mod) => {
          const isActive = activeModule === mod.key;
          return (
            <button
              key={mod.key}
              type="button"
              onClick={() => onSelectModule(mod.key)}
              className={`px-3 py-1.5 rounded-full text-xs whitespace-nowrap transition-colors ${
                isActive
                  ? 'bg-[#F8C3CD]/20 text-[#F8C3CD] font-bold border border-[#F8C3CD]/40'
                  : 'text-[#FAF6F0]/85 font-semibold'
              }`}
            >
              {mod.label}
              {mod.key === 'bag' ? ` (${cartCount})` : ''}
            </button>
          );
        })}
      </div>
    </header>
  );
};
