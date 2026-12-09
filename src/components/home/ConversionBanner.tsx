import React from 'react';
import { ArrowRight, Store, Sparkles } from 'lucide-react';

interface ConversionBannerProps {
  onStartShopping: () => void;
  onRegisterThrift: () => void;
}

export const ConversionBanner: React.FC<ConversionBannerProps> = ({
  onStartShopping,
  onRegisterThrift,
}) => {
  return (
    <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-8">
      <div className="bg-[#FDF0F2] border border-[#F8C3CD] rounded-3xl p-8 sm:p-12 text-center shadow-soft relative overflow-hidden">
        
        <div className="relative z-10 max-w-2xl mx-auto space-y-5">
          <div className="inline-flex items-center gap-1.5 bg-white text-[#33101C] border border-[#F8C3CD] px-4 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-widest shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-[#421927]" />
            <span>Para Compradores e Brechós Parceiros</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#421927] leading-tight">
            Pronto para renovar seu guarda-roupa de forma circular?
          </h2>

          <p className="text-xs sm:text-sm text-[#6B555C] font-medium leading-relaxed max-w-xl mx-auto">
            Explore centenas de garimpos únicos com medidas reais em centímetros ou abra sua vitrine digital no ReVeste com custódia segura e frete consolidado.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
            <button
              type="button"
              onClick={onStartShopping}
              className="inline-flex items-center justify-center gap-2 bg-[#421927] hover:bg-[#2D101A] text-[#FAF6F0] px-7 py-3.5 rounded-full font-bold text-sm transition-all shadow-sm hover:shadow-md active:scale-95 group"
            >
              <span>Começar a Garimpar</span>
              <ArrowRight className="w-4 h-4 text-[#F8C3CD] group-hover:translate-x-0.5 transition-transform" />
            </button>

            <button
              type="button"
              onClick={onRegisterThrift}
              className="inline-flex items-center justify-center gap-2 bg-white hover:bg-[#FAF6F0] text-[#421927] border border-[#421927] px-7 py-3.5 rounded-full font-bold text-sm transition-all shadow-xs active:scale-95"
            >
              <Store className="w-4 h-4 text-[#421927]" />
              <span>Cadastrar Meu Brechó</span>
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};
