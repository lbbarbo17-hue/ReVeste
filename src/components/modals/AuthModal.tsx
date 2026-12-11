import React, { useState, useEffect } from 'react';
import { X, Sparkles, User, Mail, Lock, ShieldCheck, ArrowRight } from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTab?: 'login' | 'register';
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  initialTab = 'login',
}) => {
  const [tab, setTab] = useState<'login' | 'register'>(initialTab);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  useEffect(() => {
    if (isOpen) {
      setTab(initialTab);
    }
  }, [isOpen, initialTab]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Bem-vindo ao ReVeste! Modo demonstração: login com ${email || 'garimpador@reveste.com.br'} efetuado com sucesso.`);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-[#261118]/50 backdrop-blur-sm transition-opacity"
      />

      <div className="relative bg-white rounded-3xl max-w-md w-full p-8 shadow-modal border border-[#E8DFD6] z-10 overflow-hidden">
        
        {/* Detalhe Superior Bordô + Rosinha Claro */}
        <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-[#421927] via-[#F8C3CD] to-[#421927]" />

        <div className="flex justify-between items-start mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#FDF0F2] flex items-center justify-center text-[#421927] border border-[#F8C3CD]">
              <Sparkles className="w-5 h-5 text-[#421927]" />
            </div>
            <div>
              <h3 className="font-serif text-2xl font-bold text-[#421927]">
                {tab === 'login' ? 'Entrar no ReVeste' : 'Criar Conta de Garimpo'}
              </h3>
              <p className="text-xs text-[#6B555C] font-medium">
                Comunidade de moda circular &amp; SKU único
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-[#FAF6F0] hover:bg-[#E8DFD6] text-[#261118] flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Abas Alternáveis */}
        <div className="flex p-1 bg-[#FAF6F0] rounded-full mb-6 border border-[#E8DFD6]">
          <button
            type="button"
            onClick={() => setTab('login')}
            className={`flex-1 py-2 text-xs font-bold rounded-full transition-all ${
              tab === 'login'
                ? 'bg-[#421927] text-[#FAF6F0] shadow-xs'
                : 'text-[#6B555C] hover:text-[#261118]'
            }`}
          >
            Já tenho conta
          </button>
          <button
            type="button"
            onClick={() => setTab('register')}
            className={`flex-1 py-2 text-xs font-bold rounded-full transition-all ${
              tab === 'register'
                ? 'bg-[#421927] text-[#FAF6F0] shadow-xs'
                : 'text-[#6B555C] hover:text-[#261118]'
            }`}
          >
            Quero me cadastrar
          </button>
        </div>

        {/* Formulário */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {tab === 'register' && (
            <div>
              <label className="block text-xs font-bold text-[#261118] mb-1 uppercase tracking-wider">
                Nome Completo
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-[#421927] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Seu nome ou nome do brechó"
                  required
                  className="w-full bg-[#FAF6F0] border border-[#E8DFD6] focus:border-[#421927] rounded-xl pl-10 pr-4 py-2.5 text-xs text-[#261118] outline-none font-medium"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-bold text-[#261118] mb-1 uppercase tracking-wider">
              E-mail
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-[#421927] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="seu.email@exemplo.com"
                required
                className="w-full bg-[#FAF6F0] border border-[#E8DFD6] focus:border-[#421927] rounded-xl pl-10 pr-4 py-2.5 text-xs text-[#261118] outline-none font-medium"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#261118] mb-1 uppercase tracking-wider">
              Senha
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-[#421927] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                className="w-full bg-[#FAF6F0] border border-[#E8DFD6] focus:border-[#421927] rounded-xl pl-10 pr-4 py-2.5 text-xs text-[#261118] outline-none font-medium"
              />
            </div>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              className="w-full bg-[#F8C3CD] hover:bg-[#F4A6B5] text-[#33101C] font-bold py-3 rounded-full text-xs uppercase tracking-wider transition-all shadow-xs flex items-center justify-center gap-2 border border-[#F4A6B5]"
            >
              <span>{tab === 'login' ? 'Acessar Conta' : 'Criar Perfil Sustentável'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </form>

        <div className="mt-6 pt-4 border-t border-[#E8DFD6] flex items-center justify-center gap-2 text-[11px] text-[#6B555C] font-medium">
          <ShieldCheck className="w-4 h-4 text-[#2D4A3E]" />
          <span>Custódia segura e proteção contra fraudes ReVeste</span>
        </div>

      </div>
    </div>
  );
};
