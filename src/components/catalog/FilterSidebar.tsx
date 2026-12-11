import React from 'react';
import {
  SIZES_DATA,
  NUMERIC_SIZES_DATA,
  CONDITIONS_DATA,
  STYLES_DATA,
} from '../../data/mockProducts';
import { FilterState } from '../../types/product';
import { RefreshCw, Ruler, ShoppingBag } from 'lucide-react';

export interface CategoryWithCount {
  key: string;
  label: string;
  count: number;
}

interface FilterSidebarProps {
  filters: FilterState;
  categories: CategoryWithCount[];
  onFilterChange: (newFilters: Partial<FilterState>) => void;
  onResetFilters: () => void;
  totalProductsCount: number;
  sacolinhaSellerCount?: number;
}

export const FilterSidebar: React.FC<FilterSidebarProps> = ({
  filters,
  categories,
  onFilterChange,
  onResetFilters,
  sacolinhaSellerCount = 1,
}) => {
  const hasMeasurementFilters =
    filters.minBust !== undefined ||
    filters.maxBust !== undefined ||
    filters.minWaist !== undefined ||
    filters.maxWaist !== undefined ||
    filters.minLength !== undefined ||
    filters.maxLength !== undefined;

  const hasActiveFilters =
    filters.category !== 'all' ||
    Boolean(filters.size) ||
    Boolean(filters.condition) ||
    Boolean(filters.styleVibe) ||
    Boolean(filters.color) ||
    filters.brand !== 'Todas' ||
    filters.minPrice > 30 ||
    filters.maxPrice < 350 ||
    filters.onlyMySacolinha ||
    filters.quickTags.length > 0 ||
    hasMeasurementFilters;

  const handleMeasurementInput = (
    field: 'minBust' | 'maxBust' | 'minWaist' | 'maxWaist' | 'minLength' | 'maxLength',
    rawValue: string
  ) => {
    const trimmed = rawValue.trim();
    if (trimmed === '') {
      onFilterChange({ [field]: undefined });
      return;
    }
    const parsed = Number(trimmed);
    if (!Number.isNaN(parsed) && parsed >= 0) {
      onFilterChange({ [field]: parsed });
    }
  };

  const clearMeasurements = () => {
    onFilterChange({
      minBust: undefined,
      maxBust: undefined,
      minWaist: undefined,
      maxWaist: undefined,
      minLength: undefined,
      maxLength: undefined,
    });
  };

  const handleToggleSacolinha = () => {
    const nextValue = !filters.onlyMySacolinha;
    const nextQuickTags = nextValue
      ? Array.from(new Set([...filters.quickTags, 'Mesma Sacolinha']))
      : filters.quickTags.filter((tag) => tag !== 'Mesma Sacolinha');
    onFilterChange({
      onlyMySacolinha: nextValue,
      quickTags: nextQuickTags,
    });
  };

  return (
    <aside className="w-full lg:w-[240px] shrink-0">
      <div className="bg-white rounded-2xl p-5 border border-stone-200/70 shadow-sm divide-y divide-stone-200/70">
        {/* 1. Categorias */}
        <div className="pb-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-serif text-lg font-bold text-[#4A1525] tracking-tight">
              Categorias
            </h3>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={onResetFilters}
                className="text-[11px] text-[#4A1525] hover:underline flex items-center gap-1 font-semibold"
              >
                <RefreshCw className="w-3 h-3" /> Limpar
              </button>
            )}
          </div>

          <div className="space-y-1">
            {categories.map((cat) => {
              const isActive = filters.category === cat.key;
              return (
                <button
                  key={cat.key}
                  type="button"
                  onClick={() => onFilterChange({ category: cat.key })}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold transition-all duration-150 ${
                    isActive
                      ? 'bg-[#4A1525] text-[#FAF7F5] shadow-xs'
                      : 'text-stone-700 hover:bg-[#FAF7F5] hover:text-[#4A1525]'
                  }`}
                >
                  <span className="truncate">{cat.label}</span>
                  <span
                    className={`text-[11px] px-2 py-0.5 rounded-full font-bold ${
                      isActive
                        ? 'bg-[#E8B4BC] text-[#33101C]'
                        : 'bg-[#FAF7F5] text-stone-500 border border-stone-200/70'
                    }`}
                  >
                    {cat.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 2. Medidas Reais (cm) */}
        <div className="py-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-serif text-base font-bold text-[#4A1525] tracking-tight flex items-center gap-1.5">
              <Ruler className="w-4 h-4 text-[#4A1525]" />
              <span>Medidas Reais (cm)</span>
            </h3>
            {hasMeasurementFilters && (
              <button
                type="button"
                onClick={clearMeasurements}
                className="text-[11px] text-[#8A3B53] hover:underline font-semibold"
              >
                Limpar
              </button>
            )}
          </div>

          <div className="space-y-2.5">
            <div>
              <label className="text-[11px] font-semibold text-stone-600 block mb-1">
                Busto / Tórax (cm)
              </label>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="number"
                  min={60}
                  max={160}
                  placeholder="Mín"
                  value={filters.minBust ?? ''}
                  onChange={(e) => handleMeasurementInput('minBust', e.target.value)}
                  className="w-full bg-[#FAF7F5] border border-stone-200 focus:border-[#4A1525] rounded-lg px-2.5 py-1.5 text-xs font-medium text-stone-900 outline-none"
                />
                <input
                  type="number"
                  min={60}
                  max={160}
                  placeholder="Máx"
                  value={filters.maxBust ?? ''}
                  onChange={(e) => handleMeasurementInput('maxBust', e.target.value)}
                  className="w-full bg-[#FAF7F5] border border-stone-200 focus:border-[#4A1525] rounded-lg px-2.5 py-1.5 text-xs font-medium text-stone-900 outline-none"
                />
              </div>
            </div>

            <div>
              <label className="text-[11px] font-semibold text-stone-600 block mb-1">
                Cintura (cm)
              </label>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="number"
                  min={50}
                  max={150}
                  placeholder="Mín"
                  value={filters.minWaist ?? ''}
                  onChange={(e) => handleMeasurementInput('minWaist', e.target.value)}
                  className="w-full bg-[#FAF7F5] border border-stone-200 focus:border-[#4A1525] rounded-lg px-2.5 py-1.5 text-xs font-medium text-stone-900 outline-none"
                />
                <input
                  type="number"
                  min={50}
                  max={150}
                  placeholder="Máx"
                  value={filters.maxWaist ?? ''}
                  onChange={(e) => handleMeasurementInput('maxWaist', e.target.value)}
                  className="w-full bg-[#FAF7F5] border border-stone-200 focus:border-[#4A1525] rounded-lg px-2.5 py-1.5 text-xs font-medium text-stone-900 outline-none"
                />
              </div>
            </div>

            <div>
              <label className="text-[11px] font-semibold text-stone-600 block mb-1">
                Comprimento (cm)
              </label>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="number"
                  min={10}
                  max={160}
                  placeholder="Mín"
                  value={filters.minLength ?? ''}
                  onChange={(e) => handleMeasurementInput('minLength', e.target.value)}
                  className="w-full bg-[#FAF7F5] border border-stone-200 focus:border-[#4A1525] rounded-lg px-2.5 py-1.5 text-xs font-medium text-stone-900 outline-none"
                />
                <input
                  type="number"
                  min={10}
                  max={160}
                  placeholder="Máx"
                  value={filters.maxLength ?? ''}
                  onChange={(e) => handleMeasurementInput('maxLength', e.target.value)}
                  className="w-full bg-[#FAF7F5] border border-stone-200 focus:border-[#4A1525] rounded-lg px-2.5 py-1.5 text-xs font-medium text-stone-900 outline-none"
                />
              </div>
            </div>
          </div>
        </div>

        {/* 3. Logística: Switch Apenas Mesma Sacolinha */}
        <div className="py-4">
          <h3 className="font-serif text-base font-bold text-[#4A1525] tracking-tight mb-2.5">
            Logística
          </h3>
          <div className="flex items-center justify-between gap-2.5 bg-[#FAF7F5] p-3 rounded-xl border border-[#E8B4BC]/50">
            <div className="flex items-start gap-2 min-w-0">
              <ShoppingBag className="w-4 h-4 text-[#4A1525] flex-shrink-0 mt-0.5" />
              <div className="min-w-0">
                <span className="text-xs font-semibold text-stone-900 block leading-snug">
                  Apenas Mesma Sacolinha
                </span>
                <span className="text-[10px] text-stone-500 block mt-0.5">
                  Frete Único • {sacolinhaSellerCount} {sacolinhaSellerCount === 1 ? 'loja' : 'lojas'}
                </span>
              </div>
            </div>

            <button
              type="button"
              role="switch"
              aria-checked={filters.onlyMySacolinha}
              aria-label="Apenas Mesma Sacolinha (Frete Único)"
              onClick={handleToggleSacolinha}
              className={`relative inline-flex h-5 w-9 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                filters.onlyMySacolinha ? 'bg-[#4A1525]' : 'bg-stone-300'
              }`}
            >
              <span
                className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow-sm transition duration-200 ease-in-out ${
                  filters.onlyMySacolinha ? 'translate-x-4' : 'translate-x-0'
                }`}
              />
            </button>
          </div>
        </div>

        {/* 4. Faixa de Preço */}
        <div className="py-4">
          <h3 className="font-serif text-base font-bold text-[#4A1525] mb-2.5 tracking-tight">
            Faixa de Preço
          </h3>
          <input
            type="range"
            min="30"
            max="350"
            step="5"
            value={filters.maxPrice}
            onChange={(e) => onFilterChange({ maxPrice: Number(e.target.value) })}
            className="w-full accent-[#4A1525] cursor-pointer"
          />
          <div className="flex justify-between text-xs text-stone-600 mt-1.5 font-medium">
            <span>R$ {filters.minPrice}</span>
            <span className="font-bold text-[#4A1525]">Até R$ {filters.maxPrice}</span>
          </div>
        </div>

        {/* 5. Estado de Conservação */}
        <div className="py-4">
          <div className="flex items-center justify-between mb-2.5">
            <h3 className="font-serif text-base font-bold text-[#4A1525] tracking-tight">
              Estado de Conservação
            </h3>
            {filters.condition && (
              <button
                type="button"
                onClick={() => onFilterChange({ condition: '' })}
                className="text-[11px] text-[#8A3B53] hover:underline font-semibold"
              >
                Limpar
              </button>
            )}
          </div>
          <div className="flex flex-wrap gap-1.5">
            {CONDITIONS_DATA.map((cond) => {
              const isSelected = filters.condition === cond;
              return (
                <button
                  key={cond}
                  type="button"
                  onClick={() => onFilterChange({ condition: isSelected ? '' : cond })}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-all ${
                    isSelected
                      ? 'bg-[#4A1525] text-[#FAF7F5] border-[#4A1525]'
                      : 'bg-[#FAF7F5] text-stone-700 border-stone-200 hover:border-[#4A1525]/50'
                  }`}
                >
                  {cond}
                </button>
              );
            })}
          </div>
        </div>

        {/* 6. Tamanho */}
        <div className="py-4">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-serif text-base font-bold text-[#4A1525] tracking-tight">
              Tamanho
            </h3>
            {filters.size && (
              <button
                type="button"
                onClick={() => onFilterChange({ size: '' })}
                className="text-[11px] text-[#8A3B53] hover:underline font-semibold"
              >
                Limpar
              </button>
            )}
          </div>
          <div className="grid grid-cols-3 gap-1.5 mb-2">
            {SIZES_DATA.map((size) => {
              const isSelected = filters.size === size;
              return (
                <button
                  key={size}
                  type="button"
                  onClick={() => onFilterChange({ size: isSelected ? '' : size })}
                  className={`py-1.5 text-xs font-semibold rounded-lg border transition-all ${
                    isSelected
                      ? 'bg-[#4A1525] text-[#FAF7F5] border-[#4A1525]'
                      : 'bg-[#FAF7F5] text-stone-700 border-stone-200 hover:border-[#4A1525]/50'
                  }`}
                >
                  {size}
                </button>
              );
            })}
          </div>
          <div className="grid grid-cols-4 gap-1.5">
            {NUMERIC_SIZES_DATA.map((numSize) => {
              const isSelected = filters.size === numSize;
              return (
                <button
                  key={numSize}
                  type="button"
                  onClick={() => onFilterChange({ size: isSelected ? '' : numSize })}
                  className={`py-1 text-xs font-semibold rounded-lg border transition-all ${
                    isSelected
                      ? 'bg-[#4A1525] text-[#FAF7F5] border-[#4A1525]'
                      : 'bg-[#FAF7F5] text-stone-700 border-stone-200 hover:border-[#4A1525]/50'
                  }`}
                >
                  {numSize}
                </button>
              );
            })}
          </div>
        </div>

        {/* 7. Estilo / Vibe */}
        <div className="pt-4">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-serif text-base font-bold text-[#4A1525] tracking-tight">
              Estilo
            </h3>
            {filters.styleVibe && (
              <button
                type="button"
                onClick={() => onFilterChange({ styleVibe: '' })}
                className="text-[11px] text-[#8A3B53] hover:underline font-semibold"
              >
                Limpar
              </button>
            )}
          </div>
          <div className="flex flex-wrap gap-1.5">
            {STYLES_DATA.map((vibe) => {
              const isSelected = filters.styleVibe === vibe;
              return (
                <button
                  key={vibe}
                  type="button"
                  onClick={() => onFilterChange({ styleVibe: isSelected ? '' : vibe })}
                  className={`px-2.5 py-1 text-[11px] rounded-lg border transition-all font-medium ${
                    isSelected
                      ? 'bg-[#4A1525] text-[#FAF7F5] border-[#4A1525]'
                      : 'bg-[#FAF7F5] text-stone-700 border-stone-200 hover:border-[#4A1525]/50'
                  }`}
                >
                  {vibe}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </aside>
  );
};
