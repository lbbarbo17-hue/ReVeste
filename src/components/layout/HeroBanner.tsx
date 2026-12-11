import React from 'react';
import { ArrowRight } from 'lucide-react';
import revesteLogo from '../../assets/reveste-logo.png';

interface HeroBannerProps {
  isAuthenticated?: boolean;
  onEnterSystemClick?: () => void;
  onExploreFeaturesClick?: () => void;
}

const HERO_PILLARS = [
  {
    index: '01',
    metric: 'em cm',
    title: 'Medidas reais na fita métrica',
    detail: 'Busto, cintura, quadril e comprimento conferidos em cada peça.',
    floatClass: 'hero-float-1',
  },
  {
    index: '02',
    metric: '15 min',
    title: 'Reserva segura',
    detail: 'Tempo exclusivo para você decidir sem perder o garimpo.',
    floatClass: 'hero-float-2',
  },
  {
    index: '03',
    metric: '30 dias',
    title: 'Sacolinha flexível',
    detail: 'Reúna achados aos poucos e aproveite um único envio.',
    floatClass: 'hero-float-3',
  },
  {
    index: '04',
    metric: '100%',
    title: 'Pagamento protegido',
    detail: 'Seu dinheiro fica seguro até a peça chegar certinha até você.',
    floatClass: 'hero-float-4',
  },
] as const;

export const HeroBanner: React.FC<HeroBannerProps> = ({
  isAuthenticated = false,
  onEnterSystemClick,
  onExploreFeaturesClick,
}) => {
  return (
    <section className="relative bg-[#421927] text-[#FAF6F0] min-h-[78vh] flex items-center py-12 sm:py-16 lg:py-20 pl-4 pr-4 sm:pl-5 sm:pr-6 lg:pl-4 lg:pr-8 xl:pl-5 xl:pr-10 overflow-hidden border-b border-[#2D101A]">
      {/* Aura editorial suave integrada ao fundo bordô */}
      <div
        aria-hidden="true"
        className="hero-breathe absolute -top-24 right-[8%] w-[420px] h-[420px] rounded-full bg-[#F8C3CD]/[0.07] blur-3xl pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-32 -left-20 w-[340px] h-[340px] rounded-full bg-[#2D101A]/70 blur-3xl pointer-events-none"
      />

      {/* Marca d'água suave da logo ReVeste no canto superior direito */}
      <div
        aria-hidden="true"
        className="hero-float-2 absolute -top-8 -right-12 lg:-top-10 lg:-right-16 xl:-top-12 xl:-right-20 pointer-events-none select-none hidden md:block"
      >
        <img
          src={revesteLogo}
          alt=""
          className="w-[340px] lg:w-[420px] xl:w-[480px] h-auto object-contain opacity-[0.14] brightness-110"
        />
      </div>

      <div className="w-full max-w-[92rem] mx-auto relative z-10">
        {/* Layout em 2 Colunas Assimétricas */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 xl:gap-16 items-center">
          {/* Coluna Esquerda (7 cols): Sobretítulo limpo, Título Serifado, Descrição direta e CTAs */}
          <div className="lg:col-span-7 space-y-7 lg:-ml-1 xl:-ml-2 2xl:-ml-6">
            {/* Texto simples sem pílula */}
            <p className="text-[11px] sm:text-xs uppercase tracking-[0.24em] text-[#F8C3CD] font-semibold">
              BRECHÓ DIGITAL DE PEÇAS ÚNICAS
            </p>

            {/* Título serifado grande em creme #FAF6F0 */}
            <h1 className="max-w-none lg:-mr-6 xl:-mr-10 font-serif text-[2.65rem] sm:text-5xl md:text-6xl lg:text-[4.5rem] xl:text-[5rem] font-bold leading-[1.03] tracking-tight text-[#FAF6F0]">
              Garimpe peças únicas{' '}
              <span className="italic font-serif text-[#F8C3CD]">
                que vestem de verdade.
              </span>
            </h1>

            {/* Descrição direta e sem jargão */}
            <p className="text-[#FAF6F0]/90 text-base sm:text-lg leading-relaxed font-normal max-w-xl">
              Compre e desapegue roupas únicas com medidas reais na fita métrica,
              15 minutos de reserva, sacolinha de até 30 dias e pagamento protegido.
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
          </div>

          {/* Coluna Direita (5 cols): Composição editorial animada integrada ao fundo bordô */}
          <div className="lg:col-span-5 relative pl-6 sm:pl-8">
            {/* Linha vertical estilo fita métrica de alfaiataria */}
            <div
              aria-hidden="true"
              className="absolute left-0 top-2 bottom-2 w-px bg-gradient-to-b from-transparent via-[#F8C3CD]/[0.45] to-transparent overflow-hidden"
            >
              <div className="hero-ruler-pulse w-full h-16 bg-gradient-to-b from-transparent via-[#F8C3CD] to-transparent" />
            </div>

            {/* Marcações sutis de cm ao longo do eixo vertical */}
            <div
              aria-hidden="true"
              className="absolute left-0 top-6 bottom-6 w-2.5 flex flex-col justify-between pointer-events-none"
            >
              {Array.from({ length: 13 }).map((_, idx) => (
                <span
                  key={idx}
                  className={`block h-px ${
                    idx % 3 === 0 ? 'w-2.5 bg-[#F8C3CD]/[0.55]' : 'w-1.5 bg-[#FAF6F0]/25'
                  }`}
                />
              ))}
            </div>

            {/* Cabeçalho editorial aberto */}
            <div className="flex items-center gap-3 pb-5 border-b border-[#FAF6F0]/15">
              <span className="text-[11px] uppercase tracking-[0.22em] text-[#F8C3CD] font-semibold">
                Curadoria na medida
              </span>
              <span className="hero-line-sweep flex-1 h-px bg-gradient-to-r from-[#F8C3CD]/60 to-transparent" />
            </div>

            {/* Lista tipográfica aberta dos 4 pilares do ReVeste */}
            <div className="divide-y divide-[#FAF6F0]/[0.12]">
              {HERO_PILLARS.map((pillar) => (
                <div
                  key={pillar.index}
                  className={`${pillar.floatClass} py-4 sm:py-5 flex items-baseline justify-between gap-4`}
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2.5">
                      <span className="font-serif italic text-xs text-[#F8C3CD]/75">
                        {pillar.index}
                      </span>
                      <h2 className="text-sm sm:text-base font-semibold text-[#FAF6F0] tracking-tight">
                        {pillar.title}
                      </h2>
                    </div>
                    <p className="text-xs sm:text-[13px] text-[#FAF6F0]/70 leading-relaxed pl-6">
                      {pillar.detail}
                    </p>
                  </div>

                  <span className="shrink-0 font-serif italic text-xl sm:text-2xl text-[#F8C3CD] tracking-tight">
                    {pillar.metric}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
