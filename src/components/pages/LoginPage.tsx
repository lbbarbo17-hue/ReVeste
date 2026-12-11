import React, { useState } from 'react';
import {
  Mail,
  Lock,
  User,
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
  ShoppingBag,
  Store,
} from 'lucide-react';
import revesteLogo from '../../assets/reveste-logo.png';

export interface AuthUser {
  name: string;
  email: string;
  role: 'garimpeiro' | 'brecho';
}

interface LoginPageProps {
  onLoginSuccess: (user: AuthUser) => void;
  onBackToLanding: () => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({
  onLoginSuccess,
  onBackToLanding,
}) => {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [role, setRole] = useState<'garimpeiro' | 'brecho'>('garimpeiro');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanEmail = email.trim() || 'laura@reveste.com.br';
    const inferredName =
      name.trim() ||
      (role === 'brecho' ? 'Acervo ReVeste' : cleanEmail.split('@')[0] || 'Garimpeiro');

    onLoginSuccess({
      name: inferredName,
      email: cleanEmail,
      role,
    });
  };

  return (
    <main
      id="entrar"
      className="flex-1 bg-[#FAF6F0] flex items-center justify-center px-4 sm:px-6 lg:px-8 py-12 sm:py-16"
    >
      <div className="w-full max-w-md space-y-5">
        
        {/* Voltar discreto */}
        <button
          type="button"
          onClick={onBackToLanding}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#6B555C] hover:text-[#421927] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Voltar para a Landing Page</span>
        </button>

        {/* Card Branco Centralizado */}
        <div className="relative bg-white rounded-3xl border border-[#E8DFD6] shadow-card p-7 sm:p-9 overflow-hidden">
          
          {/* Barra superior decorativa Bordô + Rosinha Claro */}
          <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-[#421927] via-[#F8C3CD] to-[#421927]" />

          {/* Cabeçalho */}
          <div className="text-center space-y-2 mb-6 pt-1">
            <div className="w-14 h-14 rounded-2xl bg-[#421927] border border-[#2D101A] flex items-center justify-center mx-auto p-2 shadow-sm">
              <img
                src={revesteLogo}
                alt="Logo ReVeste"
                className="w-full h-full object-contain select-none"
              />
            </div>
            <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#421927]">
              {mode === 'login' ? 'Entrar no ReVeste' : 'Criar Conta ReVeste'}
            </h1>
            <p className="text-xs text-[#6B555C] font-medium">
              Acesse o catálogo de peças únicas, o Provador Virtual e sua Sacolinha de 30 dias.
            </p>
          </div>

          {/* Alternância Entrar / Criar Conta */}
          <div className="flex p-1 bg-[#FAF6F0] rounded-full border border-[#E8DFD6] mb-5">
            <button
              type="button"
              onClick={() => setMode('login')}
              className={`flex-1 py-2 text-xs font-bold rounded-full transition-all ${
                mode === 'login'
                  ? 'bg-[#421927] text-[#FAF6F0] shadow-xs'
                  : 'text-[#6B555C] hover:text-[#261118]'
              }`}
            >
              Entrar
            </button>
            <button
              type="button"
              onClick={() => setMode('register')}
              className={`flex-1 py-2 text-xs font-bold rounded-full transition-all ${
                mode === 'register'
                  ? 'bg-[#421927] text-[#FAF6F0] shadow-xs'
                  : 'text-[#6B555C] hover:text-[#261118]'
              }`}
            >
              Criar Conta
            </button>
          </div>

          {/* Seletor de Perfil / Acesso */}
          <div className="mb-5">
            <span className="block text-[11px] uppercase tracking-wider font-bold text-[#6B555C] mb-2">
              Perfil de Acesso
            </span>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setRole('garimpeiro')}
                className={`p-3 rounded-2xl border text-left transition-all flex items-center gap-2.5 ${
                  role === 'garimpeiro'
                    ? 'bg-[#FDF0F2] border-[#421927] text-[#421927] shadow-xs'
                    : 'bg-[#FAF6F0]/60 border-[#E8DFD6] text-[#6B555C] hover:border-[#421927]/40'
                }`}
              >
                <ShoppingBag className="w-4 h-4 flex-shrink-0" />
                <div>
                  <span className="block text-xs font-bold">Garimpeiro</span>
                  <span className="block text-[10px] opacity-80">Comprar peças</span>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setRole('brecho')}
                className={`p-3 rounded-2xl border text-left transition-all flex items-center gap-2.5 ${
                  role === 'brecho'
                    ? 'bg-[#FDF0F2] border-[#421927] text-[#421927] shadow-xs'
                    : 'bg-[#FAF6F0]/60 border-[#E8DFD6] text-[#6B555C] hover:border-[#421927]/40'
                }`}
              >
                <Store className="w-4 h-4 flex-shrink-0" />
                <div>
                  <span className="block text-xs font-bold">Brechó</span>
                  <span className="block text-[10px] opacity-80">Desapegar &amp; gerir</span>
                </div>
              </button>
            </div>
          </div>

