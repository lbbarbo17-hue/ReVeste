import React from 'react';
import { Clock, Ruler, Sparkles, RefreshCw, ArrowUpRight } from 'lucide-react';

interface SmartThriftFeaturesProps {
  onExploreCatalog?: () => void;
}

export const SmartThriftFeatures: React.FC<SmartThriftFeaturesProps> = ({
  onExploreCatalog,
}) => {
  return (
    <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-14 pb-8 relative z-20">
      
      {/* Cabeçalho Editorial da Seção */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-[#33101C] bg-[#FDF0F2] border border-[#F8C3CD] px-3 py-1 rounded-full mb-3">
            <Sparkles className="w-3 h-3 text-[#421927]" />
            Garimpo Inteligente
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#421927] tracking-tight">
            Como Funciona o ReVeste
          </h2>
        </div>
        <p className="text-xs sm:text-sm text-[#6B555C] font-medium max-w-md">
          Tecnologia pensada para brechós digitais: reserva exclusiva, medidas reais em centímetros e envio consolidado.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        
        {/* Card 1: Peça Única com Reserva de 15 min */}
        <div className="group bg-white rounded-3xl p-6 border border-[#E8DFD6] shadow-soft hover:shadow-card transition-all duration-300 flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-[#FDF0F2] rounded-bl-[60px] pointer-events-none transition-transform group-hover:scale-110" />
          
          <div>
            <div className="w-12 h-12 rounded-2xl bg-[#F8E8EC] text-[#8A3B53] flex items-center justify-center mb-5 border border-[#8A3B53]/20 shadow-xs">
              <Clock className="w-6 h-6 text-[#8A3B53]" />
            </div>
            
            <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#33101C] bg-[#F8C3CD] px-3 py-1 rounded-full mb-3 shadow-xs">
              <Sparkles className="w-3.5 h-3.5" />
              1 de 1 no mundo
            </div>

            <h3 className="font-serif text-xl font-bold text-[#261118] mb-2 leading-snug">
              Peça Única com Reserva de 15 min
            </h3>
            
            <p className="text-xs text-[#6B555C] leading-relaxed font-medium">
              Garimpos de brechó não têm reposição. Ao colocar na sacolinha, a peça fica congelada exclusivamente para você por 15 minutos, protegendo seu achado contra concorrência imediata.
            </p>
          </div>

          <div className="pt-4 mt-5 border-t border-[#E8DFD6] flex items-center justify-between text-xs font-bold text-[#261118]">
            <span className="flex items-center gap-1 text-[#6B555C] font-semibold">
              Anti-overselling garantido
            </span>
            <button
              type="button"
              onClick={onExploreCatalog}
              className="text-[#421927] hover:text-[#8A3B53] group-hover:translate-x-1 transition-transform inline-flex items-center font-bold"
            >
              Explorar <ArrowUpRight className="w-3.5 h-3.5 ml-0.5" />
            </button>
          </div>
        </div>

        {/* Card 2: Provador Virtual por Medidas em cm */}
        <div className="group bg-white rounded-3xl p-6 border border-[#E8DFD6] shadow-soft hover:shadow-card transition-all duration-300 flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-[#FDF0F2] rounded-bl-[60px] pointer-events-none transition-transform group-hover:scale-110" />
          
          <div>
            <div className="w-12 h-12 rounded-2xl bg-[#FDF0F2] text-[#421927] flex items-center justify-center mb-5 border border-[#F8C3CD] shadow-xs">
              <Ruler className="w-6 h-6 text-[#421927]" />
            </div>

            <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#FAF6F0] bg-[#421927] px-3 py-1 rounded-full mb-3 shadow-xs">
              <Sparkles className="w-3.5 h-3.5 text-[#F8C3CD]" />
              Zero erro de tamanho
            </div>

            <h3 className="font-serif text-xl font-bold text-[#261118] mb-2 leading-snug">
              Provador Virtual por Medidas em cm
            </h3>
            
            <p className="text-xs text-[#6B555C] leading-relaxed font-medium">
              Tamanhos de etiqueta variam com a época e marca. Nossa curadoria afere fita métrica real: busto, cintura, quadril e comprimento. Compare com suas roupas e compre com certeza.
            </p>
          </div>

          <div className="pt-4 mt-5 border-t border-[#E8DFD6] flex items-center justify-between text-xs font-bold text-[#261118]">
            <span className="flex items-center gap-1 text-[#6B555C] font-semibold">
              Medições manuais estritas
            </span>
            <button
              type="button"
              onClick={onExploreCatalog}
              className="text-[#421927] hover:text-[#8A3B53] group-hover:translate-x-1 transition-transform inline-flex items-center font-bold"
            >
              Ver peças <ArrowUpRight className="w-3.5 h-3.5 ml-0.5" />
            </button>
          </div>
        </div>

        {/* Card 3: Sacolinha de 30 dias com Frete Único */}
        <div className="group bg-white rounded-3xl p-6 border border-[#E8DFD6] shadow-soft hover:shadow-card transition-all duration-300 flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-[#EAF0EC] rounded-bl-[60px] pointer-events-none transition-transform group-hover:scale-110" />
          
          <div>
            <div className="w-12 h-12 rounded-2xl bg-[#EAF0EC] text-[#2D4A3E] flex items-center justify-center mb-5 border border-[#2D4A3E]/20 shadow-xs">
              <RefreshCw className="w-6 h-6 text-[#2D4A3E]" />
            </div>

            <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#33101C] bg-[#F8C3CD] px-3 py-1 rounded-full mb-3 shadow-xs">
              <Sparkles className="w-3.5 h-3.5" />
              Logística Inteligente
            </div>

            <h3 className="font-serif text-xl font-bold text-[#261118] mb-2 leading-snug">
              Sacolinha 30 dias com Frete Único
            </h3>
            
            <p className="text-xs text-[#6B555C] leading-relaxed font-medium">
              Garimpe peças em dias diferentes sem pagar múltiplos fretes. Você garante a peça agora, ela fica guardada com carinho no galpão ReVeste e você despacha tudo junto ao final de 30 dias.
            </p>
          </div>

          <div className="pt-4 mt-5 border-t border-[#E8DFD6] flex items-center justify-between text-xs font-bold text-[#261118]">
            <span className="flex items-center gap-1 text-[#2D4A3E] font-semibold">
              Menos emissão de CO₂
            </span>
            <button
              type="button"
              onClick={onExploreCatalog}
              className="text-[#421927] hover:text-[#8A3B53] group-hover:translate-x-1 transition-transform inline-flex items-center font-bold"
            >
              Garimpar <ArrowUpRight className="w-3.5 h-3.5 ml-0.5" />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};
