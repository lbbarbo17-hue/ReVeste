import React from 'react';
import { Clock, Ruler, ShoppingBag, ShieldCheck } from 'lucide-react';

interface SmartThriftFeaturesProps {
  onExploreCatalog?: () => void;
}

const FEATURES = [
  {
    code: '01',
    badge: 'SEM DUPLICIDADE',
    title: 'Peça Única com Reserva de 15 Min',
    description:
      'Achou uma peça? Ela fica reservada para você por 15 minutos enquanto você conclui o pagamento, sem risco de outra pessoa levar junto.',
    icon: Clock,
  },
  {
    code: '02',
    badge: 'MEDIDAS REAIS',
    title: 'Provador Virtual em Centímetros',
    description:
      'Compare suas medidas de busto, cintura e quadril com as medidas reais da peça tiradas na fita métrica, sem depender só de P, M ou G.',
    icon: Ruler,
  },
  {
    code: '03',
    badge: 'FRETE ÚNICO',
    title: 'Sacolinha de 30 Dias',
    description:
      'Vá juntando achados do mesmo brechó ao longo de até 30 dias e pague um frete só quando decidir fechar o envio.',
    icon: ShoppingBag,
  },
  {
    code: '04',
    badge: 'COMPRA SEGURA',
    title: 'Pagamento Protegido',
    description:
      'Seu dinheiro fica retido com segurança na plataforma e só é liberado para o brechó depois que você recebe a peça.',
    icon: ShieldCheck,
  },
];

export const SmartThriftFeatures: React.FC<SmartThriftFeaturesProps> = () => {
  return (
    <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 sm:pt-16 pb-10">
      
      {/* Título Centralizado */}
      <div className="text-center max-w-2xl mx-auto mb-10">
        <span className="block text-[11px] font-bold uppercase tracking-[0.2em] text-[#421927]/70 mb-2.5">
          COMO FUNCIONA
        </span>
        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#421927] tracking-tight leading-tight">
          Tecnologia feita para brechós e garimpeiros
        </h2>
      </div>

      {/* Grid de 4 Cards Brancos */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
        {FEATURES.map((item) => {
          const IconComp = item.icon;
          return (
            <div
              key={item.code}
              className="group h-full bg-white rounded-2xl p-6 sm:p-7 border border-[#E8DFD6] hover:border-[#F8C3CD] transition-colors duration-200 flex flex-col items-center text-center"
            >
              {/* Ícone em bordô */}
              <div className="w-12 h-12 rounded-xl bg-[#FAF6F0] border border-[#E8DFD6] flex items-center justify-center mb-4 shrink-0 group-hover:bg-[#FDF0F2] group-hover:border-[#F8C3CD] transition-colors">
                <IconComp className="w-6 h-6 text-[#421927]" />
              </div>

              {/* Rótulo discreto em texto puro */}
              <span className="block text-[11px] font-bold uppercase tracking-[0.16em] text-[#421927]/70 mb-2.5">
                {item.badge}
              </span>

              <h3 className="font-serif text-lg sm:text-xl font-bold text-[#421927] leading-snug mb-3 sm:min-h-[3.5rem] sm:flex sm:items-center sm:justify-center">
                {item.title}
              </h3>

              <p className="text-xs sm:text-sm text-[#6B555C] leading-relaxed font-medium max-w-[28ch] mx-auto">
                {item.description}
              </p>
            </div>
          );
        })}
      </div>

    </section>
  );
};