          {/* Formulário */}
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            {mode === 'register' && (
              <div>
                <label
                  htmlFor="login-name"
                  className="block text-[11px] font-bold text-[#261118] mb-1 uppercase tracking-wider"
                >
                  {role === 'brecho' ? 'Nome do Brechó' : 'Nome Completo'}
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-[#421927] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    id="login-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={role === 'brecho' ? 'Ex: Acervo Retrô SP' : 'Seu nome completo (opcional)'}
                    className="w-full bg-[#FAF6F0] border border-[#E8DFD6] focus:border-[#421927] rounded-xl pl-10 pr-4 py-2.5 text-xs text-[#261118] outline-none font-medium"
                  />
                </div>
              </div>
            )}

            <div>
              <label
                htmlFor="login-email"
                className="block text-[11px] font-bold text-[#261118] mb-1 uppercase tracking-wider"
              >
                E-mail <span className="text-[#6B555C] font-normal normal-case">(opcional)</span>
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-[#421927] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="login-email"
                  type="text"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="seu.email@exemplo.com"
                  className="w-full bg-[#FAF6F0] border border-[#E8DFD6] focus:border-[#421927] rounded-xl pl-10 pr-4 py-2.5 text-xs text-[#261118] outline-none font-medium"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="login-password"
                className="block text-[11px] font-bold text-[#261118] mb-1 uppercase tracking-wider"
              >
                Senha <span className="text-[#6B555C] font-normal normal-case">(opcional)</span>
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-[#421927] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="login-password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-[#FAF6F0] border border-[#E8DFD6] focus:border-[#421927] rounded-xl pl-10 pr-4 py-2.5 text-xs text-[#261118] outline-none font-medium"
                />
              </div>
            </div>

            <div className="pt-2 space-y-2">
              <button
                type="submit"
                className="w-full bg-[#F8C3CD] hover:bg-[#F4A6B5] text-[#33101C] font-bold py-3.5 rounded-full text-xs sm:text-sm transition-all shadow-xs hover:shadow-md flex items-center justify-center gap-2 border border-[#F4A6B5] active:scale-[0.99]"
              >
                <span>
                  {mode === 'login'
                    ? 'Entrar e Acessar Funcionalidades'
                    : 'Criar Conta e Acessar Funcionalidades'}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <p className="text-[11px] text-center text-[#6B555C] font-medium">
                Acesso livre de demonstração: basta clicar no botão acima para entrar.
              </p>
            </div>
          </form>

          {/* Rodapé de Segurança */}
          <div className="mt-6 pt-4 border-t border-[#E8DFD6] flex items-center justify-center gap-2 text-[11px] text-[#6B555C] font-medium">
            <ShieldCheck className="w-4 h-4 text-[#2D4A3E]" />
            <span>Acesso protegido e custódia Escrow ReVeste</span>
          </div>

        </div>
      </div>
    </main>
  );
};
