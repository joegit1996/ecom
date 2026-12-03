import { useMemo, useState } from 'react';
import { Link } from '../lib/router';
import { products, priceRange, categories, brands as ALL_BRANDS } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { FilterSheet, defaultFilters, Filters } from '../components/FilterSheet';
import { CategoryIcon } from '../components/CategoryIcon';
import { BrandFilterStrip } from '../components/BrandFilterStrip';

const COLOR_ALIAS: Record<string, string[]> = {
  Black: ['black', 'obsidian', 'midnight', 'eclipse', 'lunar'],
  White: ['white', 'porcelain', 'starlight', 'arctic', 'silver'],
  Titanium: ['titanium', 'desert', 'sand'],
  Blue: ['blue', 'bay', 'ocean', 'breeze', 'moonstone'],
  Green: ['jade', 'sage', 'green'],
  Violet: ['violet', 'purple'],
};

export function CategoryPage({ slug }: { slug: string }) {
  const [filters, setFilters] = useState<Filters>(defaultFilters(priceRange[0], priceRange[1]));
  const [sheetOpen, setSheetOpen] = useState(false);

  const cat = categories.find(c => c.id === slug) ?? categories[0];

  const filtered = useMemo(() => {
    let list = products.filter(p => p.category === slug);
    if (filters.brands.length) list = list.filter(p => filters.brands.includes(p.brand));
    if (filters.inStock) list = list.filter(p => p.inStock);
    list = list.filter(p => p.price >= filters.priceMin && p.price <= filters.priceMax);
    if (filters.colors.length) {
      list = list.filter(p =>
        p.colors.some(c => {
          const nameLc = c.name.toLowerCase();
          return filters.colors.some(sel => COLOR_ALIAS[sel]?.some(k => nameLc.includes(k)));
        })
      );
    }
    if (filters.storages.length) {
      list = list.filter(p => p.storage.some(s => filters.storages.includes(s.size)));
    }
    switch (filters.sort) {
      case 'price-asc': list = [...list].sort((a, b) => a.price - b.price); break;
      case 'price-desc': list = [...list].sort((a, b) => b.price - a.price); break;
      case 'rating': list = [...list].sort((a, b) => b.rating - a.rating); break;
      case 'newest': list = [...list].sort((a, b) => (b.badges?.includes('New') ? 1 : 0) - (a.badges?.includes('New') ? 1 : 0)); break;
    }
    return list;
  }, [filters, slug]);

  const activeFilterCount = filters.colors.length + filters.storages.length + (filters.inStock ? 1 : 0);
  const toggleBrand = (b: string) =>
    setFilters({ ...filters, brands: filters.brands.includes(b) ? filters.brands.filter(x => x !== b) : [...filters.brands, b] });

  return (
    <>
      <div className="pt-14" />

      {/* Header */}
      <div className="px-4 pt-3 pb-4 bg-white">
        <nav className="text-xs text-gray-500 mb-2 flex items-center gap-1.5">
          <Link to="/" className="active:text-primary">Home</Link>
          <span className="text-gray-300">/</span>
          <span className="text-gray-900 font-medium">{cat.name}</span>
        </nav>
        <div className="flex items-baseline justify-between">
          <h1 className="fraunces-tight text-3xl font-black tracking-tightest text-gray-900">{cat.name}</h1>
          <div className="text-xs text-gray-500 tabular">{filtered.length} results</div>
        </div>
      </div>

      {/* CATEGORY CAROUSEL — circular icon chips (like Home QuickNav) */}
      <div className="bg-white border-b border-gray-100 pb-3">
        <div className="flex overflow-x-auto no-scrollbar px-4 gap-4 scroll-touch">
          {categories.map(c => {
            const active = c.id === slug;
            return (
              <Link
                key={c.id}
                to={`/c/${c.id}`}
                className="shrink-0 flex flex-col items-center gap-1.5 active:opacity-70 transition-opacity"
              >
                <div
                  className={`w-14 h-14 rounded-full flex items-center justify-center transition-colors border ${
                    active
                      ? 'bg-gray-900 text-white border-gray-900'
                      : 'bg-gray-50 text-gray-900 border-gray-100'
                  }`}
                >
                  <CategoryIcon id={c.id} className="w-6 h-6" />
                </div>
                <span className={`text-[11px] font-medium max-w-[72px] text-center leading-tight ${active ? 'text-gray-900' : 'text-gray-700'}`}>
                  {c.name}
                </span>
              </Link>
            );
          })}
        </div>
      </div>

      {/* BRAND FILTER STRIP — always visible with logos */}
      <BrandFilterStrip brands={ALL_BRANDS} active={filters.brands} onToggle={toggleBrand} />

      {/* Sticky filter/sort bar */}
      <div className="sticky top-14 z-30 bg-white/95 backdrop-blur-md border-b border-gray-100">
        <div className="px-4 py-2.5 flex items-center gap-2 overflow-x-auto no-scrollbar">
          <button
            onClick={() => setSheetOpen(true)}
            className="shrink-0 flex items-center gap-1.5 h-9 px-3.5 rounded-full border border-gray-200 bg-white text-xs font-semibold active:bg-gray-50 transition-colors"
          >
            <svg viewBox="0 0 16 16" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="1.75">
              <path d="M2 4h12M4 8h8M6 12h4" strokeLinecap="round" />
            </svg>
            Filter
            {activeFilterCount > 0 && (
              <span className="tabular bg-primary text-white rounded-full px-1.5 min-w-[18px] h-[18px] flex items-center justify-center text-[10px] ml-0.5">
                {activeFilterCount}
              </span>
            )}
          </button>

          <div className="shrink-0 relative">
            <select
              value={filters.sort}
              onChange={(e) => setFilters({ ...filters, sort: e.target.value as any })}
              className="h-9 pl-3.5 pr-8 rounded-full border border-gray-200 bg-white text-xs font-semibold appearance-none focus:outline-none focus:border-primary cursor-pointer"
              style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%2712%27 height=%2712%27 viewBox=%270 0 12 12%27%3E%3Cpath d=%27M2 4l4 4 4-4%27 stroke=%27%23021442%27 stroke-width=%271.5%27 fill=%27none%27 stroke-linecap=%27round%27/%3E%3C/svg%3E")', backgroundRepeat: 'no-repeat', backgroundPosition: 'right 10px center' }}
            >
              <option value="featured">Sort: Featured</option>
              <option value="newest">Sort: Newest</option>
              <option value="price-asc">Sort: Price, low to high</option>
              <option value="price-desc">Sort: Price, high to low</option>
              <option value="rating">Sort: Highest rated</option>
            </select>
          </div>
        </div>
      </div>

      {/* Results grid */}
      <div className="px-4 pt-4 pb-24 bg-gray-50 min-h-screen">
        {filtered.length === 0 ? (
          <div className="py-20 text-center">
            <div className="text-5xl mb-3">🔍</div>
            <div className="fraunces-tight text-2xl font-bold mb-2">No matches</div>
            <p className="text-sm text-gray-500 mb-5">Try loosening a filter</p>
            <button onClick={() => setFilters(defaultFilters(priceRange[0], priceRange[1]))} className="btn-primary">Reset filters</button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            {filtered.map((p, i) => <ProductCard key={p.id} product={p} variant="rounded" index={i} />)}
          </div>
        )}
      </div>

      <FilterSheet open={sheetOpen} onClose={() => setSheetOpen(false)} filters={filters} setFilters={setFilters} min={priceRange[0]} max={priceRange[1]} count={filtered.length} />
    </>
  );
}
