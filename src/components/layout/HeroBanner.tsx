import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';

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
    <section className="relative bg-[#421927] text-[#FAF6F0] pt-10 sm:pt-14 pb-20 sm:pb-24 px-4 sm:px-6 lg:px-8 overflow-hidden border-b border-[#2D101A]">
      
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

            {/* Micro-rodapé editorial discreto */}
            <div className="flex flex-wrap items-center gap-4 pt-2 text-xs text-[#FAF6F0]/75 font-semibold">
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#F8C3CD]" />
                Curadoria 100% higienizada
              </span>
              <span>•</span>
              <span>SKU único 1 de 1</span>
              <span>•</span>
              <span>Custódia Escrow segura</span>
            </div>

          </div>

          {/* Coluna Direita (5 cols): 2 Fotos Editoriais Vintage + 3 Micro-cards Flutuantes Translúcidos */}
          <div className="lg:col-span-5 relative py-4">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Grid assimétrico das 2 fotos editoriais */}
              <div className="grid grid-cols-2 gap-4 items-center">
                <div className="relative rounded-3xl overflow-hidden border-2 border-[#F8C3CD]/35 shadow-modal aspect-[3/4] bg-[#2D101A]">
                  <img
                    src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80"
                    alt="Curadoria de moda vintage ReVeste"
                    className="w-full h-full object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2D101A]/60 via-transparent to-transparent" />
                  <span className="absolute bottom-3 left-3 bg-[#F8C3CD] text-[#33101C] text-[10px] font-extrabold px-2.5 py-1 rounded-full shadow-xs">
                    Peça Única • 90s
                  </span>
                </div>

                <div className="relative rounded-3xl overflow-hidden border-2 border-[#FAF6F0]/25 shadow-modal aspect-[3/4] translate-y-6 bg-[#2D101A]">
                  <img
                    src="https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=800&q=80"
                    alt="Trench coat vintage em alfaiataria clássica"
                    className="w-full h-full object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2D101A]/60 via-transparent to-transparent" />
                  <span className="absolute bottom-3 left-3 bg-[#FAF6F0] text-[#421927] text-[10px] font-extrabold px-2.5 py-1 rounded-full shadow-xs">
                    Alfaiataria Vintage
                  </span>
                </div>
              </div>

              {/* Micro-card Flutuante 1 */}
              <div className="absolute -top-2 left-2 sm:-left-4 bg-[#2D101A]/85 backdrop-blur-md text-[#FAF6F0] border border-[#F8C3CD]/40 px-3.5 py-2 rounded-2xl shadow-lg text-xs font-bold flex items-center gap-2 z-20">
                <span>⏱️ Reserva segura: 14:59</span>
              </div>

              {/* Micro-card Flutuante 2 */}
              <div className="absolute top-1/2 -right-2 sm:-right-5 -translate-y-1/2 bg-[#FAF6F0]/90 backdrop-blur-md text-[#261118] border border-[#E8DFD6] px-3.5 py-2.5 rounded-2xl shadow-lg text-xs font-bold flex items-center gap-2 z-20 max-w-[230px]">
                <span>📏 98% Caimento Ideal (Fit Finder)</span>
              </div>

              {/* Micro-card Flutuante 3 */}
              <div className="absolute -bottom-3 left-6 sm:left-8 bg-[#2D4A3E]/90 backdrop-blur-md text-[#FAF6F0] border border-[#EAF0EC]/30 px-3.5 py-2 rounded-2xl shadow-lg text-xs font-bold flex items-center gap-2 z-20">
                <span>💧 Poupa 7.500L de água</span>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
