import React from 'react';

const JOURNEY_STEPS = [
  {
    id: 'step-1',
    title: '1. Conheça o sistema',
    description:
      'Veja como funciona o garimpo com peças únicas e medidas reais.',
  },
  {
    id: 'step-2',
    title: '2. Faça login',
    description:
      'Entre na sua conta para acessar as áreas completas da plataforma.',
  },
  {
    id: 'step-3',
    title: '3. Garimpe e gerencie',
    description:
      'Use o catálogo, o provador virtual, a sacolinha e o painel de desapego.',
  },
];

export const ImpactometerBand: React.FC = () => {
  return (
    <section
      aria-label="Como usar o ReVeste em 3 passos"
      className="w-full bg-[#FAF6F0] border-b border-[#E8DFD6]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 items-start">
          {JOURNEY_STEPS.map((step) => (
            <div
              key={step.id}
              className="flex flex-col items-center text-center px-4 py-2"
            >
              <h3 className="font-serif text-lg sm:text-xl font-bold text-[#421927] tracking-tight leading-snug mb-1.5">
                {step.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#6B555C] leading-relaxed font-medium max-w-[32ch] mx-auto">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
