import React from 'react';
import {
  Clock,
  ShieldCheck,
  Ruler,
  ArrowRight,
  Droplets,
  Wind,
  Repeat,
  Sparkles,
} from 'lucide-react';

interface HeroBannerProps {
  onExploreClick?: () => void;
  onDesapegarClick?: () => void;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({
  onExploreClick,
  onDesapegarClick,
}) => {
  return (
    <section className="relative bg-[#421927] text-[#FAF6F0] pt-10 sm:pt-14 pb-12 sm:pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden border-b border-[#2D101A]">
      
      {/* Elementos Geométricos Editoriais de Fundo */}
      <div className="absolute top-1/2 right-6 lg:right-16 -translate-y-1/2 pointer-events-none opacity-15 hidden md:block">
        <svg width="340" height="340" viewBox="0 0 200 200" fill="none" stroke="currentColor" className="text-[#F8C3CD]">
          <circle cx="100" cy="100" r="90" strokeWidth="1.5" />
          <circle cx="100" cy="100" r="60" strokeWidth="1.5" strokeDasharray="6 6" />
          <path d="M100 0 L100 200 M0 100 L200 100 M29 29 L171 171 M29 171 L171 29" strokeWidth="1.5" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Topo do Hero: Tag Superior em Rosinha Claro, Título Editorial e CTAs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10">
          
          {/* Lado Esquerdo */}
          <div className="max-w-2xl">
            {/* Tag superior em rosinha claro */}
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest bg-[#F8C3CD]/15 text-[#F8C3CD] border border-[#F8C3CD]/35 px-3.5 py-1.5 rounded-full mb-5 font-bold">
              <Sparkles className="w-3.5 h-3.5 text-[#F8C3CD]" />
              <span>Curadoria Exclusiva • Moda Circular</span>
            </div>

            {/* Título Principal Editorial Serifado em Creme Baunilha */}
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.08] tracking-tight text-[#FAF6F0] mb-5">
              Garimpo Curado &amp; <br />
              <span className="italic font-serif text-[#FAF6F0] underline decoration-[#F8C3CD] decoration-wavy decoration-2 underline-offset-4">
                Moda Circular
              </span>
            </h1>

            {/* Subtítulo sobre SKU único e medidas reais em cm */}
            <p className="text-[#FAF6F0]/90 text-sm sm:text-base leading-relaxed font-medium max-w-xl">
              Cada peça é um achado exclusivo de{' '}
              <strong className="text-[#F8C3CD] font-extrabold bg-[#2D101A]/70 px-2 py-0.5 rounded border border-[#F8C3CD]/30">
                SKU único
              </strong>
              , higienizada com rigor e aferida com{' '}
              <strong className="text-[#F8C3CD] font-extrabold bg-[#2D101A]/70 px-2 py-0.5 rounded border border-[#F8C3CD]/30">
                medidas reais em cm
              </strong>{' '}
              para você acertar o caimento de primeira.
            </p>
          </div>

          {/* Lado Direito: Pílulas de Benefícios e CTAs */}
          <div className="lg:max-w-md flex flex-col justify-end gap-5">
            
            {/* 3 Pílulas de Benefícios */}
            <div className="flex flex-wrap items-center gap-2.5 text-xs font-semibold">
              <div className="flex items-center gap-1.5 bg-[#2D101A]/80 backdrop-blur-sm px-4 py-2 rounded-full border border-[#F8C3CD]/25 shadow-xs text-[#FAF6F0]">
                <Clock className="w-3.5 h-3.5 text-[#F8C3CD]" />
                <span className="font-bold">Reserva 15 min</span>
              </div>
              <div className="flex items-center gap-1.5 bg-[#2D101A]/80 backdrop-blur-sm px-4 py-2 rounded-full border border-[#F8C3CD]/25 shadow-xs text-[#FAF6F0]">
                <ShieldCheck className="w-3.5 h-3.5 text-[#F8C3CD]" />
                <span className="font-bold">Frete Consolidado 30 dias</span>
              </div>
              <div className="flex items-center gap-1.5 bg-[#2D101A]/80 backdrop-blur-sm px-4 py-2 rounded-full border border-[#F8C3CD]/25 shadow-xs text-[#FAF6F0]">
                <Ruler className="w-3.5 h-3.5 text-[#F8C3CD]" />
                <span className="font-bold">Provador Virtual</span>
              </div>
            </div>

            {/* CTAs: Primário Rosinha Claro + Secundário Outline Creme */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={onExploreClick}
                className="inline-flex items-center justify-center gap-2 bg-[#F8C3CD] hover:bg-[#F4A6B5] text-[#33101C] px-7 py-3.5 rounded-full font-bold text-sm sm:text-base transition-all duration-200 shadow-md hover:shadow-lg active:scale-95 group border border-[#F4A6B5]"
              >
                <span>Explorar Garimpos</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform text-[#33101C]" />
              </button>

              <button
                type="button"
                onClick={onDesapegarClick}
                className="inline-flex items-center justify-center gap-2 bg-transparent hover:bg-[#FAF6F0]/10 text-[#FAF6F0] border border-[#FAF6F0]/65 hover:border-[#FAF6F0] px-6 py-3.5 rounded-full font-bold text-sm sm:text-base transition-all duration-200 active:scale-95"
              >
                <span>Quero Desapegar</span>
              </button>
            </div>

          </div>

        </div>

        {/* Barra Integrada de Impactômetro Global ReVeste */}
        <div className="mt-4 pt-6 border-t border-[#FAF6F0]/15">
          <div className="bg-[#FAF6F0] text-[#261118] rounded-2xl sm:rounded-full p-4 sm:px-8 sm:py-3.5 border border-[#E8DFD6] shadow-soft flex flex-col md:flex-row items-center justify-between gap-4">
            
            {/* Header do Impactômetro */}
            <div className="flex items-center gap-2.5 text-xs font-bold text-[#421927] uppercase tracking-wider">
              <div className="w-2.5 h-2.5 rounded-full bg-[#2D4A3E] animate-pulse" />
              <span className="flex items-center gap-1.5 font-bold">
                <Sparkles className="w-4 h-4 text-[#421927]" />
                Impactômetro Global ReVeste
              </span>
            </div>

            {/* Três Contadores Reais */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-8 w-full md:w-auto text-center md:text-left">
              
              {/* Contador 1: Água */}
              <div className="flex items-center gap-3 justify-center md:justify-start">
                <div className="w-9 h-9 rounded-full bg-[#EAF0EC] flex items-center justify-center shadow-xs border border-[#2D4A3E]/20">
                  <Droplets className="w-4 h-4 text-[#2D4A3E]" />
                </div>
                <div>
                  <span className="block text-base sm:text-lg font-serif font-bold text-[#261118] leading-none">
                    1.240.500 L
                  </span>
                  <span className="text-xs text-[#6B555C] font-semibold">
                    de água poupados
                  </span>
                </div>
              </div>

              {/* Contador 2: CO2 */}
              <div className="flex items-center gap-3 justify-center md:justify-start">
                <div className="w-9 h-9 rounded-full bg-[#EAF0EC] flex items-center justify-center shadow-xs border border-[#2D4A3E]/20">
                  <Wind className="w-4 h-4 text-[#2D4A3E]" />
                </div>
                <div>
                  <span className="block text-base sm:text-lg font-serif font-bold text-[#261118] leading-none">
                    3.420 kg
                  </span>
                  <span className="text-xs text-[#6B555C] font-semibold">
                    de CO₂ evitados
                  </span>
                </div>
              </div>

              {/* Contador 3: Peças */}
              <div className="flex items-center gap-3 justify-center md:justify-start">
                <div className="w-9 h-9 rounded-full bg-[#FDF0F2] flex items-center justify-center shadow-xs border border-[#F8C3CD]">
                  <Repeat className="w-4 h-4 text-[#421927]" />
                </div>
                <div>
                  <span className="block text-base sm:text-lg font-serif font-bold text-[#261118] leading-none">
                    480 peças
                  </span>
                  <span className="text-xs text-[#6B555C] font-semibold">
                    recirculadas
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
