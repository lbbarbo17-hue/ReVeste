import React from 'react';
import { Clock, ShieldCheck, RefreshCw, Lock } from 'lucide-react';

interface FooterProps {
  onGoToLanding?: () => void;
  onGoToFeatures?: () => void;
  onGoToLoginOrSystem?: () => void;
  isAuthenticated?: boolean;
}

export const Footer: React.FC<FooterProps> = ({
  onGoToLanding,
  onGoToFeatures,
  onGoToLoginOrSystem,
  isAuthenticated = false,
}) => {
  return (
    <footer className="bg-[#421927] text-[#FAF6F0] mt-16 pt-16 pb-12 border-t border-[#2D101A] relative overflow-hidden">
      
      {/* Detalhes de Fundo Geométrico */}
      <div className="absolute -bottom-10 -right-10 pointer-events-none opacity-10 text-[#F8C3CD]">
        <svg width="400" height="400" viewBox="0 0 100 100" fill="currentColor">
          <circle cx="50" cy="50" r="45" stroke="currentColor" strokeWidth="2" fill="none" />
          <path d="M50 5 L50 95 M5 50 L95 50" stroke="currentColor" strokeWidth="2" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Chamada Editorial Superior */}
        <div className="text-center pb-12 border-b border-[#FAF6F0]/15">
          <span className="text-xs uppercase tracking-[0.3em] text-[#F8C3CD] block mb-2 font-bold">
            DESDE 2026 • MODA CIRCULAR CONSCIENTE
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#FAF6F0] max-w-2xl mx-auto leading-tight">
            Vista histórias, preserve o futuro.
          </h2>
        </div>

        {/* 4 Pilares de Confiança do Brechó */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 py-10 border-b border-[#FAF6F0]/15 text-center">
          <div className="flex flex-col items-center">
            <Clock className="w-6 h-6 text-[#F8C3CD] mb-2" />
            <h5 className="font-bold text-sm mb-1 text-[#FAF6F0]">Reserva de 15 Min</h5>
            <p className="text-xs text-[#FAF6F0]/80 font-medium">Garante sua peça enquanto você paga.</p>
          </div>
          <div className="flex flex-col items-center">
            <RefreshCw className="w-6 h-6 text-[#F8C3CD] mb-2" />
            <h5 className="font-bold text-sm mb-1 text-[#FAF6F0]">Sacolinha 30 Dias</h5>
            <p className="text-xs text-[#FAF6F0]/80 font-medium">Consolide vários garimpos em 1 frete.</p>
          </div>
          <div className="flex flex-col items-center">
            <ShieldCheck className="w-6 h-6 text-[#F8C3CD] mb-2" />
            <h5 className="font-bold text-sm mb-1 text-[#FAF6F0]">Provador Virtual</h5>
            <p className="text-xs text-[#FAF6F0]/80 font-medium">Medidas em centímetros reais.</p>
          </div>
          <div className="flex flex-col items-center">
            <Lock className="w-6 h-6 text-[#F8C3CD] mb-2" />
            <h5 className="font-bold text-sm mb-1 text-[#FAF6F0]">Pagamento Protegido</h5>
            <p className="text-xs text-[#FAF6F0]/80 font-medium">Só libera para o brechó após a entrega.</p>
          </div>
        </div>

        {/* Links de Rodapé */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-10 text-sm">
          <div>
            <h6 className="font-bold text-xs uppercase tracking-wider text-[#F8C3CD] mb-4">
              Fluxo do Sistema
            </h6>
            <ul className="space-y-2.5 text-xs text-[#FAF6F0]/90 font-semibold">
              <li>
                <button type="button" onClick={onGoToLanding} className="hover:text-[#F8C3CD] hover:underline transition-all">
                  1. Landing Page (Início)
                </button>
              </li>
              <li>
                <button type="button" onClick={onGoToFeatures} className="hover:text-[#F8C3CD] hover:underline transition-all">
                  Funcionalidades da Plataforma
                </button>
              </li>
              <li>
                <button type="button" onClick={onGoToLoginOrSystem} className="hover:text-[#F8C3CD] hover:underline transition-all">
                  {isAuthenticated ? '3. Área de Funcionalidades' : '2. Entrar no Sistema'}
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h6 className="font-bold text-xs uppercase tracking-wider text-[#F8C3CD] mb-4">
              Transparência
            </h6>
            <ul className="space-y-2.5 text-xs text-[#FAF6F0]/90 font-semibold">
              <li><button type="button" onClick={onGoToFeatures} className="hover:text-[#F8C3CD] hover:underline transition-all">Metodologia de Medição (cm)</button></li>
              <li><button type="button" onClick={onGoToFeatures} className="hover:text-[#F8C3CD] hover:underline transition-all">Curadoria &amp; Higienização</button></li>
              <li><button type="button" onClick={onGoToLanding} className="hover:text-[#F8C3CD] hover:underline transition-all">Impactômetro Global</button></li>
              <li><button type="button" onClick={onGoToFeatures} className="hover:text-[#F8C3CD] hover:underline transition-all">Custódia Segura (Escrow)</button></li>
            </ul>
          </div>

          <div>
            <h6 className="font-bold text-xs uppercase tracking-wider text-[#F8C3CD] mb-4">
              Módulos
            </h6>
            <ul className="space-y-2.5 text-xs text-[#FAF6F0]/90 font-semibold">
              <li><button type="button" onClick={onGoToLoginOrSystem} className="hover:text-[#F8C3CD] hover:underline transition-all">Catálogo de Peças Únicas</button></li>
              <li><button type="button" onClick={onGoToLoginOrSystem} className="hover:text-[#F8C3CD] hover:underline transition-all">Provador Virtual</button></li>
              <li><button type="button" onClick={onGoToLoginOrSystem} className="hover:text-[#F8C3CD] hover:underline transition-all">Sacolinha de 30 Dias</button></li>
              <li><button type="button" onClick={onGoToLoginOrSystem} className="hover:text-[#F8C3CD] hover:underline transition-all">Desapegar / Gestão</button></li>
            </ul>
          </div>

          <div>
            <h6 className="font-bold text-xs uppercase tracking-wider text-[#F8C3CD] mb-4">
              Sobre o Projeto
            </h6>
            <p className="text-xs text-[#FAF6F0]/85 leading-relaxed mb-4 font-medium">
              <strong className="text-[#FAF6F0]">ReVeste</strong> é um projeto dedicado à inovação e transparência em e-commerce de moda circular, desenvolvido por Laura Barbosa e Nicoli Silva.
            </p>
            <span className="text-xs text-[#F8C3CD] font-bold block">
              Feito com sustentabilidade e carinho ✨
            </span>
          </div>
        </div>

        {/* Linha Final com Copyright */}
        <div className="pt-8 border-t border-[#FAF6F0]/15 flex flex-col sm:flex-row items-center justify-between text-xs text-[#FAF6F0]/80 font-semibold gap-4">
          <p>© 2026 ReVeste Brechó Digital. Todos os direitos reservados.</p>
          <p className="font-serif italic font-bold text-[#F8C3CD]">ReVestindo propósitos, desapegando com estilo.</p>
        </div>

      </div>
    </footer>
  );
};
