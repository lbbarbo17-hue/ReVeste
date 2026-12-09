import React from 'react';
import { Clock, Ruler, ShoppingBag, ShieldCheck } from 'lucide-react';

interface SmartThriftFeaturesProps {
  onExploreCatalog?: () => void;
}

const FEATURES = [
  {
    code: '01',
    badge: '01 • Anti-Overselling',
    title: '01. Peça Única com Reserva de 15 min',
    description:
      'Bloqueio transacional anti-overselling no checkout para ninguém levar o seu achado enquanto você paga.',
    icon: Clock,
  },
  {
    code: '02',
    badge: '02 • Fit Finder',
    title: '02. Provador Virtual por Medidas (cm)',
    description:
      'Cruzamos busto, cintura e quadril da peça (medidos na fita métrica) com o seu perfil corporal.',
    icon: Ruler,
  },
  {
    code: '03',
    badge: '03 • Frete Consolidado',
    title: '03. Sacolinha de 30 Dias',
    description:
      'Compre peças do mesmo brechó em dias diferentes e feche um único frete consolidado no final.',
    icon: ShoppingBag,
  },
  {
    code: '04',
    badge: '04 • Proteção Total',
    title: '04. Custódia Segura (Escrow)',
    description:
      'O valor pago fica protegido na plataforma e só é repassado ao vendedor após a entrega confirmada.',
    icon: ShieldCheck,
  },
];

export const SmartThriftFeatures: React.FC<SmartThriftFeaturesProps> = () => {
  return (
    <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 sm:pt-16 pb-10">
      
      {/* Título Centralizado */}
      <div className="text-center max-w-2xl mx-auto mb-10">
        <span className="inline-block text-[11px] font-bold uppercase tracking-[0.2em] text-[#33101C] bg-[#FDF0F2] border border-[#F8C3CD] px-4 py-1.5 rounded-full mb-3">
          Como o ReVeste Transforma o Garimpo
        </span>
        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#421927] tracking-tight leading-tight">
          Tecnologia feita para brechós e garimpeiros
        </h2>
      </div>

      {/* Grid de 4 Cards Brancos */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {FEATURES.map((item) => {
          const IconComp = item.icon;
          return (
            <div
              key={item.code}
              className="group bg-white rounded-3xl p-6 border border-[#E8DFD6] shadow-soft hover:shadow-card transition-all duration-300 flex flex-col justify-between relative overflow-hidden"
            >
              <div>
                {/* Badge superior em rosinha claro (#FDF0F2) */}
                <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#33101C] bg-[#FDF0F2] border border-[#F8C3CD] px-3 py-1 rounded-full mb-5">
                  <span>{item.badge}</span>
                </div>

                {/* Ícone em bordô */}
                <div className="w-12 h-12 rounded-2xl bg-[#FAF6F0] border border-[#E8DFD6] flex items-center justify-center mb-4 group-hover:bg-[#FDF0F2] group-hover:border-[#F8C3CD] transition-colors">
                  <IconComp className="w-6 h-6 text-[#421927]" />
                </div>

                <h3 className="font-serif text-lg sm:text-xl font-bold text-[#421927] mb-2.5 leading-snug">
                  {item.title}
                </h3>

                <p className="text-xs sm:text-sm text-[#6B555C] leading-relaxed font-medium">
                  {item.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>

    </section>
  );
};
