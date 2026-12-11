import React from 'react';
import { Ruler, Award, Droplets, Wind, Share2, Sparkles, ArrowRight } from 'lucide-react';

interface VirtualFittingAndEcoSectionProps {
  onConfigureMeasurements?: () => void;
}

export const VirtualFittingAndEcoSection: React.FC<VirtualFittingAndEcoSectionProps> = ({
  onConfigureMeasurements,
}) => {
  return (
    <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
      
      {/* Cabeçalho da Seção */}
      <div className="text-center max-w-2xl mx-auto mb-10">
        <span className="inline-block text-[11px] font-bold uppercase tracking-[0.2em] text-[#33101C] bg-[#FDF0F2] border border-[#F8C3CD] px-4 py-1.5 rounded-full mb-3">
          Experiência ReVeste
        </span>
        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#421927] tracking-tight">
          Provador Virtual &amp; Eco-Impacto
        </h2>
      </div>

      {/* Bloco dividido em 2 cards grandes lado a lado */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Card Esquerdo: Provador Virtual */}
        <div className="bg-white rounded-3xl border border-[#E8DFD6] p-6 sm:p-8 shadow-soft flex flex-col justify-between gap-6">
          <div>
            <div className="flex items-center justify-between gap-3 mb-4">
              <div className="inline-flex items-center gap-2 bg-[#FDF0F2] text-[#33101C] border border-[#F8C3CD] px-3 py-1 rounded-full text-xs font-bold">
                <Ruler className="w-3.5 h-3.5 text-[#421927]" />
                <span>Provador Virtual (cm)</span>
              </div>
              <span className="text-xs font-bold text-[#6B555C]">Fit Finder Inteligente</span>
            </div>

            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#421927] mb-2">
              Compare suas medidas antes de reservar
            </h3>
            <p className="text-xs sm:text-sm text-[#6B555C] font-medium leading-relaxed mb-6">
              Esqueça a loteria de etiquetas vintage. Nossa curadoria mede cada peça na fita métrica e calcula automaticamente o caimento para o seu corpo.
            </p>

            {/* Mockup de UI de Comparação de Medidas */}
            <div className="bg-[#FAF6F0] rounded-2xl border border-[#E8DFD6] p-4 sm:p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#E8DFD6]">
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-[#6B555C] font-bold block">
                    Simulação em Tempo Real
                  </span>
                  <span className="font-serif text-sm font-bold text-[#421927]">
                    Colete Corset Alfaiataria Vintage (Tam. M)
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 bg-[#EAF0EC] text-[#2D4A3E] border border-[#2D4A3E]/25 px-3 py-1 rounded-full text-xs font-extrabold">
                  🟢 Caimento Perfeito
                </span>
              </div>

              {/* Comparação Principal Solicitada */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="bg-white rounded-xl p-3.5 border border-[#E8DFD6]">
                  <span className="text-[11px] text-[#6B555C] font-semibold block">Sua Cintura</span>
                  <span className="font-serif text-xl font-bold text-[#261118]">72 cm</span>
                </div>
                <div className="bg-white rounded-xl p-3.5 border border-[#F8C3CD]">
                  <span className="text-[11px] text-[#8A3B53] font-semibold block">Medida da Peça</span>
                  <div className="flex items-baseline justify-between">
                    <span className="font-serif text-xl font-bold text-[#421927]">73 cm</span>
                    <span className="text-[11px] font-bold text-[#2D4A3E]">+1 cm folga ideal</span>
                  </div>
                </div>
              </div>

              {/* Barrinhas complementares */}
              <div className="grid grid-cols-2 gap-3 text-[11px] text-[#6B555C] font-semibold pt-1">
                <div className="flex items-center justify-between bg-white/80 px-3 py-2 rounded-lg border border-[#E8DFD6]">
                  <span>Busto: 90 vs 92 cm</span>
                  <span className="text-[#2D4A3E] font-bold">Ideal</span>
                </div>
                <div className="flex items-center justify-between bg-white/80 px-3 py-2 rounded-lg border border-[#E8DFD6]">
                  <span>Ombro: 36 cm</span>
                  <span className="text-[#2D4A3E] font-bold">Exato</span>
                </div>
              </div>
            </div>
          </div>

          <div>
            <button
              type="button"
              onClick={onConfigureMeasurements}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#F8C3CD] hover:bg-[#F4A6B5] text-[#33101C] px-6 py-3 rounded-full font-bold text-xs sm:text-sm transition-all shadow-xs border border-[#F4A6B5] group"
            >
              <Ruler className="w-4 h-4 text-[#33101C]" />
              <span>Configurar Minhas Medidas</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>
        </div>

        {/* Card Direito: Certificado Verde & Gamificação */}
        <div className="bg-white rounded-3xl border border-[#E8DFD6] p-6 sm:p-8 shadow-soft flex flex-col justify-between gap-6">
          <div>
            <div className="flex items-center justify-between gap-3 mb-4">
              <div className="inline-flex items-center gap-2 bg-[#EAF0EC] text-[#2D4A3E] border border-[#2D4A3E]/20 px-3 py-1 rounded-full text-xs font-bold">
                <Award className="w-3.5 h-3.5 text-[#2D4A3E]" />
                <span>Certificado Verde &amp; Gamificação</span>
              </div>
              <span className="text-xs font-bold text-[#6B555C]">Compartilhável</span>
            </div>

            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#421927] mb-2">
              Cada garimpo gera impacto mensurável
            </h3>
            <p className="text-xs sm:text-sm text-[#6B555C] font-medium leading-relaxed mb-6">
              Acompanhe quanta água e CO₂ suas compras circulares economizaram, desbloqueie selos exclusivos e compartilhe seu certificado com a comunidade.
            </p>

            {/* Preview Visual do Card Compartilhável "Certificado Verde ReVeste" */}
            <div className="bg-[#421927] text-[#FAF6F0] rounded-2xl p-5 sm:p-6 border border-[#2D101A] relative overflow-hidden shadow-md">
              <div className="absolute -right-8 -bottom-8 opacity-10 pointer-events-none">
                <Sparkles className="w-36 h-36 text-[#F8C3CD]" />
              </div>

              <div className="relative z-10 space-y-4">
                <div className="flex items-center justify-between gap-2 border-b border-[#FAF6F0]/15 pb-3">
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.2em] text-[#F8C3CD] font-bold block">
                      Impacto Verificado
                    </span>
                    <h4 className="font-serif text-lg sm:text-xl font-bold text-[#FAF6F0]">
                      Certificado Verde ReVeste
                    </h4>
                  </div>
                  <div className="w-9 h-9 rounded-full bg-[#FAF6F0]/10 border border-[#FAF6F0]/20 flex items-center justify-center">
                    <Share2 className="w-4 h-4 text-[#F8C3CD]" />
                  </div>
                </div>

                {/* Métricas do Certificado */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-[#2D101A]/75 rounded-xl p-3 border border-[#FAF6F0]/10">
                    <div className="flex items-center gap-1.5 text-[#F8C3CD] text-[11px] font-bold mb-1">
                      <Droplets className="w-3.5 h-3.5" />
                      <span>Água Poupada</span>
                    </div>
                    <span className="font-serif text-lg sm:text-xl font-bold text-[#FAF6F0]">
                      14.800 Litros
                    </span>
                  </div>
                  <div className="bg-[#2D101A]/75 rounded-xl p-3 border border-[#FAF6F0]/10">
                    <div className="flex items-center gap-1.5 text-[#F8C3CD] text-[11px] font-bold mb-1">
                      <Wind className="w-3.5 h-3.5" />
                      <span>CO₂ Evitado</span>
                    </div>
                    <span className="font-serif text-lg sm:text-xl font-bold text-[#FAF6F0]">
                      42,6 kg
                    </span>
                  </div>
                </div>

                {/* Selos de Gamificação */}
                <div className="pt-1">
                  <span className="text-[10px] uppercase tracking-wider text-[#FAF6F0]/70 font-bold block mb-2">
                    Selos Conquistados
                  </span>
                  <div className="flex flex-wrap gap-2">
                    <span className="inline-flex items-center gap-1.5 bg-[#EAF0EC] text-[#2D4A3E] px-3 py-1.5 rounded-full text-xs font-extrabold shadow-xs">
                      🌊 Guardião das Águas
                    </span>
                    <span className="inline-flex items-center gap-1.5 bg-[#F8C3CD] text-[#33101C] px-3 py-1.5 rounded-full text-xs font-extrabold shadow-xs">
                      ⚡ Despacho Relâmpago
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs text-[#6B555C] font-semibold pt-1">
            <span>Atualizado automaticamente a cada peça recirculada</span>
            <span className="text-[#2D4A3E] font-bold">100% Rastreável</span>
          </div>
        </div>

      </div>

    </section>
  );
};
