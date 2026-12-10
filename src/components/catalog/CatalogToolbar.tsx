import React, { useState, useRef, useEffect } from 'react';
import { Search, SlidersHorizontal, ChevronDown, Sparkles, X } from 'lucide-react';
import { FilterState } from '../../types/product';
import { SEARCH_SUGGESTIONS } from '../../data/mockProducts';

export const QUICK_FILTER_PILLS = [
  { id: 'Todos', label: 'Todos' },
  { id: 'Linho & Naturais', label: 'Linho & Naturais' },
  { id: 'Alfaiataria', label: 'Alfaiataria' },
  { id: 'Peças até R$ 90', label: 'Peças até R$ 90' },
  { id: 'Mesma Sacolinha', label: 'Mesma Sacolinha' },
] as const;

interface CatalogToolbarProps {
  totalCount: number;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  sortBy: FilterState['sortBy'];
  onSortChange: (sort: FilterState['sortBy']) => void;
  quickTags: string[];
  onToggleQuickTag: (tag: string) => void;
  onToggleMobileFilter?: () => void;
}

export const CatalogToolbar: React.FC<CatalogToolbarProps> = ({
  totalCount,
  searchQuery,
  onSearchChange,
  sortBy,
  onSortChange,
  quickTags,
  onToggleQuickTag,
  onToggleMobileFilter,
}) => {
  const [isAutocompleteOpen, setIsAutocompleteOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsAutocompleteOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filteredSuggestions = SEARCH_SUGGESTIONS.filter((s) =>
    s.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="mb-6 w-full space-y-3.5">
      {/* Linha 1: Barra de Busca + Ordenação */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full">
        <div ref={containerRef} className="relative flex-grow">
          <Search className="w-4 h-4 text-[#4A1525] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />

          <input
            type="text"
            value={searchQuery}
            onFocus={() => setIsAutocompleteOpen(true)}
            onChange={(e) => {
              onSearchChange(e.target.value);
              setIsAutocompleteOpen(true);
            }}
            placeholder="Buscar por peça, tecido, medida ou brechó..."
            className="w-full bg-white border border-stone-200/80 focus:border-[#4A1525] focus:ring-2 focus:ring-[#E8B4BC]/50 pl-11 pr-10 py-2.5 rounded-xl text-xs sm:text-sm text-stone-900 placeholder-stone-400 outline-none transition-all shadow-sm font-medium"
          />

          {searchQuery && (
            <button
              type="button"
              onClick={() => {
                onSearchChange('');
                setIsAutocompleteOpen(false);
              }}
              aria-label="Limpar busca"
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-800 p-1"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}

          {isAutocompleteOpen && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl border border-stone-200/80 shadow-modal z-30 p-3 overflow-hidden">
              <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider font-bold text-stone-500 px-2 pb-2 border-b border-stone-100">
                <Sparkles className="w-3 h-3 text-[#4A1525]" />
                Sugestões de Garimpo
              </div>
              <div className="mt-1 max-h-48 overflow-y-auto space-y-0.5">
                {(filteredSuggestions.length > 0 ? filteredSuggestions : SEARCH_SUGGESTIONS).map((sug) => (
                  <button
                    key={sug}
                    type="button"
                    onClick={() => {
                      onSearchChange(sug);
                      setIsAutocompleteOpen(false);
                    }}
                    className="w-full text-left px-3 py-2 rounded-xl text-xs font-medium text-stone-800 hover:bg-[#FAF7F5] flex items-center justify-between transition-colors"
                  >
                    <span>{sug}</span>
                    <span className="text-[10px] text-[#4A1525] font-bold">Buscar</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="flex items-center gap-2.5 flex-shrink-0">
          {onToggleMobileFilter && (
            <button
              type="button"
              onClick={onToggleMobileFilter}
              className="lg:hidden flex items-center justify-center gap-2 bg-white border border-stone-200/80 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-[#4A1525] hover:bg-[#FAF7F5] transition-colors shadow-sm"
            >
              <SlidersHorizontal className="w-4 h-4" />
              Filtros
            </button>
          )}

          <div className="relative flex-grow sm:flex-grow-0">
            <select
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value as FilterState['sortBy'])}
              aria-label="Ordenar peças do catálogo"
              className="w-full sm:w-auto appearance-none bg-white border border-stone-200/80 focus:border-[#4A1525] text-stone-800 font-semibold text-xs sm:text-sm pl-4 pr-9 py-2.5 rounded-xl outline-none cursor-pointer hover:border-[#4A1525]/40 transition-colors shadow-sm"
            >
              <option value="newest">Mais recentes</option>
              <option value="price-asc">Menor preço</option>
              <option value="price-desc">Maior preço</option>
              <option value="featured">Curadoria (Destaques)</option>
              <option value="eco-water">Maior economia de água 💧</option>
            </select>
            <ChevronDown className="w-4 h-4 text-stone-500 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Linha 2: Pílulas de Filtro Rápido + Contador */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {QUICK_FILTER_PILLS.map((pill) => {
            const isActive =
              pill.id === 'Todos'
                ? quickTags.length === 0
                : quickTags.includes(pill.id);
            return (
              <button
                key={pill.id}
                type="button"
                onClick={() => onToggleQuickTag(pill.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all duration-150 border ${
                  isActive
                    ? 'bg-[#4A1525] text-[#FAF7F5] border-[#4A1525] shadow-xs'
                    : 'bg-white text-stone-700 border-stone-200/80 hover:border-[#4A1525]/40 hover:bg-[#FAF7F5]'
                }`}
              >
                {pill.label}
              </button>
            );
          })}
        </div>

        <span className="text-xs font-medium text-stone-500 whitespace-nowrap">
          <strong className="text-[#4A1525] font-bold">{totalCount}</strong>{' '}
          {totalCount === 1 ? 'peça encontrada' : 'peças encontradas'}
        </span>
      </div>
    </div>
  );
};
