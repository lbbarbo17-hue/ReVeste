import React from 'react';
import { Droplets, Wind, Repeat, Sparkles } from 'lucide-react';

export const ImpactometerBand: React.FC = () => {
  return (
    <section
      aria-label="Impactômetro Global ReVeste"
      className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-20"
    >
      <div className="bg-white rounded-3xl border border-[#E8DFD6] shadow-card p-6 sm:p-8">
        
        {/* Cabeçalho discreto da faixa */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-5 mb-6 border-b border-[#E8DFD6]">
          <div className="flex items-center gap-2.5 text-xs font-bold text-[#421927] uppercase tracking-widest">
            <span className="w-2.5 h-2.5 rounded-full bg-[#2D4A3E] animate-pulse" />
            <Sparkles className="w-4 h-4 text-[#421927]" />
            <span>Impactômetro Global ReVeste</span>
          </div>
          <span className="text-xs text-[#6B555C] font-semibold">
            Impacto real acumulado pela moda circular na plataforma
          </span>
        </div>

        {/* 3 Métricas em Destaque */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          
          {/* Métrica 1: Água */}
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#EAF0EC] border border-[#2D4A3E]/20 flex items-center justify-center flex-shrink-0">
              <Droplets className="w-6 h-6 text-[#2D4A3E]" />
            </div>
            <div>
              <span className="block font-serif text-2xl sm:text-3xl font-bold text-[#421927] leading-none">
                1.240.500 L
              </span>
              <span className="block text-xs sm:text-sm text-[#6B555C] italic font-medium mt-1">
                de água preservados pela comunidade
              </span>
            </div>
          </div>

          {/* Métrica 2: CO2 */}
          <div className="flex items-center gap-4 md:border-l md:border-[#E8DFD6] md:pl-8">
            <div className="w-12 h-12 rounded-2xl bg-[#EAF0EC] border border-[#2D4A3E]/20 flex items-center justify-center flex-shrink-0">
              <Wind className="w-6 h-6 text-[#2D4A3E]" />
            </div>
            <div>
              <span className="block font-serif text-2xl sm:text-3xl font-bold text-[#421927] leading-none">
                3.420 kg
              </span>
              <span className="block text-xs sm:text-sm text-[#6B555C] italic font-medium mt-1">
                de CO₂ evitados na atmosfera
              </span>
            </div>
          </div>

          {/* Métrica 3: Peças Únicas */}
          <div className="flex items-center gap-4 md:border-l md:border-[#E8DFD6] md:pl-8">
            <div className="w-12 h-12 rounded-2xl bg-[#FDF0F2] border border-[#F8C3CD] flex items-center justify-center flex-shrink-0">
              <Repeat className="w-6 h-6 text-[#421927]" />
            </div>
            <div>
              <span className="block font-serif text-2xl sm:text-3xl font-bold text-[#421927] leading-none">
                480 peças
              </span>
              <span className="block text-xs sm:text-sm text-[#6B555C] italic font-medium mt-1">
                únicas recirculadas (SKU 1 de 1)
              </span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
