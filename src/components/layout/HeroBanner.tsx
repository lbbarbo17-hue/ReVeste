import React from 'react';
import { ArrowRight } from 'lucide-react';

interface HeroBannerProps {
  isAuthenticated?: boolean;
  onEnterSystemClick?: () => void;
  onExploreFeaturesClick?: () => void;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({
  isAuthenticated = false,
  onEnterSystemClick,
  onExploreFeaturesClick,
}) => {
  return (
    <section className="relative bg-[#421927] text-[#FAF6F0] pt-10 sm:pt-14 pb-12 sm:pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden border-b border-[#2D101A]">
      
      {/* Elementos Geométricos Editoriais de Fundo */}
      <div className="absolute -top-16 -right-16 pointer-events-none opacity-15 hidden md:block">
        <svg width="420" height="420" viewBox="0 0 200 200" fill="none" stroke="currentColor" className="text-[#F8C3CD]">
          <circle cx="100" cy="100" r="90" strokeWidth="1.2" />
          <circle cx="100" cy="100" r="62" strokeWidth="1.2" strokeDasharray="5 5" />
          <path d="M100 0 L100 200 M0 100 L200 100" strokeWidth="1" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Layout em 2 Colunas Assimétricas */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Coluna Esquerda (7 cols): Tag, Título Serifado, Resumo e CTAs */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Tag superior em rosinha claro */}
            <div className="inline-flex items-center gap-2 text-[11px] sm:text-xs uppercase tracking-[0.18em] bg-[#F8C3CD]/15 text-[#F8C3CD] border border-[#F8C3CD]/40 px-4 py-1.5 rounded-full font-bold">
              <span>✦ MODA CIRCULAR &amp; GARIMPO INTELIGENTE</span>
            </div>

            {/* Título serifado grande em creme #FAF6F0 */}
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.06] tracking-tight text-[#FAF6F0]">
              Vista histórias, <br />
              <span className="italic font-serif text-[#F8C3CD]">
                preserve o futuro.
              </span>
            </h1>

            {/* Resumo claro do que é o sistema */}
            <p className="text-[#FAF6F0]/90 text-sm sm:text-base lg:text-lg leading-relaxed font-medium max-w-xl">
              O <strong className="text-[#FAF6F0]">ReVeste</strong> é a plataforma de brechó digital para garimpo e venda de peças únicas (SKU 1 de 1) com{' '}
              <strong className="text-[#F8C3CD] font-bold">medidas reais em cm</strong>,{' '}
              <strong className="text-[#F8C3CD] font-bold">reserva segura de 15 min</strong>,{' '}
              <strong className="text-[#F8C3CD] font-bold">sacolinha de 30 dias</strong> e{' '}
              <strong className="text-[#F8C3CD] font-bold">custódia Escrow</strong>.
            </p>

            {/* Dois botões: Entrar no Sistema + Conhecer Funcionalidades */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <button
                type="button"
                onClick={onEnterSystemClick}
                className="inline-flex items-center justify-center gap-2.5 bg-[#F8C3CD] hover:bg-[#F4A6B5] text-[#33101C] px-7 py-3.5 rounded-full font-bold text-sm sm:text-base transition-all duration-200 shadow-md hover:shadow-lg active:scale-95 group border border-[#F4A6B5]"
              >
                <span>{isAuthenticated ? 'Acessar Sistema' : 'Entrar no Sistema'}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform text-[#33101C]" />
              </button>

              <button
                type="button"
                onClick={onExploreFeaturesClick}
                className="inline-flex items-center justify-center gap-2 bg-transparent hover:bg-[#FAF6F0]/10 text-[#FAF6F0] border border-[#FAF6F0]/70 hover:border-[#FAF6F0] px-7 py-3.5 rounded-full font-bold text-sm sm:text-base transition-all duration-200 active:scale-95"
              >
                <span>Conhecer Funcionalidades</span>
              </button>
            </div>

            {/* Linha final simples */}
            <p className="pt-2 text-xs sm:text-sm text-[#FAF6F0]/80 font-medium">
              Peças únicas • Medidas na fita • Compra protegida
            </p>

          </div>

          {/* Coluna Direita (5 cols): Card editorial limpo e sóbrio */}
          <div className="lg:col-span-5">
            <div className="bg-[#FAF6F0] text-[#261118] rounded-2xl border border-[#E8DFD6] p-7 sm:p-8 max-w-md lg:max-w-none mx-auto">
              <span className="block text-[11px] font-bold uppercase tracking-[0.18em] text-[#421927]/70 mb-3">
                CURADORIA REVESTE
              </span>

              <h2 className="font-serif text-2xl sm:text-[1.65rem] font-bold text-[#421927] leading-snug mb-3">
                Alfaiataria e garimpos conferidos na fita métrica.
              </h2>

              <p className="text-sm text-[#6B555C] leading-relaxed font-medium mb-6">
                Cada peça publicada traz tamanho real, estado de conservação e fotos da própria roupa, sem anúncios duplicados.
              </p>

              <div className="border-t border-[#E8DFD6] pt-5 grid grid-cols-2 gap-4">
                <div>
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-[#421927]/70">
                    Provador em cm
                  </span>
                  <span className="block text-sm font-semibold text-[#421927] mt-1">
                    Busto, cintura e quadril
                  </span>
                </div>
                <div className="border-l border-[#E8DFD6] pl-4">
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-[#421927]/70">
                    Sacolinha ativa
                  </span>
                  <span className="block text-sm font-semibold text-[#421927] mt-1">
                    Até 30 dias por brechó
                  </span>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
