import React, { useState } from 'react';
import {
  Store,
  Sparkles,
  Ruler,
  ShieldCheck,
  RefreshCw,
  Droplets,
  CheckCircle2,
  ArrowRight,
  Trash2,
} from 'lucide-react';
import { CATEGORIES_DATA, CONDITIONS_DATA, SIZES_DATA } from '../../data/mockProducts';
import { Product, ProductCondition } from '../../types/product';

interface SellPageProps {
  onBackHome: () => void;
  onExploreCatalog: () => void;
  userProducts?: Product[];
  onPublishProduct?: (product: Product) => void;
  onRemoveUserProduct?: (productId: string) => void;
}

export const SellPage: React.FC<SellPageProps> = ({
  onBackHome,
  onExploreCatalog,
  userProducts = [],
  onPublishProduct,
  onRemoveUserProduct,
}) => {
  const [sellerName, setSellerName] = useState('');
  const [sellerHandle, setSellerHandle] = useState('');
  const [cityState, setCityState] = useState('');
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('jackets');
  const [brand, setBrand] = useState('');
  const [price, setPrice] = useState('149');
  const [size, setSize] = useState('M');
  const [condition, setCondition] = useState<ProductCondition>(
    CONDITIONS_DATA[1] as ProductCondition
  );
  const [composition, setComposition] = useState('');
  const [bust, setBust] = useState('94');
  const [waist, setWaist] = useState('76');
  const [hips, setHips] = useState('100');
  const [length, setLength] = useState('68');
  const [submittedSku, setSubmittedSku] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const randomCode = Math.floor(100 + Math.random() * 900);
    const sku = `REV-2026-USR-${randomCode}`;
    const selectedCategory = CATEGORIES_DATA.find((c) => c.key === category);
    const [city = 'São Paulo', state = 'SP'] = cityState.split(',').map((s) => s.trim());

    const newProduct: Product = {
      id: `usr-${Date.now()}`,
      sku,
      name: title.trim() || 'Peça Única Curada',
      category: selectedCategory?.label || 'Casacos & Jaquetas',
      categoryKey: category,
      price: Number(price) || 120,
      size,
      condition,
      colorName: 'Creme Natural',
      colorHex: '#FAF6F0',
      brand: brand.trim() || 'Curadoria Independente',
      badge: 'Peça Única',
      image:
        'https://images.unsplash.com/photo-1551803091-e20673f15770?auto=format&fit=crop&w=800&q=80',
      description: `Peça única cadastrada via gestão de desapegos ReVeste. Composição: ${composition || 'Tecido selecionado'}.`,
      composition: composition.trim() || '100% Algodão Curado',
      measurements: {
        bust: Number(bust) || undefined,
        waist: Number(waist) || undefined,
        hips: Number(hips) || undefined,
        length: Number(length) || undefined,
      },
      ecoImpact: {
        waterSavedLiters: 3200,
        co2SavedKg: 9.4,
      },
      seller: {
        name: sellerName.trim() || 'Meu Brechó ReVeste',
        handle: sellerHandle.trim() || '@meu_brecho',
        city: city || 'São Paulo',
        state: state || 'SP',
        rating: 5.0,
        salesCount: 1,
        verified: true,
      },
      styleVibe: 'Alfaiataria Chic',
      isAvailable: true,
    };

    if (onPublishProduct) {
      onPublishProduct(newProduct);
    }

    setSubmittedSku(sku);
  };

  const handleReset = () => {
    setSubmittedSku(null);
    setTitle('');
    setBrand('');
    setComposition('');
  };

  const numericPrice = Number(price) || 0;
  const estimatedNet = (numericPrice * 0.85).toFixed(2).replace('.', ',');

  return (
    <div id="quero-desapegar" className="flex-1 flex flex-col">
      {/* Cabeçalho Dedicado da Página */}
      <section className="bg-[#421927] text-[#FAF6F0] py-8 sm:py-10 px-4 sm:px-6 lg:px-8 border-b border-[#2D101A]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-[#F8C3CD] mb-3 font-bold">
              <button type="button" onClick={onBackHome} className="hover:underline">
                Início
              </button>
              <span>/</span>
              <span className="text-[#FAF6F0]">Desapegar &amp; Gestão de Peças</span>
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#FAF6F0] tracking-tight">
              Desapegue &amp; Gerencie Suas Peças
            </h1>
            <p className="text-xs sm:text-sm text-[#FAF6F0]/80 font-medium mt-1.5 max-w-2xl">
              Publique peças únicas com medidas reais em cm no Catálogo, acompanhe seu acervo cadastrado e receba com proteção da Custódia Escrow.
            </p>
          </div>

          <button
            type="button"
            onClick={onExploreCatalog}
            className="inline-flex items-center gap-2 bg-[#F8C3CD] hover:bg-[#F4A6B5] text-[#33101C] px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all shadow-xs self-start md:self-auto"
          >
            <span>Ver Catálogo Completo</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* Conteúdo Principal */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Formulário Principal */}
          <div className="lg:col-span-8">
            {submittedSku ? (
              <div className="bg-white rounded-3xl border border-[#E8DFD6] p-8 sm:p-10 text-center shadow-soft space-y-5">
                <div className="w-16 h-16 rounded-full bg-[#EAF0EC] border border-[#2D4A3E]/25 text-[#2D4A3E] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <span className="inline-block bg-[#F8C3CD] text-[#33101C] text-xs font-extrabold px-4 py-1 rounded-full">
                  SKU Gerado e Publicado: {submittedSku}
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#421927]">
                  Peça adicionada ao Catálogo ReVeste!
                </h2>
                <p className="text-xs sm:text-sm text-[#6B555C] max-w-lg mx-auto font-medium leading-relaxed">
                  <strong>{title || 'Sua peça'}</strong> já está disponível no módulo de Catálogo com medidas reais em centímetros e reserva de 15 minutos ativa.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="bg-[#421927] hover:bg-[#2D101A] text-[#FAF6F0] px-6 py-3 rounded-full text-xs sm:text-sm font-bold transition-all"
                  >
                    Cadastrar Outra Peça
                  </button>
                  <button
                    type="button"
                    onClick={onExploreCatalog}
                    className="bg-[#F8C3CD] hover:bg-[#F4A6B5] text-[#33101C] px-6 py-3 rounded-full text-xs sm:text-sm font-bold transition-all border border-[#F4A6B5]"
                  >
                    Ver Peça no Catálogo
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="bg-white rounded-3xl border border-[#E8DFD6] p-6 sm:p-8 shadow-soft space-y-6"
              >
                <div className="flex items-center gap-3 pb-4 border-b border-[#E8DFD6]">
                  <div className="w-11 h-11 rounded-2xl bg-[#FDF0F2] border border-[#F8C3CD] flex items-center justify-center text-[#421927]">
                    <Store className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="font-serif text-2xl font-bold text-[#421927]">
                      Cadastrar Nova Peça Única
                    </h2>
                    <p className="text-xs text-[#6B555C] font-medium">
                      Preencha os dados da sua vitrine e as medidas reais da peça
                    </p>
                  </div>
                </div>

                {/* Bloco 1: Perfil do Brechó / Vendedor */}
                <div className="space-y-4">
                  <h3 className="text-xs uppercase tracking-wider font-bold text-[#8A3B53]">
                    1. Dados do Brechó ou Vendedor
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[#261118] mb-1">
                        Nome do Brechó / Seu Nome
                      </label>
                      <input
                        type="text"
                        required
                        value={sellerName}
                        onChange={(e) => setSellerName(e.target.value)}
                        placeholder="Ex: Acervo Retrô SP"
                        className="w-full bg-[#FAF6F0] border border-[#E8DFD6] focus:border-[#421927] rounded-xl px-3.5 py-2.5 text-xs text-[#261118] outline-none font-medium"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#261118] mb-1">
                        @usuário (Mesma Sacolinha)
                      </label>
                      <input
                        type="text"
                        required
                        value={sellerHandle}
                        onChange={(e) => setSellerHandle(e.target.value)}
                        placeholder="@acervo_retro"
                        className="w-full bg-[#FAF6F0] border border-[#E8DFD6] focus:border-[#421927] rounded-xl px-3.5 py-2.5 text-xs text-[#261118] outline-none font-medium"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#261118] mb-1">
                        Cidade / UF
                      </label>
                      <input
                        type="text"
                        required
                        value={cityState}
                        onChange={(e) => setCityState(e.target.value)}
                        placeholder="São Paulo, SP"
                        className="w-full bg-[#FAF6F0] border border-[#E8DFD6] focus:border-[#421927] rounded-xl px-3.5 py-2.5 text-xs text-[#261118] outline-none font-medium"
                      />
                    </div>
                  </div>
                </div>

                {/* Bloco 2: Dados da Peça */}
                <div className="space-y-4 pt-4 border-t border-[#E8DFD6]">
                  <h3 className="text-xs uppercase tracking-wider font-bold text-[#8A3B53]">
                    2. Informações da Peça (SKU 1 de 1)
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-bold text-[#261118] mb-1">
                        Título Editorial da Peça
                      </label>
                      <input
                        type="text"
                        required
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="Ex: Blazer Alfaiataria Linho Misto Anos 90"
                        className="w-full bg-[#FAF6F0] border border-[#E8DFD6] focus:border-[#421927] rounded-xl px-3.5 py-2.5 text-xs text-[#261118] outline-none font-medium"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#261118] mb-1">
                        Categoria
                      </label>
                      <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        className="w-full bg-[#FAF6F0] border border-[#E8DFD6] focus:border-[#421927] rounded-xl px-3.5 py-2.5 text-xs text-[#261118] outline-none font-bold"
                      >
                        {CATEGORIES_DATA.filter((c) => c.key !== 'all').map((cat) => (
                          <option key={cat.key} value={cat.key}>
                            {cat.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#261118] mb-1">
                        Estado de Conservação
                      </label>
                      <select
                        value={condition}
                        onChange={(e) => setCondition(e.target.value as ProductCondition)}
                        className="w-full bg-[#FAF6F0] border border-[#E8DFD6] focus:border-[#421927] rounded-xl px-3.5 py-2.5 text-xs text-[#261118] outline-none font-bold"
                      >
                        {CONDITIONS_DATA.map((cond) => (
                          <option key={cond} value={cond}>
                            {cond}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#261118] mb-1">
                        Marca / Origem
                      </label>
                      <input
                        type="text"
                        required
                        value={brand}
                        onChange={(e) => setBrand(e.target.value)}
                        placeholder="Ex: Curadoria 90s / CGC"
                        className="w-full bg-[#FAF6F0] border border-[#E8DFD6] focus:border-[#421927] rounded-xl px-3.5 py-2.5 text-xs text-[#261118] outline-none font-medium"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-bold text-[#261118] mb-1">
                          Tamanho Etiqueta
                        </label>
                        <select
                          value={size}
                          onChange={(e) => setSize(e.target.value)}
                          className="w-full bg-[#FAF6F0] border border-[#E8DFD6] focus:border-[#421927] rounded-xl px-3 py-2.5 text-xs text-[#261118] outline-none font-bold"
                        >
                          {SIZES_DATA.map((s) => (
                            <option key={s} value={s}>{s}</option>
                          ))}
                          <option value="Único">Único</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-[#261118] mb-1">
                          Preço (R$)
                        </label>
                        <input
                          type="number"
                          min={20}
                          required
                          value={price}
                          onChange={(e) => setPrice(e.target.value)}
                          className="w-full bg-[#FAF6F0] border border-[#E8DFD6] focus:border-[#421927] rounded-xl px-3 py-2.5 text-xs text-[#261118] outline-none font-bold"
                        />
                      </div>
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-xs font-bold text-[#261118] mb-1">
                        Composição do Tecido
                      </label>
                      <input
                        type="text"
                        required
                        value={composition}
                        onChange={(e) => setComposition(e.target.value)}
                        placeholder="Ex: 100% Algodão / 70% Linho, 30% Viscose"
                        className="w-full bg-[#FAF6F0] border border-[#E8DFD6] focus:border-[#421927] rounded-xl px-3.5 py-2.5 text-xs text-[#261118] outline-none font-medium"
                      />
                    </div>
                  </div>
                </div>

                {/* Bloco 3: Medidas Reais em cm */}
                <div className="space-y-4 pt-4 border-t border-[#E8DFD6]">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs uppercase tracking-wider font-bold text-[#8A3B53] flex items-center gap-1.5">
                      <Ruler className="w-3.5 h-3.5" />
                      3. Medidas Reais na Fita Métrica (cm)
                    </h3>
                    <span className="text-[11px] font-semibold text-[#6B555C]">
                      Alimentam o Provador Virtual
                    </span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <div>
                      <label className="block text-[11px] font-bold text-[#6B555C] mb-1">Busto (cm)</label>
                      <input
                        type="number"
                        value={bust}
                        onChange={(e) => setBust(e.target.value)}
                        className="w-full bg-[#FAF6F0] border border-[#E8DFD6] focus:border-[#421927] rounded-xl px-3 py-2 text-xs font-bold text-[#261118] outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-[#6B555C] mb-1">Cintura (cm)</label>
                      <input
                        type="number"
                        value={waist}
                        onChange={(e) => setWaist(e.target.value)}
                        className="w-full bg-[#FAF6F0] border border-[#E8DFD6] focus:border-[#421927] rounded-xl px-3 py-2 text-xs font-bold text-[#261118] outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-[#6B555C] mb-1">Quadril (cm)</label>
                      <input
                        type="number"
                        value={hips}
                        onChange={(e) => setHips(e.target.value)}
                        className="w-full bg-[#FAF6F0] border border-[#E8DFD6] focus:border-[#421927] rounded-xl px-3 py-2 text-xs font-bold text-[#261118] outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-[#6B555C] mb-1">Comprimento (cm)</label>
                      <input
                        type="number"
                        value={length}
                        onChange={(e) => setLength(e.target.value)}
                        className="w-full bg-[#FAF6F0] border border-[#E8DFD6] focus:border-[#421927] rounded-xl px-3 py-2 text-xs font-bold text-[#261118] outline-none"
                      />
                    </div>
                  </div>
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#E8DFD6]">
                  <div className="text-xs text-[#6B555C] font-medium">
                    Repasse líquido estimado (85%):{' '}
                    <strong className="text-[#2D4A3E] font-extrabold">R$ {estimatedNet}</strong>
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 bg-[#F8C3CD] hover:bg-[#F4A6B5] text-[#33101C] px-7 py-3.5 rounded-full font-bold text-xs sm:text-sm transition-all shadow-xs border border-[#F4A6B5]"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>Publicar Peça Única</span>
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Coluna Direita: Benefícios + Gestão de Peças Cadastradas */}
          <aside className="lg:col-span-4 space-y-5">
            <div className="bg-[#421927] text-[#FAF6F0] rounded-3xl p-6 sm:p-7 border border-[#2D101A] shadow-card space-y-5">
              <span className="inline-block bg-[#F8C3CD] text-[#33101C] text-[11px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full">
                Vantagens ReVeste
              </span>
              <h3 className="font-serif text-2xl font-bold text-[#FAF6F0] leading-snug">
                Venda com mais conversão e zero devolução por tamanho
              </h3>

              <div className="space-y-4 text-xs">
                <div className="flex items-start gap-3">
                  <ShieldCheck className="w-5 h-5 text-[#F8C3CD] flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-[#FAF6F0]">Custódia Segura (Escrow)</strong>
                    <span className="text-[#FAF6F0]/80">Pagamento garantido antes do envio, com liberação automática após confirmação de entrega.</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <RefreshCw className="w-5 h-5 text-[#F8C3CD] flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-[#FAF6F0]">Sacolinha 30 Dias</strong>
                    <span className="text-[#FAF6F0]/80">Clientes voltam para comprar mais peças do seu @brecho e fecham um único frete consolidado.</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Droplets className="w-5 h-5 text-[#F8C3CD] flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-[#FAF6F0]">Selo de Eco-Impacto</strong>
                    <span className="text-[#FAF6F0]/80">Calculamos automaticamente os litros de água e kg de CO₂ economizados em cada anúncio.</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Gestão das peças recém-cadastradas */}
            {userProducts.length > 0 && (
              <div className="bg-white rounded-3xl border border-[#E8DFD6] p-6 shadow-soft space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="font-serif text-lg font-bold text-[#421927]">
                    Suas Peças Publicadas ({userProducts.length})
                  </h4>
                  <span className="text-[10px] font-bold uppercase text-[#2D4A3E] bg-[#EAF0EC] px-2.5 py-1 rounded-full">
                    Ativas
                  </span>
                </div>
                <div className="space-y-2.5">
                  {userProducts.map((p) => (
                    <div
                      key={p.id}
                      className="flex items-center justify-between gap-3 p-3 rounded-2xl bg-[#FAF6F0] border border-[#E8DFD6]"
                    >
                      <div className="min-w-0">
                        <span className="text-[10px] font-mono text-[#6B555C] block">
                          {p.sku}
                        </span>
                        <span className="font-serif text-xs font-bold text-[#421927] block truncate">
                          {p.name}
                        </span>
                        <span className="text-[11px] font-bold text-[#261118]">
                          R$ {p.price.toFixed(2).replace('.', ',')} • Tam {p.size}
                        </span>
                      </div>
                      {onRemoveUserProduct && (
                        <button
                          type="button"
                          onClick={() => onRemoveUserProduct(p.id)}
                          title="Remover peça"
                          className="p-1.5 text-[#6B555C] hover:text-[#8A3B53] transition-colors flex-shrink-0"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </aside>

        </div>
      </main>
    </div>
  );
};
