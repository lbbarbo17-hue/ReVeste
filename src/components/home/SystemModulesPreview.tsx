import React from 'react';
import {
  Search,
  Ruler,
  ShoppingBag,
  Store,
  ArrowRight,
} from 'lucide-react';

interface SystemModulesPreviewProps {
  isAuthenticated?: boolean;
  onGoToLogin: () => void;
}

const MODULES = [
  {
    number: '01',
    title: 'Catálogo de Peças Únicas',
    description:
      'Peças garimpadas com filtro por categoria, tamanho, faixa de preço e estado de conservação. Achou algo? Tem 15 minutos de reserva para fechar.',
    footerHighlight: 'Peça única • Reserva de 15 min',
    icon: Search,
  },
  {
    number: '02',
    title: 'Provador Virtual (em cm)',
    description:
      'Salve suas medidas de busto, cintura e quadril uma vez e compare com as medidas reais da roupa tiradas na fita métrica.',
    footerHighlight: 'Comparação direta em centímetros',
    icon: Ruler,
  },
  {
    number: '03',
    title: 'Sacolinha de 30 Dias',
    description:
      'Viu mais de uma coisa legal no mesmo brechó? Vá guardando por até 30 dias e pague um frete só no final.',
    footerHighlight: 'Frete consolidado • Pagamento protegido',
    icon: ShoppingBag,
  },
  {
    number: '04',
    title: 'Desapegar e Gerenciar',
    description:
      'Cadastre suas peças com medidas reais, acompanhe o que está reservado ou vendido e veja quanto você já repassou e poupou.',
    footerHighlight: 'Controle do acervo • Impacto ambiental',
    icon: Store,
  },
];

export const SystemModulesPreview: React.FC<SystemModulesPreviewProps> = ({
  isAuthenticated = false,
  onGoToLogin,
}) => {
  return (
    <section
      id="funcionalidades"
      className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10"
    >
      {/* Cabeçalho da Prévia das Funcionalidades */}
      <div className="text-center max-w-2xl mx-auto">
        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#421927] tracking-tight">
          Por dentro do ReVeste
        </h2>
        <p className="text-xs sm:text-sm text-[#6B555C] font-medium mt-2">
          Tudo o que você usa no dia a dia para garimpar sem errar o tamanho ou desapegar com calma.
        </p>
      </div>

      {/* Grid dos 4 Cards Limpos */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {MODULES.map((mod) => {
          const IconComp = mod.icon;
          return (
            <div
              key={mod.number}
              className="group bg-white rounded-3xl border border-[#E8DFD6] hover:border-[#F4A6B5] p-6 sm:p-7 transition-colors duration-200 flex flex-col justify-between gap-5"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-serif text-2xl sm:text-3xl font-bold tracking-tight text-[#421927]">
                    {mod.number}
                  </span>
                  <div className="w-10 h-10 rounded-2xl bg-[#FDF0F2] border border-[#F8C3CD] flex items-center justify-center text-[#421927] group-hover:bg-[#F8C3CD]/40 transition-colors">
                    <IconComp className="w-5 h-5" />
                  </div>
                </div>

                <div>
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#421927] mb-2">
                    {mod.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#6B555C] font-medium leading-relaxed">
                    {mod.description}
                  </p>
                </div>
              </div>

              <div className="pt-3.5 border-t border-[#E8DFD6]/70">
                <span className="text-xs font-semibold text-[#421927]">
                  {mod.footerHighlight}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* CTA Final para Página de Login / Acesso ao Sistema */}
      <div className="bg-[#FDF0F2] border border-[#F8C3CD] rounded-3xl p-8 sm:p-10 text-center shadow-soft">
        <div className="max-w-2xl mx-auto space-y-4">
          <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#421927]">
            Pronto para acessar todas as funcionalidades do ReVeste?
          </h3>
          <p className="text-xs sm:text-sm text-[#6B555C] font-medium">
            Acesse sua conta para garimpar peças únicas, montar sua sacolinha e ver seu impacto.
          </p>
          <div className="pt-2">
            <button
              type="button"
              onClick={onGoToLogin}
              className="inline-flex items-center justify-center gap-2.5 bg-[#F8C3CD] hover:bg-[#F4A6B5] text-[#33101C] border border-[#F4A6B5] px-8 py-3.5 rounded-full font-bold text-sm sm:text-base transition-all shadow-sm hover:shadow-md active:scale-95 group"
            >
              <span>
                {isAuthenticated ? 'Acessar Área de Funcionalidades' : 'Fazer Login e Acessar o Sistema'}
              </span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
