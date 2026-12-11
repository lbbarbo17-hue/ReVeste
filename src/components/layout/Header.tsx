import React from 'react';
import { LogIn, ArrowRight } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

export type LandingNavTarget = 'landing' | 'features' | 'login' | 'system';

interface HeaderProps {
  activeTarget?: LandingNavTarget;
  isAuthenticated?: boolean;
  onNavigate?: (target: LandingNavTarget) => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTarget = 'landing',
  isAuthenticated = false,
  onNavigate,
}) => {
  const handleClick = (e: React.MouseEvent, target: LandingNavTarget) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate(target);
    }
  };

  const navLinkClass = (isActive: boolean) =>
    `px-4 py-1.5 text-sm rounded-full transition-all duration-200 whitespace-nowrap ${
      isActive
        ? 'bg-[#F8C3CD]/20 text-[#F8C3CD] font-bold border border-[#F8C3CD]/40 shadow-xs'
        : 'text-[#FAF6F0] font-semibold hover:bg-[#FAF6F0]/10 hover:text-[#F8C3CD] border border-transparent'
    }`;

  return (
    <header className="w-full bg-[#421927] text-[#FAF6F0] border-b border-[#2D101A] sticky top-0 z-40">
      <div className="w-full max-w-[92rem] mx-auto pl-4 pr-4 sm:pl-5 sm:pr-6 lg:pl-4 lg:pr-8 xl:pl-5 xl:pr-10 h-[4.5rem] flex items-center justify-between md:grid md:grid-cols-[1fr_auto_1fr] gap-4">
        {/* Esquerda: Logo oficial ReVeste */}
        <a
          href="#inicio"
          onClick={(e) => handleClick(e, 'landing')}
          className="group flex-shrink-0 justify-self-start"
        >
          <BrandLogo subtitle="Moda Circular Curada" />
        </a>

        {/* Links simples de navegação do fluxo: Início, Funcionalidades, Entrar */}
        <nav
          aria-label="Navegação da Landing Page"
          className="hidden md:flex items-center gap-1 bg-[#2D101A]/60 p-1.5 rounded-full border border-[#FAF6F0]/15 backdrop-blur-sm justify-self-center"
        >
          <a
            href="#inicio"
            onClick={(e) => handleClick(e, 'landing')}
            className={navLinkClass(activeTarget === 'landing')}
          >
            Início
          </a>
          <a
            href="#funcionalidades"
            onClick={(e) => handleClick(e, 'features')}
            className={navLinkClass(activeTarget === 'features')}
          >
            Funcionalidades
          </a>
          <a
            href="#entrar"
            onClick={(e) => handleClick(e, 'login')}
            className={navLinkClass(activeTarget === 'login')}
          >
            Entrar
          </a>
        </nav>

        {/* Botão destaque em Rosinha Claro: "Fazer Login" / "Acessar Sistema" */}
        <div className="flex items-center gap-2.5 flex-shrink-0 justify-self-end">
          {isAuthenticated ? (
            <button
              type="button"
              onClick={(e) => handleClick(e, 'system')}
              className="inline-flex items-center gap-2 bg-[#F8C3CD] hover:bg-[#F4A6B5] text-[#33101C] px-5 py-2.5 rounded-full font-bold text-xs sm:text-sm transition-all shadow-sm hover:shadow-md active:scale-95 border border-[#F4A6B5]"
            >
              <span>Acessar Sistema</span>
              <ArrowRight className="w-4 h-4 text-[#33101C]" />
            </button>
          ) : (
            <button
              type="button"
              onClick={(e) => handleClick(e, 'login')}
              className="inline-flex items-center gap-2 bg-[#F8C3CD] hover:bg-[#F4A6B5] text-[#33101C] px-5 py-2.5 rounded-full font-bold text-xs sm:text-sm transition-all shadow-sm hover:shadow-md active:scale-95 border border-[#F4A6B5]"
            >
              <LogIn className="w-4 h-4 text-[#33101C]" />
              <span>Fazer Login</span>
            </button>
          )}
        </div>

      </div>

      {/* Navegação mobile compacta */}
      <div className="md:hidden border-t border-[#FAF6F0]/10 bg-[#2D101A]/70 px-3 py-2 flex items-center justify-center gap-2">
        <button
          type="button"
          onClick={(e) => handleClick(e, 'landing')}
          className={`px-3 py-1.5 rounded-full text-xs transition-colors ${
            activeTarget === 'landing'
              ? 'bg-[#F8C3CD]/20 text-[#F8C3CD] font-bold border border-[#F8C3CD]/40'
              : 'text-[#FAF6F0]/85 font-semibold'
          }`}
        >
          Início
        </button>
        <button
          type="button"
          onClick={(e) => handleClick(e, 'features')}
          className={`px-3 py-1.5 rounded-full text-xs transition-colors ${
            activeTarget === 'features'
              ? 'bg-[#F8C3CD]/20 text-[#F8C3CD] font-bold border border-[#F8C3CD]/40'
              : 'text-[#FAF6F0]/85 font-semibold'
          }`}
        >
          Funcionalidades
        </button>
        <button
          type="button"
          onClick={(e) => handleClick(e, 'login')}
          className={`px-3 py-1.5 rounded-full text-xs transition-colors ${
            activeTarget === 'login'
              ? 'bg-[#F8C3CD]/20 text-[#F8C3CD] font-bold border border-[#F8C3CD]/40'
              : 'text-[#FAF6F0]/85 font-semibold'
          }`}
        >
          Entrar
        </button>
      </div>
    </header>
  );
};
